import { FaqTypes } from '@infrastructure/dtos/faq';

export function AdminFaq({
  initialData,
}: {
  initialData: FaqTypes[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminFaq Page !!!</h1>
    </div>
  );
}
