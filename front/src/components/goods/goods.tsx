// goods.tsx
import { FC, useState } from 'react';
import { GoodsUI } from '@ui';
import { useDispatch, useSelector } from '../../services/store';
import { getProducts, deleteProducts } from '../../services/slice/product-slice'

export const Goods: FC = () => {
    const dispatch = useDispatch();
    const [selectedIds, setSelectedIds] = useState<number[]>([]);
    const [deletingIds, setDeletingIds] = useState<number[]>([]);

    const products = useSelector(getProducts);

    const handleSelectProduct = (productId: number, checked: boolean) => {
        if (checked) {
            setSelectedIds([...selectedIds, productId]);
        } else {
            setSelectedIds(selectedIds.filter(id => id !== productId));
        }
    };

    const handleSelectAll = (checked: boolean) => {
        if (checked) {
            setSelectedIds(products.map(product => product.id));
        } else {
            setSelectedIds([]);
        }
    };

    const handleDeleteSelected = async () => {
        setDeletingIds(selectedIds);

        setTimeout(async () => {
            await dispatch(deleteProducts(selectedIds));
            setSelectedIds([]);
            setDeletingIds([]);
        }, 300);
    };

    return (
        <GoodsUI 
            onSelectProduct={handleSelectProduct}
            onSelectProductAll={handleSelectAll}
            handleDeleteSelected={handleDeleteSelected}
            selectedIds={selectedIds}
            products={products}
            deletingIds={deletingIds}
        />
    );
}