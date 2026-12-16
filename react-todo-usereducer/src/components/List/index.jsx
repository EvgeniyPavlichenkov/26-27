import { useDispatchItems, useItems } from "../../context/ItemsProvider/ItemsContext";
import {NewItemInput} from "../NewItemInput";
import {ListItem} from "./components/ListItem";
import {Container} from "./styles"

export const List = ({}) => {
  const items = useItems();
  const dispatchItems = useDispatchItems();

  const saveItemWithRerender = (itemTitle) => {
    dispatchItems({
      type: 'add',
      payload: {
        title: itemTitle
      }
    })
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
      {/* {isSaving ? <div>Сохранение...</div> : null} */}
    </Container>  
  );
}