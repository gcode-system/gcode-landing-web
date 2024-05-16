import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { css } from '@emotion/react';
import { adminPages } from '@infrastructure/data/pages/admin';
import { AdminAuth } from '@presentation/features/admin/auth';
import { AuthLayoutProps } from './types';
import {
  activeItem,
  container,
  content,
  items,
  layout,
  sidebar,
  title,
} from './styles';

export function AuthLayout(props: AuthLayoutProps): React.ReactNode {
  const { children } = props;
  const router = useRouter();
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return <div>Loading...</div>;
  }

  if (!session) {
    return <AdminAuth />;
  }

  const currentPageData = adminPages.find(
    (page) => page.url === router.pathname
  );
  const pageTitle = currentPageData ? currentPageData.title : '';

  const handleLogout = async () => {
    await signOut();
    router.push('/admin/auth');
  };

  return (
    <main css={container}>
      <div css={layout}>
        <section css={sidebar}>
          <ul css={items}>
            {adminPages.map((page) => (
              <li
                key={page.id}
                css={css`
                  ${router.pathname === page.url ? activeItem : ''};
                `}
              >
                <Link key={page.id} href={page.url}>
                  <span>{page.title}</span>
                </Link>
              </li>
            ))}
          </ul>

          <button className="logout" onClick={handleLogout}>
            <span>로그아웃</span>
          </button>
        </section>
        <section css={content}>
          {pageTitle && (
            <div css={title}>
              <h1>{pageTitle}</h1>
            </div>
          )}

          {children}
        </section>
      </div>
    </main>
  );
}
