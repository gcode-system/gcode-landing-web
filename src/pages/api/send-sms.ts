import { COMPANY_NAME } from '@/constants/company';
import type { NextApiRequest, NextApiResponse } from 'next';
import net from 'net';
import dayjs from 'dayjs';

type SmsRequestBody = {
  name?: string;
  location?: string;
  tel?: string;
  inquiry?: string;
  sourcePage?: string;
  product?: string;
};

const ICODE_HOST = '211.172.232.124';
const ICODE_PORT = 9201;
const SOCKET_TIMEOUT = 10000;

const ICODE_SUCCESS_CODES = new Set(['00', '17']);

const ICODE_ERROR_MESSAGES: Record<string, string> = {
  '23': '전송 데이터, 예약 날짜 또는 발신번호를 확인해주세요.',
  '85': '아이코드에 등록되지 않은 발신번호입니다.',
  '87': '아이코드 인증에 실패했습니다.',
  '88': '현재 아이코드 연동 모듈을 사용할 수 없습니다.',
  '96': '사용할 수 없는 아이코드 토큰키입니다.',
  '97': '아이코드 잔여 코인이 부족합니다.',
  '98': '아이코드 서비스 사용 기간이 만료되었습니다.',
  '99': '아이코드 서비스를 사용할 수 없습니다. 토큰키와 등록된 서버 IP를 확인해주세요.',
};

function normalizePhoneNumber(value: string): string {
  return value.replace(/[^0-9]/g, '');
}

function getIcodeErrorMessage(responseCode: string): string {
  return (
    ICODE_ERROR_MESSAGES[responseCode] ??
    `문자 전송에 실패했습니다. ICODE 응답 코드: ${responseCode || '확인 불가'}`
  );
}

function sendPacket(packet: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const client = new net.Socket();

    let response = '';
    let settled = false;

    const resolveOnce = (value: string): void => {
      if (settled) return;

      settled = true;
      client.destroy();
      resolve(value);
    };

    const rejectOnce = (error: Error): void => {
      if (settled) return;

      settled = true;
      client.destroy();
      reject(error);
    };

    client.setTimeout(SOCKET_TIMEOUT);

    client.connect(ICODE_PORT, ICODE_HOST, () => {
      client.write(packet);
    });

    client.on('data', (data: Buffer) => {
      response += data.toString('utf8');

      /*
       * 아이코드 응답 코드는 6번째 인덱스부터 2자리입니다.
       * 따라서 최소 8글자가 수신될 때까지 기다립니다.
       */
      if (response.length >= 8) {
        resolveOnce(response);
      }
    });

    client.once('timeout', () => {
      rejectOnce(new Error('문자 서버 응답 시간이 초과되었습니다.'));
    });

    client.once('error', (error: Error) => {
      rejectOnce(error);
    });

    client.once('close', (hadError: boolean) => {
      if (settled || hadError) return;

      if (response.length >= 8) {
        resolveOnce(response);
        return;
      }

      rejectOnce(
        new Error('문자 서버가 정상적인 응답 없이 연결을 종료했습니다.'),
      );
    });
  });
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');

    return res.status(405).json({
      message: '허용되지 않은 요청 방식입니다.',
    });
  }

  const body =
    typeof req.body === 'object' && req.body !== null
      ? (req.body as SmsRequestBody)
      : {};

  const name = body.name?.trim();
  const location = body.location?.trim();
  const tel = body.tel?.trim();
  const inquiry = body.inquiry?.trim();
  const sourcePage = body.sourcePage?.trim();
  const product = body.product?.trim();

  if (!name || !location || !tel || !inquiry) {
    return res.status(400).json({
      message: '문자 전송에 필요한 문의 정보가 누락되었습니다.',
    });
  }

  const apiKey = process.env.ICODE_API_KEY?.trim();
  const sendNumber = process.env.ICODE_SEND_NUMBER?.trim();
  const receiveNumber = process.env.ICODE_RECEIVE_NUMBER?.trim();

  if (!apiKey || !sendNumber || !receiveNumber) {
    console.error('[ICODE 환경변수 누락]', {
      hasApiKey: Boolean(apiKey),
      hasSendNumber: Boolean(sendNumber),
      hasReceiveNumber: Boolean(receiveNumber),
    });

    return res.status(500).json({
      message: '문자 전송 서버 설정이 누락되었습니다.',
    });
  }

  const normalizedSendNumber = normalizePhoneNumber(sendNumber);

  const normalizedReceiveNumber = normalizePhoneNumber(receiveNumber);

  if (!/^[0-9]{8,11}$/.test(normalizedSendNumber)) {
    return res.status(500).json({
      message: '문자 발신번호 설정이 올바르지 않습니다.',
    });
  }

  if (!/^01(?:0|1|6|7|8|9)[0-9]{7,8}$/.test(normalizedReceiveNumber)) {
    return res.status(500).json({
      message: '문자 수신번호 설정이 올바르지 않습니다.',
    });
  }

  const currentDate = dayjs().format('YYYY-MM-DD HH:mm:ss');

  const messageContent =
    `${COMPANY_NAME} 홈페이지에서 '${name}'님으로부터 문의가 접수되었습니다.\n` +
    `(${currentDate})\n\n` +
    `${sourcePage ? `· 유입페이지: ${sourcePage}\n` : ''}` +
    `${product ? `· 선택상품: ${product}\n` : ''}` +
    `· 성함: ${name}\n` +
    `· 지역: ${location}\n` +
    `· 연락처: ${tel}\n` +
    `· 문의내용: ${inquiry}`;

  const messageData = {
    key: apiKey,
    tel: normalizedReceiveNumber,
    cb: normalizedSendNumber,
    msg: messageContent,
    title: `${COMPANY_NAME} 상담 문의`,
    date: '',
    charset: 'utf-8',
  };

  const messageJson = JSON.stringify(messageData);

  const messageLength = Buffer.byteLength(messageJson, 'utf8')
    .toString()
    .padStart(4, '0');

  const packet = `06${messageLength}${messageJson}`;

  try {
    const rawResponse = await sendPacket(packet);

    /*
     * 응답 예시에는 헤더와 공백이 포함될 수 있으므로
     * 6번째 인덱스부터 정확히 2글자를 읽습니다.
     */
    const responseCode = rawResponse.slice(6, 8);

    console.info('[ICODE 응답]', {
      responseCode,
      rawResponse: JSON.stringify(rawResponse),
      rawResponseLength: rawResponse.length,
    });

    if (!ICODE_SUCCESS_CODES.has(responseCode)) {
      const errorMessage = getIcodeErrorMessage(responseCode);

      console.error('[ICODE 전송 거절]', {
        responseCode,
        errorMessage,
        rawResponse: JSON.stringify(rawResponse),
      });

      return res.status(502).json({
        message: errorMessage,
        responseCode,
      });
    }

    return res.status(200).json({
      message: '문자메시지가 정상적으로 접수되었습니다.',
      responseCode,
      status: responseCode === '17' ? '발송 대기' : '정상 접수',
    });
  } catch (error) {
    console.error('[ICODE 문자 전송 실패]', error);

    return res.status(500).json({
      message:
        error instanceof Error
          ? error.message
          : '문자 전송 중 알 수 없는 오류가 발생했습니다.',
    });
  }
}
