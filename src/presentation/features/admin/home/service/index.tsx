import { HomeServiceType } from '@infrastructure/dtos/home';

export function AdminHomeService({
  initialData,
}: {
  initialData: HomeServiceType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminHomeService Page !!!</h1>
    </div>
  );
}
