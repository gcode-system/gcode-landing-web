import { db } from 'firebase';
import {
  CompanyInfoInit,
  CompanyInfoTypes,
} from '@application/firebase/types/company';

export async function getCompanyInfo(): Promise<CompanyInfoTypes> {
  const companyInfoRef = await db.collection('company').doc('info').get();

  let companyInfo = CompanyInfoInit;
  if (companyInfoRef.exists) {
    companyInfo = companyInfoRef.data() as CompanyInfoTypes;
  }

  return companyInfo;
}
