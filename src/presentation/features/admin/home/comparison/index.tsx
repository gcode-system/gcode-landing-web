import { HomeComparisonType } from '@infrastructure/dtos/home';

export function AdminHomeComparison({
  initialData,
}: {
  initialData: HomeComparisonType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminHomeComparison Page !!!</h1>
    </div>
  );
}
