import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
    TypedUseSelectorHook,
    useDispatch as dispatchHook,
    useSelector as selectorHook
  } from 'react-redux';
  
import { productsReducer } from './slice/product-slice';
import { productAnalyzeAiReducer } from'./slice/product-analyze-Ai-slice';

const rootReducer = combineReducers({
    productsSlice: productsReducer,
    productAnalyzeAiSlice :productAnalyzeAiReducer
})

const store = configureStore({
    reducer: rootReducer
})

export type RootState = ReturnType<typeof rootReducer>;

export type AppDispatch = typeof store.dispatch;

export const useDispatch: () => AppDispatch = () => dispatchHook();
export const useSelector: TypedUseSelectorHook<RootState> = selectorHook;

export default store;
