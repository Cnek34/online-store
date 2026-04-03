import { FC } from 'react';
import { AppMenuUI } from '@ui';
import { TAppMenuProps } from './type'

export const AppMenu: FC<TAppMenuProps> = ({ isOpen, onMenuClose }) => {

    const handleMenuItemClick = () => {
        onMenuClose();
      };

    return (
        <AppMenuUI isOpen={isOpen} handleMenuItemClick={handleMenuItemClick} />
    );
}
