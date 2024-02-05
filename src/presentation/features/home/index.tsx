import { CompanyInfoTypes } from '@application/firebase/types/company';
import { Inner } from '@presentation/components/inner';

export function Home({
  companyInfo,
}: {
  companyInfo: CompanyInfoTypes;
}): React.ReactNode {
  return (
    <Inner>
      <h1>This is Home Page !!!</h1>
      <div style={{ height: '500vh' }}>
        <p>{companyInfo.name}</p>
        <p>{companyInfo.owner}</p>
      </div>
    </Inner>
  );
}
