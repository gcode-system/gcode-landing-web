import { CompanyInfoTypes } from '@application/firebase/types/company';
import { BaseLayout } from '@presentation/layout/base';
import { Inner } from '@presentation/components/inner';

export function Home({
  companyInfo,
}: {
  companyInfo: CompanyInfoTypes;
}): React.ReactNode {
  return (
    <BaseLayout>
      <Inner>
        <h1>This is Home Page !!!</h1>
        <div>
          <p>{companyInfo.name}</p>
          <p>{companyInfo.owner}</p>
        </div>
      </Inner>
    </BaseLayout>
  );
}
