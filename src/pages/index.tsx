import { GetServerSideProps } from 'next';
import { CompanyInfoTypes } from '@application/firebase/types/company';
import { getCompanyInfo } from '@application/firebase/services/company_service';
import { Home } from '@presentation/features/home';

export default function HomePage({
  companyInfo,
}: {
  companyInfo: CompanyInfoTypes;
}) {
  return <Home companyInfo={companyInfo} />;
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const companyInfo = await getCompanyInfo();

  return {
    props: { companyInfo },
  };
};
