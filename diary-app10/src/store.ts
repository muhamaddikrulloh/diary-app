import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";
import auth from "./authSlice";
import diary from "./diarySlice";
export type RootState = {
  auth: ReturnType<typeof auth>;
  diary: ReturnType<typeof diary>;
};
export const store = configureStore({ reducer: { auth, diary } });
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
export const useAppSelector = useSelector.withTypes<RootState>();