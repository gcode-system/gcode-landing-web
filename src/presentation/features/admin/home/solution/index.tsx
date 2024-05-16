import { HomeSolutionType } from '@infrastructure/dtos/home';

export function AdminHomeSolution({
  initialData,
}: {
  initialData: HomeSolutionType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminHomeSolution Page !!!</h1>
    </div>
  );
}
