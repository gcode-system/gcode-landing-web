import type { NextApiRequest, NextApiResponse } from 'next';
import { getToken } from 'next-auth/jwt';
import * as admin from 'firebase-admin';
import { randomUUID } from 'crypto';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import type { ProductRenewType } from '@/infrastructure/dtos/product_renew';
import type { ProductTypeRenewType } from '@/infrastructure/dtos/product_type_renew';
import { INDUSTRIES, INDUSTRY_TYPES } from '@/application/industry/model';

export const config = { api: { bodyParser: { sizeLimit: '5mb' } } };
class InputError extends Error {}
const fail = (message: string): never => { throw new InputError(message); };
const text = (value: unknown, max = 500): string => {
  if (typeof value !== 'string' || value.length > max) return fail('입력값을 확인해주세요.');
  return value.trim();
};
const order = (value: unknown): number => {
  if (typeof value !== 'number' || !Number.isFinite(value)) return fail('순서를 확인해주세요.');
  return value;
};
const key = (value: unknown): string => {
  const result = text(value, 150);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(result)) return fail('영문 URL 값을 확인해주세요.');
  return result;
};
const required = (value: unknown, max = 500) => text(value, max) || fail('필수 항목을 입력해주세요.');
const slug = (value: unknown) => {
  const result = text(value ?? '', 150);
  if (result && !/^[a-z0-9가-힣]+(?:-[a-z0-9가-힣]+)*$/.test(result)) return fail('카드 URL 값을 확인해주세요.');
  return result;
};

