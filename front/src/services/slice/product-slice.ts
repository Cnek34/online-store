import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { TProduct } from '@utils-types';
import { addProductApi, getProductsApi, deleteProductsApi } from '../../utils/product-api'

type TProductSlice = {
    products: TProduct[];
    loading: boolean;
    error: string | null | undefined;
} 

const initialState: TProductSlice = {
    products: [],
    loading: false,
    error: null,
}

export const getAllProducts = createAsyncThunk(
    'products/getAllProducts',
    async () => getProductsApi()
);

export const addProduct = createAsyncThunk(
    'products/addProduct',
    async (newProduct: FormData) => addProductApi(newProduct)
);

export const deleteProducts = createAsyncThunk(
    'products/deleteProducts',
    async (productIds: number[]) => {
        await deleteProductsApi(productIds);
        return productIds;
    }
);

const productsSlice = createSlice({
    name: 'productsSlice',
    initialState,
    reducers: {},
    selectors: {
        getLoading: (state) => state.loading,
        getProducts: (state) => state.products
    },
    extraReducers: (builder) => {
        builder
            .addCase(getAllProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getAllProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(getAllProducts.fulfilled, (state, action) => {
                state.products = action.payload;
                state.loading = false;
                state.error = null;
            })
            .addCase(addProduct.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(addProduct.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(addProduct.fulfilled, (state, action) => {
                state.products.push(action.payload);
                state.loading = false;
                state.error = null;
            })
            .addCase(deleteProducts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteProducts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(deleteProducts.fulfilled, (state, action) => {
                state.products = state.products.filter(product => !action.payload.includes(product.id));
                state.loading = false;
            });
    }
});

export const { getLoading, getProducts } = productsSlice.selectors;
export const productsReducer = productsSlice.reducer;