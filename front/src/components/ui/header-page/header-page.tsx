import { FC } from 'react';
import styles from './header-page.module.css';

import { HeaderPageUIProps } from './type';
import PlusLg from '@icons/PlusLg.svg';

export const HeaderPageUI: FC<HeaderPageUIProps> = ({pageTitle, pageTitleButton, icon: Icon, iconLabel: IconLabel, onClick}) => {
  return (
    <div className={`${styles.container}`}>
        <div className={`${styles.title}`}>
            <div className={styles.iconWrapper}>
                <Icon className={styles.icon} />
            </div>
            <span className={styles.label}>
                {pageTitle}
                {IconLabel && (
                    <IconLabel className={styles.iconLabel} />
                )}
            </span>
        </div>
        {pageTitleButton &&(
            <button 
                className={styles.addProductBtn} 
                onClick={onClick}>
                <div className={styles.iconWrapperBtn}>
                    <img src={PlusLg} alt="Иконка добавления" className={styles.iconBtn} />
                </div>
                <span className={styles.labelBtn}>{pageTitleButton}</span>
            </button>
        )}
    </div>
    );
};
