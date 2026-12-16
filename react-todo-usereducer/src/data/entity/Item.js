  export class Item {
    title = '';
    id = '';
    isDone = false;
    
    constructor(title, isDone, id = undefined){
      if (!id) {
        this.id = 'item_' + new Date().getTime();
      } else {
        this.id = id;
      }
      
      this.title = title;
      this.isDone = isDone;
    }
  }