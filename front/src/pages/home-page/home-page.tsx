import styles from './home-page.module.css';
import { FC } from 'react';

import { AppMenu, AppMenuOpen, HeaderPage} from '@components';
import HomeIcon from '@icons/Home.svg?react';

export const HomePage: FC = () => {
  return (
    <div className={styles.main}>
      <HeaderPage
          pageTitle="Главная"
          pageTitleButton="Добавить"
          icon={HomeIcon}
        />
    </div>
  );
};
