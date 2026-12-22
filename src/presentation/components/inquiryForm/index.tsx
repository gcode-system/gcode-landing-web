import { trackInquiry } from '@/lib/naverTracking';
import { useState } from 'react';
import { FieldErrors, SubmitHandler, useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import { addDoc, collection } from 'firebase/firestore';
import { firebaseDB } from 'initFirebase';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import { ContactType } from '@infrastructure/dtos/contact';
import { CommonPageProduct } from '@infrastructure/dtos/common_page';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { FormErrorMessage } from '@presentation/features/contact/components/error';
import {
  content,
  option,
  options,
  optionsSection,
  optionsTitle,
  row,
  submit,
} from './styles';

type InquiryFormValues = Pick<
  ContactType,
  'name' | 'location' | 'tel' | 'inquiry' | 'product'
>;

type NotificationFailure = {
  type: 'email' | 'sms';
  message: string;
};

type InquiryFormProps = {
  products?: CommonPageProduct[];
  productTitle?: string;
  sourcePage?: string;
  sourcePageName?: string;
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

export function InquiryForm({
  products = [],
  productTitle = '문의 상품 선택',
  sourcePage,
  sourcePageName,
}: InquiryFormProps): React.ReactNode {
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const sortedProducts = [...products].sort((a, b) => a.order - b.order);

  const {
    register,
    reset,
    setFocus,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<InquiryFormValues>({
    mode: 'onChange',
  });

  const buildNotificationInquiry = (data: InquiryFormValues): string => {
    const contextLines = [
      sourcePageName ? `유입 페이지: ${sourcePageName}` : '',
      data.product ? `선택 상품: ${data.product}` : '',
    ].filter(Boolean);

    if (contextLines.length === 0) {
      return data.inquiry;
    }

    return `${contextLines.join('\n')}\n\n${data.inquiry}`;
  };

  const emailSend = async (data: InquiryFormValues): Promise<void> => {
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
        sourcePage: sourcePageName || '',
        product: data.product || '',
        date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      },
      publicKey,
    );

    console.info('[EmailJS 전송 성공]', response.status, response.text);
  };

  const smsSend = async (data: InquiryFormValues): Promise<void> => {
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
        sourcePage: sourcePageName,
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

      failures.push({ type: 'email', message });
      console.error('[EmailJS 전송 실패]', emailResult.reason);
    }

    if (smsResult.status === 'rejected') {
      const message = getErrorMessage(smsResult.reason);

      failures.push({ type: 'sms', message });
      console.error('[문자 전송 실패]', smsResult.reason);
    }

    if (failures.length === 0) {
      toast.success('상담 신청이 완료되었습니다.');
      return;
    }

    toast.success('상담 신청은 정상적으로 접수되었습니다.');

    if (failures.length === 2) {
      toast.warning('관리자 메일과 문자 알림 전송에 실패했습니다.');
      return;
    }

    const failure = failures[0];

    if (failure.type === 'email') {
      toast.warning(`관리자 메일 알림 전송에 실패했습니다. ${failure.message}`);
      return;
    }

    toast.warning(`관리자 문자 알림 전송에 실패했습니다. ${failure.message}`);
  };

  const onValid: SubmitHandler<InquiryFormValues> = async (
    data,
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
        ...(sourcePage ? { sourcePage } : {}),
        ...(product ? { product } : {}),
        createdAt: now,
        updatedAt: now,
      };

      await addDoc(collection(firebaseDB, CollectionEnum.CONTACTS), newData);
      trackInquiry();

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

  const onInvalid = (formErrors: FieldErrors<InquiryFormValues>): void => {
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
    <form css={content} onSubmit={handleSubmit(onValid, onInvalid)}>
      {sortedProducts.length > 0 && (
        <div css={optionsSection}>
          <h3 css={optionsTitle}>{productTitle}</h3>

          <div css={options}>
            {sortedProducts.map((product, index) => (
              <label key={product.id} css={option}>
                <input
                  type="radio"
                  value={product.label}
                  {...register('product', {
                    required: '문의 상품을 선택해주세요.',
                  })}
                  defaultChecked={index === 0}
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
        <label htmlFor={`${sourcePage || 'contact'}-name`}>🏠 매장명</label>
        <input
          id={`${sourcePage || 'contact'}-name`}
          type="text"
          {...register('name', { required: '매장명이 비어있습니다.' })}
          placeholder="매장명을 입력해주세요."
        />
        {errors.name && (
          <FormErrorMessage message={errors.name.message || ''} />
        )}
      </div>

      <div css={row}>
        <label htmlFor={`${sourcePage || 'contact'}-location`}>📍 지역</label>
        <input
          id={`${sourcePage || 'contact'}-location`}
          type="text"
          {...register('location', { required: '지역이 비어있습니다.' })}
          placeholder="지역을 입력해주세요."
        />
        {errors.location && (
          <FormErrorMessage message={errors.location.message || ''} />
        )}
      </div>

      <div css={row}>
        <label htmlFor={`${sourcePage || 'contact'}-tel`}>📞 연락처</label>
        <input
          id={`${sourcePage || 'contact'}-tel`}
          type="tel"
          {...register('tel', { required: '연락처가 비어있습니다.' })}
          placeholder="연락처를 입력해주세요."
        />
        {errors.tel && <FormErrorMessage message={errors.tel.message || ''} />}
      </div>

      <div css={row}>
        <label htmlFor={`${sourcePage || 'contact'}-inquiry`}>
          💬 문의 내용
        </label>
        <textarea
          id={`${sourcePage || 'contact'}-inquiry`}
          {...register('inquiry', { required: '문의 내용이 비어있습니다.' })}
          placeholder="문의 내용을 입력해주세요."
          rows={12}
        />
        {errors.inquiry && (
          <FormErrorMessage message={errors.inquiry.message || ''} />
        )}
      </div>

      <button type="submit" css={submit} disabled={!isValid || isCreating}>
        <span>{isCreating ? '전송 중...' : '상담 신청하기'}</span>
      </button>
    </form>
  );
}
