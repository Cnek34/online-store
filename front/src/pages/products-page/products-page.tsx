import styles from './products-page.module.css';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';

import { HeaderPage, FilterProduct, Goods } from '@components';
import ListIcon from '@icons/List.svg?react';

export const ProductsPage: FC = () => {

  const navigate = useNavigate();

  const handleAddProduct = () => {
    navigate('/add-product-page');
  };

  return (
    <div className={`${styles.main}`}>
      <HeaderPage 
        pageTitle="Список товаров" 
        pageTitleButton="Добавить товар" 
        icon={ListIcon} 
        onClick={handleAddProduct}
      />

      <div className={styles.content}>
        <FilterProduct />
        <Goods />
      </div>
    </div>
);
};
