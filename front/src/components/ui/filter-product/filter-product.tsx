import { FC } from 'react';
import styles from './filter-product.module.css';

import Magnifier from '@icons/Magnifier.svg';
import { CustomSelect } from '@components';


export const FilterProductUI: FC = () => {

  return (
    <div className={`${styles.container}`}>
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label className={styles.label}>Поиск:</label>
          <input
            className={styles.input}
            type="text"
            placeholder="Поиск..."
          />
        </div>

        <CustomSelect label={'Бренд'} />
        <CustomSelect label={'Цвет'} />
        <CustomSelect label={'Категория'} />
        <CustomSelect label={'Модель'} />

        <div className={styles.priceGroup}>
          <label className={styles.label}>Цена, ₽</label>
          <div className={styles.priceInputs}>
            <input
              className={`${styles.priceInput} ${styles.input}`}
              type="text"
              placeholder="От:"
            />
            <span className={styles.dash}>—</span>
            <input
              className={`${styles.priceInput} ${styles.input}`}
              type="text"
              placeholder="До:"
            />
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        <button 
            className={styles.searchBtn} 
            onClick={() => {
              console.log('Поиск');
            }}>
            <div className={styles.iconWrapperBtn}>
                <img src={Magnifier} alt="Список товаров" className={styles.iconBtn} />
            </div>
            <span className={styles.labelBtn}>Поиск</span>
        </button>
      </div>
    </div>
    );
};
