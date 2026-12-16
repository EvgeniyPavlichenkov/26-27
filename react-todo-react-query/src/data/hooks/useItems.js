import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query'
import {LocalStorageService} from '../../services/LocalStorage'
import { Item } from '../entity/Item'

const runPromise = (func) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const result = func();
      resolve(result);
    }, 1000);
  })
}

export const useItems = () => {
  return useQuery({
    queryKey: ['items'],
    queryFn: () => {
      return runPromise(() => LocalStorageService.getItems());
    }
  })
}

export const useSaveItem = () => {
  const {data: items} = useItems();
  const client = useQueryClient();

  return useMutation({
    mutationFn: (itemTitle) => {
      return runPromise(() => {
        const newItem = new Item(itemTitle, false);
        const updatedSavedItems = items.concat([newItem]);
        LocalStorageService.saveItems(updatedSavedItems);
      })
    },
    onSuccess: () => {
      client.invalidateQueries(['items']);
    }
  });
}

export const useMarkAsDone = () => {
  const {data: items} = useItems();
  const client = useQueryClient();

  return useMutation({
    mutationFn: (itemId) => {
      return runPromise(() => {
        const updatedItems = items.map(item => {
          if (item.id !== itemId) {
            return item;
          }
          return new Item(item.title, !item.isDone, item.id);
        });
        LocalStorageService.saveItems(updatedItems);
        return updatedItems;
      })
    },
    onSuccess: (updatedItems) => {
      client.setQueryData(['items'], updatedItems);
      client.invalidateQueries(['items']);
    }
  });
}


export const useDeleteItem = () => {
  const {data: items} = useItems();
  const client = useQueryClient();

  return useMutation({
    mutationFn: (itemId) => {
      return runPromise(() => {
        const updatedItems = items.filter((item) => {
          return item.id !== itemId;
        });
        LocalStorageService.saveItems(updatedItems);
      })
    },
    onSuccess: () => {
      client.invalidateQueries(['items']);
    }
  });
}