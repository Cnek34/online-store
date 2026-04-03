import styles from './app.module.css';
import { Route, Routes  } from 'react-router-dom';

import { Layout } from '@components';
import { ProductsPage, NewsPage, HomePage, BrandsPage, UsersPage, ProductTreePage, AddProductPage } from '@pages';
import { useEffect } from 'react';
import { useDispatch } from '../../services/store';
import { getAllProducts } from '../../services/slice/product-slice'

function App() {

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getAllProducts());
  }, [])
  
  return (
    <div className={styles.app}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="news" element={<NewsPage />} />
          <Route path="products-page" element={<ProductsPage />} />
          <Route path="brands-page" element={<BrandsPage />} />
          <Route path="users-page" element={<UsersPage />} />
          <Route path="product-tree-page" element={<ProductTreePage />} />
          <Route path="add-product-page" element={<AddProductPage />} />
        </Route>
      </Routes>
    </div>
  )
}

export default App
