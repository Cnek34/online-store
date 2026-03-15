import styles from './products-page.module.css';
import { FC } from 'react';


import { AppMenu, AppMenuOpen, HeaderPage, FilterProduct } from '@components';
import ListIcon from '@icons/List.svg?react';

export const ProductsPage: FC = () => {
  return (
    <div className={`${styles.main}`}>
      <HeaderPage pageTitle="Список товаров" pageTitleButton="Добавить товар" icon={ListIcon} />
      <FilterProduct />
    </div>
);
};
