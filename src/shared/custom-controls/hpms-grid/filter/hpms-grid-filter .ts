import { ClrDatagridStringFilterInterface } from '@clr/angular';

class HpmsGridFilter implements ClrDatagridStringFilterInterface<any[]> {
  accepts(dataSource: any[], search: string): boolean {
    const keys = Object.keys(dataSource);
    let filteredResult = [];
    keys.forEach(key => {
      dataSource.forEach(element => {
        if (typeof element[key] === 'string') {
          filteredResult = dataSource.filter(x => x[key] && x[key].toLowerCase().indexOf(search) > -1);
        }
        if (typeof element[key] === 'number') {
          filteredResult = dataSource.filter(x => x[key] && x[key] === search);
        }
      });
    });
    return filteredResult.length > 0;
  }
}
