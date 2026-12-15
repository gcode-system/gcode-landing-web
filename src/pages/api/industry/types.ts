import type { NextApiRequest, NextApiResponse } from 'next';
import { getIndustryTypes } from '@/application/industry/server';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); return res.status(405).end(); }
  res.setHeader('Cache-Control', 'no-store');
  try { return res.status(200).json(await getIndustryTypes()); }
  catch (error) { console.error('Industry navigation read failed', error); return res.status(500).json({ message: '업종 조회 실패' }); }
}
