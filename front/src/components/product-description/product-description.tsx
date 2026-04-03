import { FC, useEffect, useState } from 'react';
import { ProductDescriptionUI } from '@ui';
import { ProductDescriptionProps } from './type'

export const ProductDescription: FC<ProductDescriptionProps> = ({description, register, error}) => {
    return (
        <ProductDescriptionUI
          description={description}
          register={register}
          error={error}
        />
    );
}
