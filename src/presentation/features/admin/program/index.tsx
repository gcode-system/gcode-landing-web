import { ProgramTypes } from '@infrastructure/dtos/program';

export function AdminProgram({
  initialData,
}: {
  initialData: ProgramTypes[];
}): React.ReactNode {
  console.log('initialData: ', initialData);

  return (
    <div>
      <h1>This is AdminProgram Page !!!</h1>
    </div>
  );
}
