import { HomeReviewType } from '@infrastructure/dtos/home';

export function AdminHomeReview({
  initialData,
}: {
  initialData: HomeReviewType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminHomeReview Page !!!</h1>
    </div>
  );
}
