import styles from './brands-page.module.css';
import { FC } from 'react';

import { AppMenu, AppMenuOpen, HeaderPage} from '@components';
import BrendsIcon from '@icons/Brends.svg?react';

export const BrandsPage: FC = () => {
  return (
    <div className={styles.main}>
      <HeaderPage
          pageTitle="Бренды"
          pageTitleButton="Добавить бренд"
          icon={BrendsIcon}
        />
    </div>
  );
};
