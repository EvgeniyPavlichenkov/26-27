import {NewItemInput} from "../NewItemInput";
import {ListItem} from "./components/ListItem";
import {Container} from "./styles"
import {useItems, useSaveItem} from '../../data/hooks/useItems'
import { useEffect } from "react";

export const List = ({}) => {
  const {data: items} = useItems();
  const {mutate: saveItem, isPending: isSaving} = useSaveItem();

  useEffect(() => {
    console.log('Items обновлен')
  }, [items]);

  if (!items) {
    return;
  }

  const saveItemWithRerender = (itemTitle) => {
    saveItem(itemTitle)
  }

  const renderItem = (item, index) => {
    return (
      <ListItem
        key={item.id}
        item={item}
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