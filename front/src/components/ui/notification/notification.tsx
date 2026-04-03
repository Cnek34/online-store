import { FC } from 'react';
import styles from './notification.module.css';

export const NotificationUI: FC = () => {
  return (
    <div className={`${styles.container}`}>
        <span className={`${styles.label}`}>Заполните все поля</span>
    </div>
  );
};
