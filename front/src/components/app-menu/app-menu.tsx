import { FC } from 'react';
import { AppMenuUI } from '@ui';

interface AppMenuProps {
    isOpen: boolean;
}

export const AppMenu: FC<AppMenuProps> = ({ isOpen }) => {

    return (
        <AppMenuUI isOpen={isOpen} />
    );
}
