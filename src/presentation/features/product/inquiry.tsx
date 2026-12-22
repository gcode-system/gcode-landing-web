import { trackInquiry } from '@/lib/naverTracking';
import { useMemo, useState } from 'react';
import { FieldErrors, SubmitHandler, useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import { addDoc, collection } from 'firebase/firestore';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';

import { ContactType } from '@infrastructure/dtos/contact';
import {
  ProductInquiryProductType,
  ProductRenewType,
} from '@infrastructure/dtos/product_renew';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { FormErrorMessage } from '@presentation/features/contact/components/error';
import { firebaseDB } from 'initFirebase';
import { row, submit } from '@presentation/features/contact/styles';
import {
  inquiryDescription,
  inquiryForm,
  inquiryRadioGroup,
  inquiryRadioOption,
  inquirySection,
  inquiryTitle,
} from './styles';

type ProductInquiryFormValues = Pick<
  ContactType,
  'name' | 'location' | 'tel' | 'inquiry'
> & {
  inquiryProductId: string;
};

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

export function ProductInquiry({
  product,
  industry = false,
}: {
  industry?: boolean;
  product: ProductRenewType;
}): React.ReactNode {
  const [isCreating, setIsCreating] = useState(false);
  const inquiryProducts = useMemo<ProductInquiryProductType[]>(() => {
    const savedProducts = (product.inquiryProducts || [])
      .map((item) => ({
        id: String(item.id || '').trim(),
        name: String(item.name || '').trim(),
        order: Number(item.order),
      }))
      .filter((item) => item.id && item.name)
      .sort((a, b) => a.order - b.order);

    if (savedProducts.length > 0) {
      return savedProducts;
    }

    return (product.inquiryOptions || [])
      .map((value, index) => ({
        id: `legacy-${product.id}-${index}`,
        name: String(value || '').trim(),
        order: index + 1,
      }))
      .filter((item) => item.name);
  }, [product.id, product.inquiryOptions, product.inquiryProducts]);

  const {
    register,
    reset,
    setFocus,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ProductInquiryFormValues>({
    mode: 'onChange',
    defaultValues: {
      inquiryProductId: '',
    },
  });

  if (product.inquiryEnabled === false || inquiryProducts.length === 0) {
    return null;
  }

  const getSelectedInquiryProduct = (
    inquiryProductId: string,
  ): ProductInquiryProductType | null => {
    return (
      inquiryProducts.find((item) => item.id === inquiryProductId) || null
    );
  };

  const buildInquiryText = (
    data: ProductInquiryFormValues,
    selectedProductName: string,
  ): string => {
    return `${industry ? "업종 소개" : "제품"}: ${product.name}\n문의 상품 선택: ${selectedProductName}\n\n${data.inquiry.trim()}`;
  };

  const emailSend = async (
    data: ProductInquiryFormValues,
    selectedProductName: string,
  ): Promise<void> => {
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
        inquiry: buildInquiryText(data, selectedProductName),
        sourcePage: `${industry ? "업종선택" : "제품소개"} > ${product.name}`,
        product: selectedProductName,
        date: dayjs().format('YYYY-MM-DD HH:mm:ss'),
      },
      publicKey,
    );

    console.info('[제품 모달 EmailJS 전송 성공]', response.status, response.text);
  };

  const smsSend = async (
    data: ProductInquiryFormValues,
    selectedProductName: string,
  ): Promise<void> => {
    const response = await fetch('/api/send-sms', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: data.name,
        location: data.location,
        tel: data.tel,
        inquiry: buildInquiryText(data, selectedProductName),
        sourcePage: `${industry ? "업종선택" : "제품소개"} > ${product.name}`,
        product: selectedProductName,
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

    console.info('[제품 모달 문자 전송 성공]', result);
  };

  const handleNotificationResults = (
    results: PromiseSettledResult<void>[],
  ): void => {
    const [emailResult, smsResult] = results;
    const failures: NotificationFailure[] = [];

    if (emailResult.status === 'rejected') {
      failures.push({
        type: 'email',
        message: getErrorMessage(emailResult.reason),
      });
      console.error('[제품 모달 EmailJS 전송 실패]', emailResult.reason);
    }

    if (smsResult.status === 'rejected') {
      failures.push({
        type: 'sms',
        message: getErrorMessage(smsResult.reason),
      });
      console.error('[제품 모달 문자 전송 실패]', smsResult.reason);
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

    if (failures[0].type === 'email') {
      toast.warning(`관리자 메일 알림 전송에 실패했습니다. ${failures[0].message}`);
      return;
    }

    toast.warning(`관리자 문자 알림 전송에 실패했습니다. ${failures[0].message}`);
  };

  const onValid: SubmitHandler<ProductInquiryFormValues> = async (
    data,
  ): Promise<void> => {
    if (isCreating) return;

    const selectedInquiryProduct = getSelectedInquiryProduct(
      data.inquiryProductId,
    );

    if (!selectedInquiryProduct) {
      toast.error('문의 상품을 선택해주세요.');
      return;
    }

    setIsCreating(true);

    try {
      const now = dayjs().toISOString();
      const selectedProductName = selectedInquiryProduct.name;
      const inquiryText = buildInquiryText(data, selectedProductName);
      const newData: ContactType = {
        id: uuidv4(),
        name: data.name.trim(),
        location: data.location.trim(),
        tel: data.tel.trim(),
        inquiry: inquiryText,
        sourcePage: industry ? '/industry' : '/product',
        productId: product.id,
        product: selectedProductName,
        createdAt: now,
        updatedAt: now,
      };

      await addDoc(collection(firebaseDB, CollectionEnum.CONTACTS), newData);
      trackInquiry();

      const notificationResults = await Promise.allSettled([
        emailSend(data, selectedProductName),
        smsSend(data, selectedProductName),
      ]);

      handleNotificationResults(notificationResults);
      reset({
        inquiryProductId: '',
        name: '',
        location: '',
        tel: '',
        inquiry: '',
      });

      requestAnimationFrame(() => {
        setFocus('name');
      });
    } catch (error) {
      console.error('[제품 모달 상담 문의 저장 실패]', error);
      toast.error(`상담 신청을 저장하지 못했습니다. ${getErrorMessage(error)}`);
    } finally {
      setIsCreating(false);
    }
  };

  const onInvalid = (formErrors: FieldErrors<ProductInquiryFormValues>): void => {
    const messages = [
      formErrors.inquiryProductId?.message,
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

  const fieldPrefix = `product-inquiry-${product.id}`;

  return (
    <section id={fieldPrefix} css={inquirySection}>
      <h2 css={inquiryTitle}>문의하기</h2>
      <p css={inquiryDescription}>
        문의할 제품을 하나 선택한 뒤 상담 내용을 남겨주세요.
      </p>

      <form css={inquiryForm} onSubmit={handleSubmit(onValid, onInvalid)}>
        <div css={row}>
          <label htmlFor={`${fieldPrefix}-name`}>🏠 매장명</label>
          <input
            id={`${fieldPrefix}-name`}
            type="text"
            {...register('name', { required: '매장명이 비어있습니다.' })}
            placeholder="매장명을 입력해주세요."
          />
          {errors.name && <FormErrorMessage message={errors.name.message || ''} />}
        </div>

        <div css={row}>
          <label htmlFor={`${fieldPrefix}-location`}>📍 지역</label>
          <input
            id={`${fieldPrefix}-location`}
            type="text"
            {...register('location', { required: '지역이 비어있습니다.' })}
            placeholder="지역을 입력해주세요."
          />
          {errors.location && (
            <FormErrorMessage message={errors.location.message || ''} />
          )}
        </div>

        <div css={row}>
          <label htmlFor={`${fieldPrefix}-tel`}>📞 연락처</label>
          <input
            id={`${fieldPrefix}-tel`}
            type="tel"
            {...register('tel', { required: '연락처가 비어있습니다.' })}
            placeholder="연락처를 입력해주세요."
          />
          {errors.tel && <FormErrorMessage message={errors.tel.message || ''} />}
        </div>

        <div css={row}>
          <label>📦 문의 상품 선택</label>
          <div css={inquiryRadioGroup}>
            {inquiryProducts.map((inquiryProduct) => (
              <label
                key={inquiryProduct.id}
                css={inquiryRadioOption}
                htmlFor={`${fieldPrefix}-product-${inquiryProduct.id}`}
              >
                <input
                  id={`${fieldPrefix}-product-${inquiryProduct.id}`}
                  type="radio"
                  value={inquiryProduct.id}
                  {...register('inquiryProductId', {
                    required: '문의 상품을 선택해주세요.',
                  })}
                />
                <span>{inquiryProduct.name}</span>
              </label>
            ))}
          </div>
          {errors.inquiryProductId && (
            <FormErrorMessage message={errors.inquiryProductId.message || ''} />
          )}
        </div>

        <div css={row}>
          <label htmlFor={`${fieldPrefix}-inquiry`}>💬 문의 내용</label>
          <textarea
            id={`${fieldPrefix}-inquiry`}
            {...register('inquiry', { required: '문의 내용이 비어있습니다.' })}
            placeholder="문의 내용을 입력해주세요."
            rows={8}
          />
          {errors.inquiry && (
            <FormErrorMessage message={errors.inquiry.message || ''} />
          )}
        </div>

        <button type="submit" css={submit} disabled={!isValid || isCreating}>
          <span>{isCreating ? '전송 중...' : '상담 신청하기'}</span>
        </button>
      </form>
    </section>
  );
}
