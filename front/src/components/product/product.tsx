import { FC, useEffect, useState } from 'react';
import { ProductUI } from '@ui';
import { TProductProps } from './type'

export const Product: FC<TProductProps> = ({isSelected, onSelect, product, isDeleting}) => {

    const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        onSelect?.(e.target.checked);
    };

    // const { image } = product;
    // const [imageUrl, setImageUrl] = useState<string | null>(null);

    // useEffect(() => {
    //     if (image instanceof File) {
    //         const url = URL.createObjectURL(image);
    //         setImageUrl(url);

    //         return () => {
    //             URL.revokeObjectURL(url);
    //         };
    //     } else if (typeof image === 'string' && image) {
    //         setImageUrl(image);
    //     } 
    // }, [image]);

    return (
        <ProductUI 
            product={product} 
            isSelected={isSelected}
            handleSelect={handleSelect}
            isDeleting={isDeleting}
        />
    );
}
