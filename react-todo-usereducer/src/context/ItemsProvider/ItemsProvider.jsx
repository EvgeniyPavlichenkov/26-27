import { useReducer, useEffect } from "react"
import { ItemsDispatchContext, ItemsValueContext } from "./ItemsContext"
import { itemsReducer } from "./itemsReducer";
import { LocalStorageService } from "../../services/LocalStorage";

export const ItemsProvider = ({children}) => {
  const [items, dispatch] = useReducer(itemsReducer, LocalStorageService.getItems());

  useEffect(() => {
    LocalStorageService.saveItems(items);
  }, [items])

  return (
    <ItemsValueContext value={items}>
      <ItemsDispatchContext value={dispatch}>
        {children}
      </ItemsDispatchContext>
    </ItemsValueContext>
  )
}