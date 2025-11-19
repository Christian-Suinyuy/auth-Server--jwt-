import { configureStore } from "@reduxjs/toolkit";
import {api} from './apiSlice'
import useAuth from "./auth";

export const store = configureStore({
    reducer:{
        [api.reducerPath]: api.reducer,
        auth : useAuth
    },
    middleware:(getDefaultMiddleware) =>
        getDefaultMiddleware().concat(api.middleware)
});

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch