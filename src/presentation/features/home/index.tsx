import { CompanyInfoTypes } from '@application/firebase/types/company';
import { Section } from '@presentation/components/section';
import { Hero } from './hero';

export function Home({
  companyInfo,
}: {
  companyInfo: CompanyInfoTypes;
}): React.ReactNode {
  return (
    <Section>
      {/* <Hero /> */}
      <></>
    </Section>
  );
}
