import { StoreType } from '@infrastructure/dtos/store';

export function AdminStore({
  initialData,
}: {
  initialData: StoreType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminStore Page !!!</h1>
    </div>
  );
}
