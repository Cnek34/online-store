type NewsEntry = {
    id: number;
    title: string;
    views: number;
    comments: number;
    favorites: boolean;
};

export type NewsEntriesUIProps = {
    mockEntries: NewsEntry[]
};