import styles from './news-page.module.css';
import { FC } from 'react';

import { AppMenu, HeaderPage, NewsEntries } from '@components';
import NewsPaperIcon from '@icons/NewsPaper.svg?react';

export const NewsPage: FC = () => {
  return (
    <div className={styles.main}>
      <HeaderPage
        pageTitle="Новости"
        pageTitleButton="Добавить новую запись"
        icon={NewsPaperIcon}
        onClick={() => {
          console.log('Добавить новую запись');
        }}
      />

      <div className={styles.content}>
        <NewsEntries />
      </div>
    </div>
  );
};
