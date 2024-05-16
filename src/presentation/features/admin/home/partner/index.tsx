import { HomePartnerType } from '@infrastructure/dtos/home';

export function AdminHomePartner({
  initialData,
}: {
  initialData: HomePartnerType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminHomePartner Page !!!</h1>
    </div>
  );
}
