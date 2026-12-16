import { Item } from "../../data/entity/Item";

export const itemsReducer = (items, action) => { 
  switch (action.type) {
    case 'add':
      const newItem = new Item(action.payload.title, false);
      return items.concat([newItem]);
    case 'done':
      return items.map(item => {
        if (item.id !== action.payload.id) {
          return item;
        }
        return new Item(item.title, !item.isDone, item.id);
      });
    case 'delete': 
      return items.filter((item) => {
        return item.id !== action.payload.id;
      });
    default:
      break;
  }
}