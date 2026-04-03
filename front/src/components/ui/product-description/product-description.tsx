import { FC } from 'react';
import styles from './product-description.module.css';
import { ProductDescriptionUIProps } from './type';

export const ProductDescriptionUI: FC<ProductDescriptionUIProps> = ({
  description,
  register,
  error
}) => {
  return (
    <section className={styles.container}>
      <h2 className={styles.title}>Описание товара</h2>
      <textarea
        className={`${styles.descriptionField} ${error ? styles.inputRequired : ''}`}
        value={description}
        {...register('description', { required: 'Поле не заполненно' })}
      />
    </section>
  );
};