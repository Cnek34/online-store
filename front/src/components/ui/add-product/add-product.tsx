import { FC } from 'react';
import styles from './add-product.module.css';

import { AddProductUIProps } from './type'
import { CustomSelect } from '@components';
import FileEarmarkImage from '@icons/FileEarmarkImage.svg';
import { useSelector } from '../../../services/store'
import { getLoading } from '../../../services/slice/product-analyze-AI-slice'
import { Preloader } from '@ui';


export const AddProductUI: FC<AddProductUIProps> = ({
  form,
  register,
  brands,
  colors,
  categories,
  models,
  quantities,
  fileInputRef,
  handleFileSelect,
  handleButtonAi,
  errors
}) => {
  const {
    ref: fileRef,
    onChange: fileOnChange,
    ...fileRegister
  } = register('files', {
    required: 'Файл обязателен'
  });
  const isAnalysisLoading = useSelector(getLoading);

  return (
    <div className={`${styles.container}`}>
      {form.files && (
        <div className={styles.autoCompletion}>
          <span>Заполнить парметры с помощью AI?</span>
          {isAnalysisLoading ? (
            <Preloader className={styles.preloader} size='sm' />
          ) : (
            <button 
              className={styles.btnAi} 
              type="button"
              onClick={handleButtonAi}
            >
              Заполнить
            </button>
          )}
        </div>
      )}
      <div className={styles.filters}>
        <div className={styles.filterGroup}>
          <label className={styles.label}>Наименование:</label>
          <input
            className={`${styles.input} ${form.name ? styles.inputActive : ''} ${errors.name ? styles.inputRequired : ''}`}
            type="text"
            placeholder="Наименование"
            {...register('name', { required: 'Поле не заполненно' })}
          />
        </div>

        <CustomSelect 
          label="Бренд" 
          options={brands} 
          value={form.brand}
          register={register('brand', { required: 'Поле не заполненно' })}
          error={errors.brand}
        />

        <CustomSelect 
          label="Цвет" 
          options={colors} 
          value={form.color}
          register={register('color', { required: 'Поле не заполненно' })}
          error={errors.color}
        />

        <CustomSelect 
          label="Категория" 
          options={categories} 
          value={form.category}
          register={register('category', { required: 'Поле не заполненно' })}
          error={errors.category}
        />

        <CustomSelect 
          label="Модель" 
          options={models}
          value={form.model}
          register={register('model', { required: 'Поле не заполненно' })}
          error={errors.model}
        />

        <div className={styles.filterGroup}>
          <label className={styles.label}>Цена:</label>
          <input
            className={`${styles.input} ${form.price !== 0 ? styles.inputActive : ''} ${errors.price ? styles.inputRequired : ''}`}
            type="number"
            placeholder="Цена, ₽"
            {...register('price', { required: 'Поле не заполненно' })}
          />
        </div>

        <CustomSelect 
          label={'Количество'} 
          options={quantities}
          value={form.quantity}
          register={register('quantity', { required: 'Поле не заполненно' })}
          error={errors.quantity}
        />

        <div className={styles.mediaGroup}>

          <input
            type="file"
            accept="image/*"
            style={{ display: 'none' }}
            {...fileRegister}
            ref={(e) => {
              fileRef(e); // регистрируем в RHF
              fileInputRef.current = e; // сохраняем ref для кнопки
            }}
            onChange={(e) => {
              fileOnChange(e);
              handleFileSelect(e); // обновляем UI (имя файла)
            }}
          />
          <button 
            type="button"
            className={`${styles.addProductBtn} ${errors.files ? styles.inputRequired : ''}`} 
            onClick={() => fileInputRef.current?.click()}
          >
            <div className={styles.iconWrapperBtn}>
                <img src={FileEarmarkImage} alt="Иконка добавления" className={styles.iconBtn} />
            </div>
            <span className={styles.labelBtn}>Выбрать медиафайлы</span>
          </button>
          {form.files ? (
            <span className={styles.labelBtn}>
              Выбран файл: {form.files.name}
            </span>
          ) : (
            <span className={styles.labelBtn}>Медиафайл не добавлен</span>
          )}
        </div>

      </div>
    </div>
    );
};
