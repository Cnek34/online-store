import { FC } from 'react';
import styles from './header-page.module.css';

import { HeaderPageUIProps } from './type';
import PlusLg from '@icons/PlusLg.svg';

export const HeaderPageUI: FC<HeaderPageUIProps> = ({pageTitle, pageTitleButton, icon: Icon}) => {
  return (
    <div className={`${styles.container}`}>
        <div className={`${styles.title}`}>
            <div className={styles.iconWrapper}>
                <Icon className={styles.icon} aria-label={pageTitle} />
            </div>
            <span className={styles.label}>{pageTitle}</span>
        </div>
        <button 
            className={styles.addProductBtn} 
            onClick={() => {
              console.log('ngjenr');
            }}>
            <div className={styles.iconWrapperBtn}>
                <img src={PlusLg} alt="Иконка добавления" className={styles.iconBtn} />
            </div>
            <span className={styles.labelBtn}>{pageTitleButton}</span>
        </button>
    </div>
    );
};
