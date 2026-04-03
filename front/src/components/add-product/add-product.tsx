import { FC, useEffect, useRef, useState } from 'react';
import { AddProductUI } from '@ui';
import { AddProductProps } from './type'

export const AddProduct: FC<AddProductProps> = ({form, register, errors, setValue, trigger}) => {

    const brands = ['Apple', 'Samsung', 'Xiaomi'];
    const colors = ['Красный', 'Синий', 'Зеленый', 'Черный', 'Белый', 'Желтый', 'Красный1', 'Синий1', 'Зеленый1', 'Черный1', 'Белый1', 'Желтый1', 'Синий3'];
    const categories = ['Телефоны', 'Ноутбуки', 'Аксессуары', 'Телевизоры'];
    const models = ['Model A', 'Model B', 'Model C'];
    const quantities = [1, 2, 3, 4];

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files?.[0];
        register('files', { required: 'Поле не заполненно' }).onChange({
            target: {
                name: 'files',
                value: files
            }
        });
    };

    return (
        <AddProductUI
            form={form}
            register={register}
            errors={errors}
            brands={brands}
            colors={colors}
            categories={categories}
            models={models}
            quantities={quantities} 
            fileInputRef={fileInputRef}
            handleFileSelect={handleFileSelect}
        />
    );
}
