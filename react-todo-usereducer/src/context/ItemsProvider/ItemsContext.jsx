import { createContext, useContext } from "react";

export const ItemsValueContext = createContext(null);
export const ItemsDispatchContext = createContext(null);

export const useItems = () => {
  return useContext(ItemsValueContext);
}

export const useDispatchItems = () => {
  return useContext(ItemsDispatchContext);
}