import { FC } from 'react';
import { HeaderPageUI } from '@ui';
import { HeaderPageProps } from './type';


export const HeaderPage: FC<HeaderPageProps> = ({pageTitle, pageTitleButton, icon, iconLabel, onClick}) => {

    return (
        <HeaderPageUI pageTitle={pageTitle} 
        pageTitleButton={pageTitleButton} 
        icon={icon} 
        iconLabel={iconLabel}  
        onClick={onClick}
        />
    );
}
