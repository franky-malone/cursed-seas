import React from 'react';
import Link from '@docusaurus/Link';
import {
  filterDocCardListItems,
  useCurrentSidebarCategory,
} from '@docusaurus/plugin-content-docs/client';
import DocCard from '@theme/DocCard';

import styles from './styles.module.css';

export default function ImportantItemCards({previews}) {
  const {items} = useCurrentSidebarCategory();

  return (
    <div className={styles.grid}>
      {filterDocCardListItems(items).map((item) => {
        const preview = previews[item.docId];
        if (!preview) {
          return <DocCard key={item.href ?? item.label} item={item} />;
        }

        return (
          <Link key={item.href} href={item.href} className={`card ${styles.card}`}>
            {preview.image && (
              <img src={preview.image} alt="" loading="lazy" className={styles.thumbnail} />
            )}
            <div>
              <h2 className={styles.title}>{item.label}</h2>
              {preview.summary && <p className={styles.summary}>{preview.summary}</p>}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
