import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { css } from '@emotion/react';
import { AdminPageTypes } from '@infrastructure/data/pages/admin/types';
import { adminPages } from '@infrastructure/data/pages/admin';
import { AdminAuth } from '@presentation/features/admin/auth';
import { AuthLayoutProps } from './types';
import {
  activeItem,
  container,
  content,
  inner,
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

  const currentPageData = findCurrentPage(adminPages, router.pathname);
  const pageTitle = currentPageData ? currentPageData.title : '';

  const handleLogout = async () => {
    await signOut();
    router.push('/admin/auth');
  };

  function findCurrentPage(
    pages: AdminPageTypes[],
    path: string
  ): AdminPageTypes | undefined {
    for (const page of pages) {
      if (page.url === path) {
        return page;
      }
      if (page.children) {
        const childPage = findCurrentPage(page.children, path);
        if (childPage) {
          return childPage;
        }
      }
    }
    return undefined;
  }

  return (
    <main css={container}>
      <div css={layout}>
        <section css={sidebar}>
          <ul css={items}>
            {adminPages.map((page) => (
              <li key={page.id}>
                <span>{page.title}</span>
                {page.children && (
                  <ul>
                    {page.children.map((child) => (
                      <li
                        key={child.id}
                        css={css`
                          ${router.pathname === child.url ? activeItem : ''};
                        `}
                      >
                        {child.url ? (
                          <Link href={child.url}>
                            <span>{child.title}</span>
                          </Link>
                        ) : (
                          <span>{child.title}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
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

          <div css={inner}>{children}</div>
        </section>
      </div>
    </main>
  );
}
