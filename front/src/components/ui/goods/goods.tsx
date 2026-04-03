import { FC, useState } from 'react';
import styles from './goods.module.css';

import StringViewIcon from '@icons/StringViewIcon.svg';
import TabularViewIcon from '@icons/TabularViewIcon.svg';
import TrashFillIcon from '@icons/TrashFill.svg';
import { Product } from '@components';
import { GoodsUIProps } from './type';
import { Preloader } from '@ui';
import { useSelector } from '../../../services/store'
import { getLoading } from '../../../services/slice/product-slice'

export const GoodsUI: FC<GoodsUIProps> = ({onSelectProduct, onSelectProductAll, handleDeleteSelected, selectedIds, products, deletingIds}) => {
  const selectedCount = selectedIds.length;
  const isProductsLoading = useSelector(getLoading);
  const isAllSelected = products.length > 0 && selectedCount === products.length;

  const handleSelectAll = (e: React.ChangeEvent<HTMLInputElement>) => {
    onSelectProductAll?.(e.target.checked);
  };

  return (
    <section className={styles.panel}>
      <div className={styles.topBar}>
        <label className={styles.selectAll}>
          <input
            className={styles.selectAllCheckbox}
            type="checkbox"
            checked={isAllSelected}
            onChange={handleSelectAll}
          />
          <span className={styles.selectAllText}>Выбрать всё</span>
        </label>

        <div className={styles.topRight}>
          {selectedCount > 0 && (
            <button 
              className={`${styles.pageButton} ${styles.buttonDelete}`}
              onClick={handleDeleteSelected}
            >
              <img src={TrashFillIcon} alt="Иконка удалить" className={styles.iconBtnDelete} />
            </button>
          )}

          <span className={styles.selectedCount}>Выбрано: {selectedCount}</span>

          <div className={styles.pagination}>
            <button className={`${styles.pageButton} ${styles.pageButtonLeft}`}>
              <img src={StringViewIcon} alt="Иконка строковый вид" className={styles.iconBtn} />
            </button>
            <button className={`${styles.pageButton} ${styles.pageButtonRight}`}>
              <img src={TabularViewIcon} alt="Иконка табличный вид" className={styles.iconBtn} />
            </button>
          </div>
        </div>
      </div>
        
      {isProductsLoading ? (
        <Preloader />
      ) : (
        <ul className={styles.productsGrid}>
          {products.map((product) => (
            <Product 
              key={product.id}
              product={product} 
              isSelected={selectedIds.includes(product.id)}
              onSelect={(checked) => onSelectProduct?.(product.id, checked)}
              isDeleting={deletingIds.includes(product.id)}
            />
          ))}
        </ul>
      )}
    </section>
  );
};

