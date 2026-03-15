import { FC } from 'react';
import styles from './filter-product.module.css';

import Magnifier from '@icons/Magnifier.svg';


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

        <div className={styles.filterGroup}>
          <label className={styles.label}>Бренд:</label>
          <button type="button" className={styles.select}>
            <span className={styles.selectValue}>Бренд</span>
            <span className={styles.selectCaret} />
          </button>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Цвет:</label>
          <button type="button" className={styles.select}>
            <span className={styles.selectValue}>Цвет</span>
            <span className={styles.selectCaret} />
          </button>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Поиск в категории:</label>
          <button type="button" className={styles.select}>
            <span className={styles.selectValue}>Все категории</span>
            <span className={styles.selectCaret} />
          </button>
        </div>

        <div className={styles.filterGroup}>
          <label className={styles.label}>Модель:</label>
          <button type="button" className={styles.select}>
            <span className={styles.selectValue}>Модель</span>
            <span className={styles.selectCaret} />
          </button>
        </div>

        <div className={styles.priceGroup}>
          <label className={styles.label}>Цена, ₽</label>
          <div className={styles.priceInputs}>
            <input
              className={`${styles.priceInput} ${styles.input}`}
              type="text"
              placeholder="Поиск..."
            />
            <span className={styles.dash}>—</span>
            <input
              className={`${styles.priceInput} ${styles.input}`}
              type="text"
              placeholder="Поиск..."
            />
            {/* <div className={styles.priceInput}>
              <span className={styles.pricePlaceholder}>От:</span>
            </div>
            <span className={styles.dash}>—</span>
            <div className={styles.priceInput}>
              <span className={styles.pricePlaceholder}>До:</span>
            </div> */}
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
