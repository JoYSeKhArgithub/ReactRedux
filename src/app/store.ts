import {configureStore} from '@reduxjs/toolkit';
import { todos } from '../features/todo/todoSlice';
import { combineReducers } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist'
import storage from 'redux-persist/lib/storage';
import { encryptTransform } from 'redux-persist-transform-encrypt';

const rootReducer = combineReducers({
    todos: todos,
})



const persistConfig = {
    key: 'root',
    storage,
    whitelist: ['todos'],
    version: 0,
    transforms: [
    encryptTransform({
      secretKey: 'rjfvrdjfvkjsddgbfckjdsgfjsfjcsdshjgsfueyfcdhcfhd',
      onError: (error) => {
        console.error('Encryption error:', error);
      },
    }),
  ],
}

const persistedReducer = persistReducer<ReturnType<typeof rootReducer>>(persistConfig, rootReducer);

export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware)=>
      getDefaultMiddleware({
        thunk: true,
        serializableCheck: false
      })
})

export const persistor = persistStore(store);



export type AppStore = typeof store;

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch