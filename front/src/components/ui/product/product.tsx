import { FC } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './product.module.css';
import { TProductUIProps } from './type';


export const ProductUI: FC<TProductUIProps> = ({isSelected, handleSelect, product, isDeleting}) => {
  const { name, price, img } = product;

  return (
    <li className={`${styles.productCard} ${isDeleting ? styles.deleting : ''}`}>
      <div className={styles.productTop}>
        <input
          className={styles.productCheckbox}
          type="checkbox"
          checked={isSelected}
          onChange={handleSelect}
        />

        <img
          className={styles.productImagePlaceholder}
          src={`${import.meta.env.VITE_API_URL}/${img}`}
          alt="product"
        />
      </div>

      <div className={styles.productFooter}>
        <span className={styles.productName}>{name}</span>

        <button className={styles.priceButton}>
          <span className={styles.priceText}>₽ {price}</span>
        </button>
      </div>
    </li>
  );
};