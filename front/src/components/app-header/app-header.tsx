import { FC } from 'react';
import { AppHeaderUI } from '@ui';

import { TAppHeaderProps } from './type';

export const AppHeader: FC<TAppHeaderProps> = ({onMenuToggle}) => {
    const name = 'Имя пользователя';

    return (
        <AppHeaderUI onMenuToggle={onMenuToggle} userName={name} />
    );
}
