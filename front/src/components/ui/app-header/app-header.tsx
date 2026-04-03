import { FC } from 'react';
import styles from './app-header.module.css';
import { TAppHeaderUIProps } from './type';
import JustifyIcon from '@icons/Justify.svg';

export const AppHeaderUI: FC<TAppHeaderUIProps> = ({ userName, onMenuToggle }) => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.left}>
          <button
            type="button"
            className={styles.burger}
            aria-label="Открыть меню"
            onClick={() => onMenuToggle()}
          >
            <div className={styles.iconWrapperBtn}>
                <img src={JustifyIcon} alt="Меню" className={styles.iconBtn} />
            </div>
          </button>

          <div className={styles.titleWrapper}>
            <p className={styles.title}>Admin Panel</p>
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.profile}>
            <div className={styles.avatar} />
            <div className={styles.profileText}>
              <span className={styles.profileLabel}>Аккаунт</span>
              <span className={styles.profileName}>
                {userName || 'Личный кабинет'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

