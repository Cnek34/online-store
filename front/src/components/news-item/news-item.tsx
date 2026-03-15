import { FC } from 'react';
import { NewsItemUI } from '@ui';

import { NewsItemProps } from './type';

export const NewsItem: FC<NewsItemProps> = ({id, title, views, comments}) => {

    return (
        <NewsItemUI
            id={id}
            title={title}
            views={views}
            comments={comments}
        />
    );
}