function validateCards(items: ProductRenewType[], types: ProductTypeRenewType[]) {
  const typeSet = new Set(types.map((item) => item.type));
  const scope = new Set<string>();
  for (const card of items) {
    if (!typeSet.has(card.type)) fail('먼저 업종구분을 등록해주세요.');
    const parent = card.parentId ? items.find((item) => item.id === card.parentId && item.type === card.type && !item.parentId) : undefined;
    if (card.parentId && (!parent || parent.id === card.id)) fail('상위 아이템을 확인해주세요.');
    if (card.slug) {
      if (parent?.slug === card.slug || items.some((item) => item.id === card.slug)) fail('다른 URL을 사용해주세요.');
      const key = `${card.type}/${card.parentId || ''}/${card.slug}`;
      if (scope.has(key)) fail('동일한 URL이 이미 있습니다.');
      scope.add(key);
    }
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return res.status(405).end(); }
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const user = token?.user as { role?: number } | undefined;
  if (!user || typeof user.role !== 'number' || user.role < 2) return res.status(401).json({ message: '관리자 로그인이 필요합니다.' });
  // Reject browser cross-origin writes (JSON endpoint, same-origin fetch).
  if (!String(req.headers['content-type']).startsWith('application/json') || req.headers['sec-fetch-site'] === 'cross-site') return res.status(403).end();
  try {
    const { action, entity, id: rawId, data } = req.body || {};
    if (action === 'upload') {
      const match = /^data:(image\/(?:png|jpeg|webp|gif));base64,([A-Za-z0-9+/=]+)$/.exec(text(data, 4500000));
      if (!match) return fail('PNG, JPEG, WebP, GIF 이미지만 업로드할 수 있습니다.');
      const bytes = Buffer.from(match[2], 'base64');
      if (!bytes.length || bytes.length > 3 * 1024 * 1024) return fail('이미지는 3MB 이하로 첨부해주세요.');
      const mime = match[1];
      const valid = mime === 'image/png' ? bytes.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10])) :
        mime === 'image/jpeg' ? bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255 :
        mime === 'image/gif' ? /^GIF8[79]a$/.test(bytes.subarray(0,6).toString()) :
        bytes.subarray(0,4).toString() === 'RIFF' && bytes.subarray(8,12).toString() === 'WEBP';
      if (!valid) return fail('올바른 이미지 파일을 선택해주세요.');
      const bucketName = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET;
      if (!bucketName) throw new Error('Missing Firebase Storage bucket');
      const bucket = admin.storage().bucket(bucketName);
      const path = `${INDUSTRIES}/${randomUUID()}.${mime.split('/')[1]}`;
      const downloadToken = randomUUID();
      await bucket.file(path).save(bytes, { resumable: false, metadata: { contentType: mime, metadata: { firebaseStorageDownloadTokens: downloadToken } } });
      return res.status(200).json({ url: `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(bucket.name)}/o/${encodeURIComponent(path)}?alt=media&token=${downloadToken}` });
    }
    if (entity !== 'type' && entity !== 'card') return fail('잘못된 관리 대상입니다.');
    if (!['create', 'update', 'delete', 'content', 'faq', 'inquiry'].includes(action)) return fail('잘못된 요청입니다.');
    const id = key(rawId);
    const categories = firebaseAdminDB.collection(INDUSTRY_TYPES);
    const cards = firebaseAdminDB.collection(INDUSTRIES);
    await firebaseAdminDB.runTransaction(async (tx) => {
      const [typeSnapshot, cardSnapshot] = await Promise.all([tx.get(categories.orderBy('order')), tx.get(cards.orderBy('order'))]);
      const types = typeSnapshot.docs.map((doc) => doc.data() as ProductTypeRenewType);
      const items = cardSnapshot.docs.map((doc) => doc.data() as ProductRenewType);
      const docs = entity === 'type' ? typeSnapshot.docs : cardSnapshot.docs;
      const existingDoc = docs.find((doc) => doc.data().id === id);
      if (action === 'create' ? !!existingDoc : !existingDoc) fail('관리 항목이 변경되었습니다. 새로고침해주세요.');
      const now = new Date().toISOString();
      const target = existingDoc?.ref || (entity === 'type' ? categories : cards).doc(id);
      if (entity === 'type') {
        if (action === 'delete') {
          const old = types.find((item) => item.id === id)!;
          if (items.some((item) => item.type === old.type)) fail('이 업종의 아이템을 먼저 이동하거나 삭제해주세요.');
          tx.delete(target); return;
        }
        if (action !== 'create' && action !== 'update') return fail('잘못된 업종 요청입니다.');
        const type = key(data?.type);
        if (types.some((item) => item.id !== id && item.type === type)) fail('동일한 업종 URL이 이미 있습니다.');
        const values = { type, title: required(data?.title, 100), order: order(data?.order), updatedAt: now };
        if (action === 'create') tx.create(target, { ...values, id, createdAt: now });
        else {
          const old = types.find((item) => item.id === id)!;
          // Update every linked card (roots and children) atomically with the category.
          // IDs, parent relationships and all other card fields remain unchanged.
          if (old.type !== type) {
            const linkedDocs = cardSnapshot.docs.filter((doc) => doc.data().type === old.type);
            if (linkedDocs.length > 499) fail('연결된 아이템이 너무 많아 한 번에 업종 URL을 변경할 수 없습니다.');
            for (const doc of linkedDocs) tx.update(doc.ref, { type, updatedAt: now });
          }
          tx.update(target, values);
        }
        return;
      }
      if (action === 'delete') {
        if (items.some((item) => item.parentId === id)) fail('하위 아이템을 먼저 삭제하거나 이동해주세요.');
        tx.delete(target); return;
      }
      if (action === 'content') {
        tx.update(target, { content: text(data?.content, 800000), updatedAt: now }); return;
      }
      if (action === 'faq' || action === 'inquiry') {
        const list = action === 'faq' ? data?.faqs : data?.inquiryProducts;
        if (!Array.isArray(list) || list.length > 100) return fail('항목을 확인해주세요.');
        if (action === 'faq') tx.update(target, { faqTitle: required(data?.faqTitle, 100), faqs: list.map((item) => ({ id: key(item.id), question: required(item.question, 1000), answer: required(item.answer, 20000), order: order(item.order) })), updatedAt: now });
        else tx.update(target, { inquiryEnabled: data?.inquiryEnabled === true, inquiryProducts: list.map((item) => ({ id: key(item.id), name: text(item.name), order: order(item.order) })), updatedAt: now });
        return;
      }
      const thumbnailUrl = required(data?.thumbnailUrl, 2000);
      const prefix = `https://firebasestorage.googleapis.com/v0/b/${encodeURIComponent(process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '')}/o/${encodeURIComponent(INDUSTRIES + '/')}`;
      if (!thumbnailUrl.startsWith(prefix)) fail('업종 이미지 업로드를 확인해주세요.');
      const values = { type: key(data?.type), name: required(data?.name), desc: required(data?.desc, 5000), parentId: data?.parentId ? key(data.parentId) : '', slug: slug(data?.slug), thumbnailUrl, order: order(data?.order), updatedAt: now };
      const old = items.find((item) => item.id === id);
      const next = { ...old, ...values, id, createdAt: old?.createdAt || now };
      validateCards([...items.filter((item) => item.id !== id), next], types);
      if (action === 'create') tx.create(target, { ...next, faqTitle: 'FAQ', faqs: [], inquiryEnabled: true });
      else tx.update(target, values);
    });
    return res.status(200).json({ ok: true });
  } catch (error) {
    if (error instanceof InputError) return res.status(400).json({ message: error.message });
    console.error('Industry admin request failed', error);
    return res.status(500).json({ message: '업종 관리 요청을 처리하지 못했습니다.' });
  }
}
