import { FC } from 'react';
import { NavLink } from 'react-router-dom';
import styles from './app-menu.module.css';

import HomeIcon from '@icons/Home.svg';
import NewsPaperIcon from '@icons/NewsPaper.svg';
import GoodsIcon from '@icons/Goods.svg';
import BrendsIcon from '@icons/Brends.svg';
import UsersIcon from '@icons/Users.svg';
import BarChartSteps from '@icons/BarChartSteps.svg';

interface AppMenuUIProps {
  isOpen: boolean;
}

export const AppMenuUI: FC<AppMenuUIProps> = ({ isOpen }) => {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `${styles.menuItem} ${isActive ? styles.active : ''}`;

  const menuItems = [
    { to: '/', icon: HomeIcon, label: 'Главная' },
    { to: '/news', icon: NewsPaperIcon, label: 'Новости' },
    { to: '/products-page', icon: GoodsIcon, label: 'Товары' },
    { to: '/brands-page', icon: BrendsIcon, label: 'Бренды' },
    { to: '/users-page', icon: UsersIcon, label: 'Пользователи' },
    { to: '/product-tree-page', icon: BarChartSteps, label: 'Дерево товаров' },
  ];

  return (
    <nav className={`${styles.menu} ${isOpen ? styles.open : ''}`}>
      <div className={styles.menuContent}>
        {menuItems.map(({ to, icon, label }) => (
          <NavLink key={to} to={to} className={linkClass}>
            <div className={styles.iconWrapper}>
              <img src={icon} alt={label} className={styles.icon} />
            </div>
            {isOpen && <span className={styles.label}>{label}</span>}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};