import { TProduct } from '@utils-types';

export type TProductUIProps = {
    product: TProduct;
    isSelected: boolean;
    handleSelect: (e: React.ChangeEvent<HTMLInputElement>) => void;
    isDeleting: boolean;
}