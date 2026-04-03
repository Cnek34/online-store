import styles from './home-page.module.css';
import { FC } from 'react';

import { AppMenu, HeaderPage} from '@components';
import HomeIcon from '@icons/Home.svg?react';

export const HomePage: FC = () => {
  return (
    <div className={styles.main}>
      <HeaderPage
          pageTitle="Главная"
          icon={HomeIcon}
        />
    </div>
  );
};
