import styles from './add-product-page.module.css';
import { FC } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';

import { HeaderPage, AddProduct, ProductDescription, Notification} from '@components';
import { ProductFormData } from '@utils-types'
import { useDispatch } from '../../services/store';
import { addProduct } from '../../services/slice/product-slice';

import ListIcon from '@icons/List.svg?react';
import CircleHelp from '@icons/CircleHelp.svg?react';

export const AddProductPage: FC = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    trigger
  } = useForm<ProductFormData>({
    defaultValues: {
      name: '',
      brand: '',
      color: '',
      category: '',
      model: '',
      price: null,
      quantity: null,
      description: '',
      files: null,
    },
    mode: 'onChange'
  });

  const productForm = watch();
  const description = watch('description');

  const handleAddProduct = async (data: ProductFormData) => {
    const formData = new FormData();

    formData.append('name', data.name);
    formData.append('brand', data.brand);
    formData.append('color', data.color);
    formData.append('category', data.category);
    formData.append('model', data.model);
    formData.append('price', String(data.price));
    formData.append('quantity', String(data.quantity));
    formData.append('description', data.description);
    if (data.files && data.files instanceof File) {
      formData.append('img', data.files);
    }

    dispatch(addProduct(formData));
    navigate('/products-page');
  };

  return (
    <div className={styles.main}>
      {Object.keys(errors).length > 0 && (
        <Notification />
      )}
      <HeaderPage
          pageTitle="Добавление товара"
          icon={ListIcon}
          iconLabel={CircleHelp}
        />
        <form 
          className={styles.content}
          onSubmit={handleSubmit(handleAddProduct)}
        >
            <AddProduct 
              form={productForm}
              register={register}
              errors={errors}
              setValue={setValue}
              trigger={trigger}
            />
            <ProductDescription 
              description={description}
              register={register}
              error={errors.description}
            />

            <div className={styles.footer}>
                <button 
                  className={styles.searchBtn} 
                  type="submit"
                >
                  <span className={styles.labelBtn}>Готово</span>
                </button>
            </div>
        </form>
    </div>
  );
};
