import { useState } from "react";
import { LocalStorageService } from "../../services/LocalStorage";
import { Item } from "../entity/Item";
import { useEffect } from "react";

export const useSaveItem = () => {

  const [isLoading, setIsLoading] = useState(false);

  const saveItem = (itemTitle) => {
    return new Promise((resolve, reject) => {
      setIsLoading(true);

      setTimeout(() => {
        const newItem = new Item(itemTitle, false);
        const savedItems = LocalStorageService.getItems();
        const updatedSavedItems = savedItems.concat([newItem]);
        LocalStorageService.saveItems(updatedSavedItems);
        setIsLoading(false);
        resolve();
      }, 2000);
    });
  }

  return {
    isLoading,
    saveItem
  };
}

export const useMarkAsDoneItem = () => {
  const [isLoading, setIsLoading] = useState(false);

  const markAsDone = (itemId) => {
    return new Promise((resolve, reject) => {
      setIsLoading(true);

      setTimeout(() => {
        const savedItems = LocalStorageService.getItems();
        const updatedItems = savedItems.map(item => {
          if (item.id !== itemId) {
            return item;
          }
          return new Item(item.title, !item.isDone, item.id);
        });
        LocalStorageService.saveItems(updatedItems);
        setIsLoading(false);
        resolve();
      }, 1000);
    });
  }

  return {
    isLoading,
    markAsDone
  };
}

export const useDeleteItem = () => {
  const [isLoading, setIsLoading] = useState(false);

  const deleteItem = (itemId) => {
    return new Promise((resolve, reject) => {
      setIsLoading(true);

      setTimeout(() => {
        const savedItems = LocalStorageService.getItems();
        const updatedItems = savedItems.filter((item) => {
          return item.id !== itemId;
        });
        LocalStorageService.saveItems(updatedItems);
        setIsLoading(false);
        resolve();
      }, 1000);
    })
  }

  return {
    isLoading,
    deleteItem
  }
}


export const useItems = () => {
  const [items, setItems] = useState([]);

  const loadItemsFromLS = () => {
    setItems(LocalStorageService.getItems());
  }

  useEffect(() => {
    loadItemsFromLS()
  }, []);

  const updateItems = () => {
    loadItemsFromLS();
  }

  return {
    items,
    updateItems
  }
}