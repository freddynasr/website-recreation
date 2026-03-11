import { combineReducers, legacy_createStore as createStore } from "redux";
import { authReducer } from "@/lib/redux/auth";

const rootReducer = combineReducers({
  auth: authReducer,
});

export const store = createStore(rootReducer);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
