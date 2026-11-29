import type { ReactNode } from 'react';
import Layout from '@theme-original/Layout';
import type LayoutType from '@theme/Layout';
import type { WrapperProps } from '@docusaurus/types';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { PageMetadata } from '@docusaurus/theme-common';

type Props = WrapperProps<typeof LayoutType>;

export default function LayoutWrapper(props: Props): ReactNode {
  const { siteConfig, i18n } = useDocusaurusContext();
  const rootBaseUrl = siteConfig.baseUrl.replace(new RegExp(`${i18n.currentLocale}/$`), '');
  return (
    <>
      {i18n.currentLocale === 'es' && (
        <PageMetadata image={`${siteConfig.url}${rootBaseUrl}img/social-card-es.png`} />
      )}
      <Layout {...props} />
    </>
  );
}
