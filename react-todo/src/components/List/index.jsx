import { useDeleteItem, useItems, useMarkAsDoneItem, useSaveItem } from "../../data/hooks/useItems";
import {NewItemInput} from "../NewItemInput";
import {ListItem} from "./components/ListItem";
import {Container} from "./styles"

export const List = ({}) => {
  const {isLoading: isSaving, saveItem} = useSaveItem();
  const {items, updateItems} = useItems();

  const saveItemWithRerender = (itemTitle) => {
    saveItem(itemTitle).then(updateItems);
  }

  const renderItem = (item, index) => {
    return (
      <ListItem
        key={item.id}
        item={item}
        updateItems={updateItems}
      />)
  }

  return (
    <Container>
      {items.map(renderItem)}
      <NewItemInput saveNewItem={saveItemWithRerender} />
      {isSaving ? <div>Сохранение...</div> : null}
    </Container>  
  );
}