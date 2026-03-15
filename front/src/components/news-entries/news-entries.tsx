import { FC } from 'react';
import { NewsEntriesUI } from '@ui';

type NewsEntry = {
    id: number;
    title: string;
    views: number;
    comments: number;
    favorites: boolean;
};

const mockEntries: NewsEntry[] = Array.from({ length: 20 }, (_, i) => ({
    id: Number(i + 1),
    title: 'Тема:  Очень интересная тема',
    views: 0,
    comments: 0,
    favorites: false,
}));

export const NewsEntries: FC = () => {

    return (
        <NewsEntriesUI mockEntries={mockEntries} />
    );
}
