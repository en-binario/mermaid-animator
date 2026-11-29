import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import Translate from '@docusaurus/Translate';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import type { Props } from '@theme/AnnouncementBar/Content';
import styles from './styles.module.css';

export default function AnnouncementBarContent(props: Props): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  const version = String(siteConfig.customFields?.extensionVersion ?? '');
  return (
    <div {...props} className={clsx('theme-announcement-bar-content', styles.content, props.className)}>
      <Translate
        id="announcementBar.release"
        description="Release announcement banner at the top of the site"
        values={{
          version,
          link: (
            <Link to="/docs/changelog/">
              <Translate id="announcementBar.whatsNew" description="Link text inside the release announcement banner">
                {"See what's new"}
              </Translate>
            </Link>
          ),
        }}
      >
        {'Mermaid Animator {version} is out. {link}.'}
      </Translate>
    </div>
  );
}
