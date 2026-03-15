import { FC } from 'react';
import styles from './news-item.module.css';

import { NewsItemUIProps } from './type';

import ChatRightText from '@icons/ChatRightText.svg';
import EyeFill from '@icons/EyeFill.svg';
import Star from '@icons/Star.svg';
import MoreIcon from '@icons/Vector.svg';

export const NewsItemUI: FC<NewsItemUIProps> = ({id, title, views, comments}) => {
  return (
    <>
        <li className={`${styles.row} ${id % 2 === 0 ? styles.rowEven : styles.rowOdd}`}>
            <div className={`${styles.index}  ${id % 2 === 0 ? styles.indexEven : styles.indexOdd}`}>
                {id}
            </div>

            <div className={styles.content}>
                <div className={styles.thumb}>.img</div>

                <div className={styles.title}>
                    {title}
                </div>
            </div>

            <div className={styles.meta}>
                <div className={styles.metaItem}>
                    <img src={ChatRightText} alt="Иконка коментарий" className={styles.metaIcon} />
                    <span className={styles.metaValue}>{comments}</span>
                </div>
                <div className={styles.metaItem}>
                    <img src={EyeFill} alt="Иконка глаз" className={styles.metaIcon} />
                    <span className={styles.metaValue}>{views}</span>
                </div>
                <div className={styles.metaItem}>
                    <img src={Star} alt="Иконка звезда" className={styles.metaIcon} />
                </div>
                <button className={styles.moreBtn}>
                    <img src={MoreIcon} alt="Иконка дополнительная информация" className={styles.metaIcon} />
                </button>
            </div>
        </li>
    </>
  );
};
