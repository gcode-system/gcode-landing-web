import type { NextApiRequest, NextApiResponse } from 'next';
import net from 'net';

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { key, tel, cb, msg, title, date, charset } = req.body;

  if (!key || !tel || !cb || !msg) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const messageData = {
    key,
    tel,
    cb,
    msg,
    title,
    date,
    charset,
  };

  const messageJson = JSON.stringify(messageData);
  const messageLength = Buffer.byteLength(messageJson, 'utf8')
    .toString()
    .padStart(4, '0'); // Ensure correct byte length
  const fullMessage = `06${messageLength}${messageJson}`;

  const client = new net.Socket();

  client.connect(9201, '211.172.232.124', () => {
    console.log('Connected to server');
    client.write(fullMessage);
  });

  client.on('data', (data) => {
    console.log('Received: ' + data);
    client.destroy();

    // 서버로부터 받은 응답을 클라이언트로 전달
    if (!res.headersSent) {
      res
        .status(200)
        .json({ message: 'SMS sent successfully', response: data.toString() });
    }
  });

  client.on('close', () => {
    console.log('Connection closed');
    if (!res.headersSent) {
      res.status(500).json({ message: 'Connection closed before response' });
    }
  });

  client.on('error', (error) => {
    console.error('Socket Error: ', error);
    if (!res.headersSent) {
      res.status(500).json({ message: 'Socket error', error });
    }
  });

  // 응답이 누락되지 않도록 타임아웃 처리
  setTimeout(() => {
    if (!res.headersSent) {
      res.status(504).json({ message: 'Timeout waiting for server response' });
    }
  }, 10000); // 10초 후 타임아웃 처리
}
