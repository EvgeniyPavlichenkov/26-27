import {Item} from "../data/entity/Item";

const ITEMS_LOCAL_STORAGE_KEY = 'ITEMS_LOCAL_STORAGE_KEY';

export const LocalStorageService = {
  getItems: () => {
    let parsedItems;
    const rawItems = localStorage.getItem(ITEMS_LOCAL_STORAGE_KEY);
    if (!rawItems) {
      parsedItems = [];
    } else {
      parsedItems = JSON.parse(rawItems);
    }

    for (let i = 0; i < parsedItems.length; i++) {
      parsedItems[i].__proto__ = Item.prototype;
    }

    return parsedItems;
  },

  saveItems: (items) => {
    localStorage.setItem(ITEMS_LOCAL_STORAGE_KEY, JSON.stringify(items));
  }
}