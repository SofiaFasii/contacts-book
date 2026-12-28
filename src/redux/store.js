import { combineReducers, configureStore } from "@reduxjs/toolkit";
import { contactsReducer } from "./contactsSlice";
import { filterReducer } from "./filterSlice";
import { persistReducer, persistStore } from "redux-persist";
import storage from "redux-persist/lib/storage"

const persistConfig = {key: "root", storage, witelist: ["contacts"] }
const rootRedcer = combineReducers({
    contacts: contactsReducer,
    filters: filterReducer,
})
const persistedReducer = persistReducer(persistConfig, rootRedcer)
export const store = configureStore({
    reducer: persistedReducer,
    middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ["persist/PERSIST"],
      },
    }),
})
export const persister = persistStore(store)