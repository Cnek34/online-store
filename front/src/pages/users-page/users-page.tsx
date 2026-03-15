import styles from './users-page.module.css';
import { FC } from 'react';

import { AppMenu, AppMenuOpen, HeaderPage} from '@components';
import UsersIcon from '@icons/Users.svg?react';

export const UsersPage: FC = () => {
  return (
    <div className={styles.main}>
      <HeaderPage
          pageTitle="Пользователи"
          pageTitleButton=""
          icon={UsersIcon}
        />
    </div>
  );
};
