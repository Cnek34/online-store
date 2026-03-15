import styles from './news-page.module.css';
import { FC } from 'react';

import { AppMenu, AppMenuOpen, HeaderPage, NewsEntries } from '@components';
import NewsPaperIcon from '@icons/NewsPaper.svg?react';

export const NewsPage: FC = () => {
  return (
    <div className={styles.main}>
      <HeaderPage
        pageTitle="Новости"
        pageTitleButton="Добавить новую запись"
        icon={NewsPaperIcon}
      />

      <div className={styles.content}>
        <NewsEntries />
      </div>
    </div>
  );
};
