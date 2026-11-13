import { FC, useEffect, useRef, useState } from 'react';
import { AddProductUI } from '@ui';
import { AddProductProps } from './type'
import { useDispatch, useSelector } from '../../services/store';
import { productAnalyze, getAnalyze, getLoading, resetAnalysis   } from '../../services/slice/product-analyze-AI-slice';

const brands = ['Apple', 'Samsung', 'Xiaomi'];
const colors = ['Красный', 'Синий', 'Зеленый', 'Черный', 'Белый', 'Желтый', 'Красный1', 'Синий1', 'Зеленый1', 'Черный1', 'Белый1', 'Желтый1', 'Синий3'];
const categories = ['Телефоны', 'Ноутбуки', 'Аксессуары', 'Телевизоры'];
const models = ['Model A', 'Model B', 'Model C'];
const quantities = [1, 2, 3, 4];

export const AddProduct: FC<AddProductProps> = ({form, register, errors, setValue, trigger}) => {

    const dispatch = useDispatch();
    const analysis = useSelector(getAnalyze);

    const fileInputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (!analysis) return;

        if (analysis.name !== null && analysis.name !== undefined) {
            setValue('name', analysis.name, { shouldValidate: true });
        }
        if (analysis.brand !== null && analysis.brand !== undefined) {
            setValue('brand', analysis.brand, { shouldValidate: true });
        }
        if (analysis.color !== null && analysis.color !== undefined) {
            setValue('color', analysis.color, { shouldValidate: true });
        }
        if (analysis.category !== null && analysis.category !== undefined) {
            setValue('category', analysis.category, { shouldValidate: true });
        }
        if (analysis.model !== null && analysis.model !== undefined) {
            setValue('model', analysis.model, { shouldValidate: true });
        }

        if (analysis.price !== null && analysis.price !== undefined) {
            setValue('price', analysis.price, { shouldValidate: true });
        }
        if (analysis.quantity !== null && analysis.quantity !== undefined) {
            setValue('quantity', analysis.quantity, { shouldValidate: true });
        }

        dispatch(resetAnalysis());

    }, [analysis, setValue, dispatch]);

    const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files?.[0];
        register('files', { required: 'Поле не заполненно' }).onChange({
            target: {
                name: 'files',
                value: files
            }
        });
    };

    const handleButtonAi = async () => {
        if (form.files) {
            dispatch(productAnalyze(form.files));
        }
    }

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
            handleButtonAi={handleButtonAi}
        />
    );
}
