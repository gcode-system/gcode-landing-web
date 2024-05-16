import { ProductType } from '@infrastructure/dtos/product';

export function AdminProduct({
  initialData,
}: {
  initialData: ProductType[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminProduct Page !!!</h1>
    </div>
  );
}
