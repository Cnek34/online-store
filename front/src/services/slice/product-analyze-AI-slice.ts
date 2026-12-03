import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { ProductAnalysis } from '@utils-types';
import { productAnalyzeApi } from '../../utils/product-api'

type TProductSlice = {
    analysis: ProductAnalysis | null;
    loading: boolean;
    error: string | null | undefined;
} 

const initialState: TProductSlice = {
    analysis: null,
    loading: false,
    error: null,
}

export const productAnalyze = createAsyncThunk(
    'analysis/product',
    async (fileImg: File) => productAnalyzeApi(fileImg)
);

const productAnalyzeAiSlice = createSlice({
    name: 'productAnalyzeAiSlice',
    initialState,
    reducers: {
        resetAnalysis: (state) => {
            state.analysis = null;
            state.error = null;
        },
    },
    selectors: {
        getLoading: (state) => state.loading,
        getAnalyze: (state) => state.analysis
    },
    extraReducers: (builder) => {
        builder
            .addCase(productAnalyze.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(productAnalyze.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })
            .addCase(productAnalyze.fulfilled, (state, action) => {
                state.analysis = action.payload;
                state.loading = false;
                state.error = null;
            })
    }
});

export const { getLoading, getAnalyze } = productAnalyzeAiSlice.selectors;
export const { resetAnalysis } = productAnalyzeAiSlice.actions;
export const productAnalyzeAiReducer = productAnalyzeAiSlice.reducer;
