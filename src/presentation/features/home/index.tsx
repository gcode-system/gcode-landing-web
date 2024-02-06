import { CompanyInfoTypes } from '@application/firebase/types/company';
import { Section } from '@presentation/components/section';
import { Container } from './styles';

export function Home({
  companyInfo,
}: {
  companyInfo: CompanyInfoTypes;
}): React.ReactNode {
  return (
    <Container>
      <Section useMaxWidth useHorizontalCenterAlignment>
        <h1>{companyInfo.name}</h1>
        <h1>{companyInfo.owner}</h1>
      </Section>
    </Container>
  );
}
