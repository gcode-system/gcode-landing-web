import { HomeMeritType } from '@infrastructure/dtos/home';

export function AdminHomeMerit({
  initialData,
}: {
  initialData: HomeMeritType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminHomeMerit Page !!!</h1>
    </div>
  );
}
