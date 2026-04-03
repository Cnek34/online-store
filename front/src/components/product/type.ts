import { TProduct } from '@utils-types';

export type TProductProps = {
    product: TProduct;
    isSelected: boolean;
    onSelect: (checked: boolean) => void;
    isDeleting: boolean;
}