import { HomeStoreType } from '@infrastructure/dtos/home';

export function AdminHomeStore({
  initialData,
}: {
  initialData: HomeStoreType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminHomeStore Page !!!</h1>
    </div>
  );
}
