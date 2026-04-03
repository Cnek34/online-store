import styles from './product-tree-page.module.css';
import { FC } from 'react';

import { AppMenu, HeaderPage} from '@components';
import BarChartStepsIcon from '@icons/BarChartSteps.svg?react';

export const ProductTreePage: FC = () => {
  return (
    <div className={styles.main}>
      <HeaderPage
          pageTitle="Дерево товаров"
          pageTitleButton="Добавить категорию"
          icon={BarChartStepsIcon}
          onClick={() => {
            console.log('Добавить категорию');
          }}
        />
    </div>
  );
};
