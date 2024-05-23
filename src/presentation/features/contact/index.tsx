import { useState } from 'react';
import { SubmitHandler, useForm } from 'react-hook-form';
import { v4 as uuidv4 } from 'uuid';
import dayjs from 'dayjs';
import { addDoc, collection } from 'firebase/firestore';
import { firebaseDB } from 'initFirebase';
import { isMobile } from 'react-device-detect';
import emailjs from '@emailjs/browser';
import { toast } from 'react-toastify';
import { TitleType } from '@infrastructure/dtos/common';
import { ContactType } from '@infrastructure/dtos/contact';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Title } from '@presentation/components/title';
import { FadeInContent } from '@presentation/components/fadeInContent';
import { FormErrorMessage } from './components/error';
import { container, content, row, submit } from './styles';

const ICODE_API_KEY = '6c92406fa0e0fc93adaf03d1692f8b2a';
const ICODE_SEND_NUMBER = '16884388'; // 지정된 발신자
const ICODE_RECEIVE_NUMBER = '01041411499'; // 수신자
const ICODE_LMS_TITLE = '지코드시스템 상담 문의';

export function Contact({ title }: { title: TitleType }): React.ReactNode {
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const {
    register,
    reset,
    setFocus,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<ContactType>();

  const emailSend = async (data: ContactType) => {
    emailjs
      .send(
        'service_lgz6mgi',
        'template_s4rie9o',
        {
          name: data.name,
          location: data.location,
          email: data.email,
          tel: data.tel,
          inquiry: data.inquiry,
          date: dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss'),
        },
        'FNcREWm03chZLFYSA'
      )
      .then(
        (_response) => {},
        (_error) => {}
      );
  };

  const smsSend = async (data: ContactType) => {
    const currentDate = dayjs(new Date()).format('YYYY-MM-DD HH:mm:ss');
    const messageContent = `지코드시스템 홈페이지에서 '${data.name}'님으로부터 문의가 접수되었습니다.\n(${currentDate})\n\n· 성함: ${data.name}\n· 지역: ${data.location}\n· 이메일: ${data.email}\n· 연락처: ${data.tel}\n· 문의내용: ${data.inquiry}`;

    const messageData = {
      key: ICODE_API_KEY,
      tel: ICODE_RECEIVE_NUMBER,
      cb: ICODE_SEND_NUMBER,
      msg: messageContent,
      title: ICODE_LMS_TITLE,
      date: '',
      charset: 'utf-8',
    };

    try {
      await fetch('/api/send-sms', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(messageData),
      });
    } catch (error) {
      console.error('Fetch Error:', error);
    }
  };

  const onValid: SubmitHandler<ContactType> = async (data, event) => {
    if (isCreating) return;

    setIsCreating(true);

    try {
      const now = dayjs().toISOString();
      const newData: ContactType = {
        id: uuidv4(),
        name: data.name,
        location: data.location,
        email: data.email,
        tel: data.tel,
        inquiry: data.inquiry,
        createdAt: now,
        updatedAt: now,
      };
      await addDoc(collection(firebaseDB, CollectionEnum.CONTACTS), newData);

      await emailSend(data);

      await smsSend(data);

      toast.success(`상담 신청이 완료되었습니다.`);
      setFocus('name');

      reset();
    } catch (error) {
    } finally {
      setIsCreating(false);
    }
  };

  const onInValid = (errors: Record<string, any>): void => {
    Object.values(errors).forEach((error): void => {
      toast.error(error.message);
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

      <FadeInContent>
        <form css={content} onSubmit={handleSubmit(onValid, onInValid)}>
          <div css={row}>
            <label htmlFor="name">🏠 매장명</label>
            <input
              id="name"
              type="text"
              {...register('name', { required: '매장명이 비어있습니다.' })}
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
              {...register('location', { required: '지역이 비어있습니다.' })}
              placeholder="지역을 입력해주세요."
            />
            {errors.location && (
              <FormErrorMessage message={errors.location.message || ''} />
            )}
          </div>

          <div css={row}>
            <label htmlFor="email">📧 이메일</label>
            <input
              id="email"
              type="email"
              {...register('email', { required: '이메일이 비어있습니다.' })}
              placeholder="이메일을 입력해주세요."
            />
            {errors.email && (
              <FormErrorMessage message={errors.email.message || ''} />
            )}
          </div>

          <div css={row}>
            <label htmlFor="tel">📞 연락처</label>
            <input
              id="tel"
              type="tel"
              {...register('tel', { required: '연락처이 비어있습니다.' })}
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
              rows={isMobile ? 14 : 12}
            />
            {errors.inquiry && (
              <FormErrorMessage message={errors.inquiry.message || ''} />
            )}
          </div>

          <button type="submit" css={submit} disabled={!isValid}>
            <span>상담 신청하기</span>
          </button>
        </form>
      </FadeInContent>
    </div>
  );
}
