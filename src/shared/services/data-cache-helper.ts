import { ItemCache } from './model/item-cache.model';

export abstract class DataCacheHelper {
  updateItemToCache(itemCache: ItemCache): any[] {
    itemCache.item[itemCache.filtetColumn] = itemCache.filterValue;
    const itemIndex = itemCache.itemList?.findIndex(x => x[itemCache.filtetColumn] === itemCache.filterValue);
    if (itemIndex > -1) {
      itemCache.itemList.splice(itemIndex, 1);
    }
    itemCache.itemList.push(itemCache.item);
    return itemCache.itemList;
  }
  removeItemFromCache(itemCache: ItemCache): any[] {
    const itemIndex = itemCache.itemList?.findIndex(x => x[itemCache.filtetColumn] === itemCache.filterValue);
    if (itemIndex > -1) {
      itemCache.itemList.splice(itemIndex, 1);
    }
    return itemCache?.itemList;
  }
}
