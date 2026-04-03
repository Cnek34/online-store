import { FC } from 'react';
import styles from './news-entries.module.css';
import { NewsItem } from '@components';
import { NewsEntriesUIProps } from './type';

export const NewsEntriesUI: FC<NewsEntriesUIProps> = ({ mockEntries }) => {
  return (
    <section className={styles.container}>
      <div className={styles.header}>
        <div className={styles.headerCellIndex}>
          №
        </div>
        <h2 className={styles.headerCellAll}>
          Все записи
        </h2>
      </div>

      <ul className={styles.table} role="list">
        {mockEntries.map((item) => (
            <NewsItem
              key={item.id}
              id={item.id}
              title={item.title}
              views={item.views}
              comments={item.comments}
            />
        ))}
      </ul>
    </section>
  );
};
