import { GetServerSideProps } from 'next';
import { firebaseAdminDB } from 'initFirebaseAdmin';
import { PosCoverType } from '@infrastructure/dtos/cover';
import { CollectionEnum } from '@infrastructure/enums/collections';
import { Cover } from '@presentation/features/cover';

export default function CoverPage({
  data,
}: {
  data: PosCoverType[];
}): React.ReactNode {
  return <Cover data={data} />;
}

export const getServerSideProps: GetServerSideProps = async (_context) => {
  const dataRef = await firebaseAdminDB
    .collection(CollectionEnum.POS_COVERS)
    .orderBy('order', 'asc')
    .get();
  const data = dataRef.docs.map((doc) => doc.data() as PosCoverType);

  return {
    props: { data },
  };
};
