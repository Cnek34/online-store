import styles from './preloader.module.css';
import { FC } from 'react';
import { PreloaderProps } from './type';

export const Preloader: FC<PreloaderProps> = ({className, size='lg'}) => (
  <div className={`${styles.preloader} ${className}`}>
    <div className={`${styles.preloader_circle} ${styles[size]}`} />
  </div>
);