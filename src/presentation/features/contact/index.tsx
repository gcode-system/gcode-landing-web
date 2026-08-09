import { useState } from 'react';
import { FieldErrors, SubmitHandler, useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import { addDoc, collection } from 'firebase/firestore';
import { firebaseDB } from 'initFirebase';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import { TitleType } from '@infrastructure/dtos/common';
import { ContactType } from '@infrastructure/dtos/contact';
import { CommonPageType } from '@infrastructure/dtos/common_page';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { CommonPageFaqArea } from '@presentation/features/commonPage/faqArea';
import { container as commonPageContainer } from '@presentation/features/commonPage/styles';
import {
  option,
  options,
  optionsSection,
  optionsTitle,
} from '@presentation/components/inquiryForm/styles';
import { FormErrorMessage } from './components/error';
import { container, content, row, submit } from './styles';

type ContactFormValues = Pick<
  ContactType,
  'name' | 'location' | 'tel' | 'inquiry' | 'product'
>;

type NotificationFailure = {
  type: 'email' | 'sms';
  message: string;
};

function getErrorMessage(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  if (
    typeof error === 'object' &&
    error !== null &&
    'text' in error &&
    typeof error.text === 'string'
  ) {
    return error.text;
  }

  return '알 수 없는 오류가 발생했습니다.';
}

export function Contact({
  title,
  commonPageData,
}: {
  title: TitleType;
  commonPageData: CommonPageType;
}): React.ReactNode {
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const sortedProducts = [...commonPageData.products].sort(
    (a, b) => a.order - b.order,
  );
  const hasFaqs = commonPageData.faqs.length > 0;
  const inquiryEnabled = commonPageData.inquiryEnabled !== false;

  const {
    register,
    reset,
    setFocus,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ContactFormValues>({
    mode: 'onChange',
    defaultValues: {
      product: sortedProducts[0]?.label,
    },
  });

  const buildNotificationInquiry = (data: ContactFormValues): string => {
    if (!data.product) {
      return data.inquiry;
    }

    return `선택 상품: ${data.product}\n\n${data.inquiry}`;
  };

  const emailSend = async (data: ContactFormValues): Promise<void> => {
    const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

    const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

    const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      throw new Error('EmailJS 환경변수가 설정되지 않았습니다.');
    }

    const response = await emailjs.send(
      serviceId,
      templateId,
      {
        name: data.name,
        location: data.location,
        tel: data.tel,
        inquiry: buildNotificationInquiry(data),
        sourcePage: '상담신청',
        product: data.product || '',
        date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      },
      publicKey,
    );

    console.info('[EmailJS 전송 성공]', response.status, response.text);
  };

  const smsSend = async (data: ContactFormValues): Promise<void> => {
    const response = await fetch('/api/send-sms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        location: data.location,
        tel: data.tel,
        inquiry: data.inquiry,
        sourcePage: '상담신청',
        product: data.product,
      }),
    });

    const result: {
      message?: string;
      responseCode?: string;
      status?: string;
    } | null = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(result?.message ?? '문자메시지 전송에 실패했습니다.');
    }

    console.info('[문자 전송 성공]', result);
  };

  const handleNotificationResults = (
    results: PromiseSettledResult<void>[],
  ): void => {
    const [emailResult, smsResult] = results;
    const failures: NotificationFailure[] = [];

    if (emailResult.status === 'rejected') {
      const message = getErrorMessage(emailResult.reason);

      failures.push({
        type: 'email',
        message,
      });

      console.error('[EmailJS 전송 실패]', emailResult.reason);
    }

    if (smsResult.status === 'rejected') {
      const message = getErrorMessage(smsResult.reason);

      failures.push({
        type: 'sms',
        message,
      });

      console.error('[문자 전송 실패]', smsResult.reason);
    }

    if (failures.length === 0) {
      toast.success('상담 신청이 완료되었습니다.');

      return;
    }

    if (failures.length === 2) {
      toast.success('상담 신청은 정상적으로 접수되었습니다.');

      toast.warning('관리자 메일과 문자 알림 전송에 실패했습니다.');

      return;
    }

    const failure = failures[0];

    toast.success('상담 신청은 정상적으로 접수되었습니다.');

    if (failure.type === 'email') {
      toast.warning(`관리자 메일 알림 전송에 실패했습니다. ${failure.message}`);

      return;
    }

    toast.warning(`관리자 문자 알림 전송에 실패했습니다. ${failure.message}`);
  };

  const onValid: SubmitHandler<ContactFormValues> = async (
    data: ContactFormValues,
  ): Promise<void> => {
    if (isCreating) {
      return;
    }

    setIsCreating(true);

    try {
      const now = dayjs().toISOString();
      const product = data.product?.trim();

      const newData: ContactType = {
        id: uuidv4(),
        name: data.name.trim(),
        location: data.location.trim(),
        tel: data.tel.trim(),
        inquiry: data.inquiry.trim(),
        sourcePage: '/contact',
        ...(product ? { product } : {}),
        createdAt: now,
        updatedAt: now,
      };

      await addDoc(collection(firebaseDB, CollectionEnum.CONTACTS), newData);

      console.info('[상담 문의 저장 성공]', newData.id);

      const notificationResults = await Promise.allSettled([
        emailSend(data),
        smsSend(data),
      ]);

      handleNotificationResults(notificationResults);

      reset();

      requestAnimationFrame(() => {
        setFocus('name');
      });
    } catch (error) {
      console.error('[상담 문의 저장 실패]', error);

      toast.error(`상담 신청을 저장하지 못했습니다. ${getErrorMessage(error)}`);
    } finally {
      setIsCreating(false);
    }
  };

  const onInvalid = (formErrors: FieldErrors<ContactFormValues>): void => {
    const messages = [
      formErrors.product?.message,
      formErrors.name?.message,
      formErrors.location?.message,
      formErrors.tel?.message,
      formErrors.inquiry?.message,
    ];

    messages.forEach((message) => {
      if (message) {
        toast.error(String(message));
      }
    });
  };

  return (
    <div css={container}>
      {title && (
        <Title
          pageTitle={title.pageTitle}
          title_1={title.title_1}
          title_2={title.title_2}
        />
      )}

      {hasFaqs && (
        <section css={commonPageContainer}>
          <FadeInContent>
            <CommonPageFaqArea data={commonPageData} />
          </FadeInContent>
        </section>
      )}

      {inquiryEnabled && (
        <FadeInContent>
          <form css={content} onSubmit={handleSubmit(onValid, onInvalid)}>
            {sortedProducts.length > 0 && (
              <div css={optionsSection}>
                <h2 css={optionsTitle}>
                  {commonPageData.productTitle || '문의 상품 선택'}
                </h2>

                <div css={options}>
                  {sortedProducts.map((product) => (
                    <label key={product.id} css={option}>
                      <input
                        type="radio"
                        value={product.label}
                        {...register('product', {
                          required: '문의 상품을 선택해주세요.',
                        })}
                      />
                      <span>{product.label}</span>
                    </label>
                  ))}
                </div>

                {errors.product && (
                  <FormErrorMessage message={errors.product.message || ''} />
                )}
              </div>
            )}

            <div css={row}>
              <label htmlFor="name">🏠 매장명</label>

              <input
                id="name"
                type="text"
                {...register('name', {
                  required: '매장명이 비어있습니다.',
                })}
                placeholder="매장명을 입력해주세요."
                autoFocus
              />

              {errors.name && (
                <FormErrorMessage message={errors.name.message || ''} />
              )}
            </div>

            <div css={row}>
              <label htmlFor="location">📍 지역</label>

              <input
                id="location"
                type="text"
                {...register('location', {
                  required: '지역이 비어있습니다.',
                })}
                placeholder="지역을 입력해주세요."
              />

              {errors.location && (
                <FormErrorMessage message={errors.location.message || ''} />
              )}
            </div>

            <div css={row}>
              <label htmlFor="tel">📞 연락처</label>

              <input
                id="tel"
                type="tel"
                {...register('tel', {
                  required: '연락처가 비어있습니다.',
                })}
                placeholder="연락처를 입력해주세요."
              />

              {errors.tel && (
                <FormErrorMessage message={errors.tel.message || ''} />
              )}
            </div>

            <div css={row}>
              <label htmlFor="inquiry">💬 문의 내용</label>

              <textarea
                id="inquiry"
                {...register('inquiry', {
                  required: '문의 내용이 비어있습니다.',
                })}
                placeholder="문의 내용을 입력해주세요."
                rows={12}
              />

              {errors.inquiry && (
                <FormErrorMessage message={errors.inquiry.message || ''} />
              )}
            </div>

            <button
              type="submit"
              css={submit}
              disabled={!isValid || isCreating}
            >
              <span>{isCreating ? '전송 중...' : '상담 신청하기'}</span>
            </button>
          </form>
        </FadeInContent>
      )}
    </div>
  );
}
