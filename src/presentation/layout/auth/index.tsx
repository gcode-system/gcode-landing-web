import { useEffect, useState } from 'react';
import { signOut, useSession } from 'next-auth/react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import { isMobile } from 'react-device-detect';
import { css } from '@emotion/react';
import { AdminPageTypes } from '@infrastructure/data/pages/admin/types';
import { adminPages } from '@infrastructure/data/pages/admin';
import { DesktopPage } from '@presentation/components/desktopPage';
import { AdminAuth } from '@presentation/features/admin/auth';
import { AuthLayoutProps } from './types';
import {
  activeItem,
  container,
  content,
  group,
  groupTitle,
  groups,
  inner,
  items,
  layout,
  link,
  logo,
  logout,
  sidebar,
  title,
} from './styles';

export function AuthLayout(props: AuthLayoutProps): React.ReactNode {
  const { children } = props;
  const router = useRouter();
  const { data: session, status } = useSession();
  const [isClientSideMobile, setIsClientSideMobile] = useState(false);

  useEffect(() => {
    setIsClientSideMobile(isMobile);
  }, []);

  if (isClientSideMobile) {
    return <DesktopPage />;
  }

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
    path: string,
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
          <div css={logo}>
            <img src="/logo.png" alt="logo" />
          </div>

          <ul css={groups}>
            {adminPages.map((page) => (
              <li key={page.id} css={group}>
                <span css={groupTitle}>{page.title}</span>
                {page.children && (
                  <ul css={items}>
                    {page.children.map((child) => (
                      <li
                        key={child.id}
                        css={css`
                          ${router.pathname === child.url ? activeItem : ''};
                        `}
                      >
                        {child.url ? (
                          <Link href={child.url} css={link}>
                            <span>{child.title}</span>
                          </Link>
                        ) : (
                          <></>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>

          <button css={logout} onClick={handleLogout}>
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
