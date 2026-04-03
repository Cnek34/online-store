import { TProduct } from '@utils-types';

export type GoodsUIProps = {
    onSelectProduct: (productId: number, checked: boolean) => void;
    onSelectProductAll: (checked: boolean) => void;
    handleDeleteSelected: () => void;
    selectedIds: number[];
    products: TProduct[];
    deletingIds: number[];
};