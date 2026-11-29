import type { ReactNode } from 'react';
import FooterLinkItem from '@theme-original/Footer/LinkItem';
import type FooterLinkItemType from '@theme/Footer/LinkItem';
import type { WrapperProps } from '@docusaurus/types';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';

type Props = WrapperProps<typeof FooterLinkItemType>;

export default function FooterLinkItemWrapper(props: Props): ReactNode {
  const { i18n } = useDocusaurusContext();
  const item =
    i18n.currentLocale === 'es' && props.item.href === 'https://enbinario.com'
      ? { ...props.item, href: 'https://enbinario.com/es/' }
      : props.item;
  return <FooterLinkItem {...props} item={item} />;
}
