import { Item } from "../../data/entity/Item";
import { useItems, useMarkAsDoneItem, useSaveItem } from "../../data/hooks/useItems";
import { LocalStorageService } from "../../services/LocalStorage";
import {NewItemInput} from "../NewItemInput";
import {ListItem} from "./components/ListItem";
import {Container} from "./styles"

export const List = () => {

  const {isLoading: isSaving, saveItem} = useSaveItem();
  const {markAsDone} = useMarkAsDoneItem();
  const {items, updateItems} = useItems();

  const saveItemWithRerender = (itemTitle) => {
    saveItem(itemTitle).then(updateItems);
  }

  const renderItem = (item, index) => {
    return (
      <ListItem
        key={item.id}
        title={item.title}
        onCheckboxClick={() => {
          markAsDone(item.id).then(updateItems)
        }}
        isDone={item.isDone}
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