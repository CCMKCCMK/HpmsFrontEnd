export abstract class Extension {
  public static isValidObject(data: any): boolean {
    if (data === undefined || !Boolean(data)) {
      return false;
    }
    if (Object.keys(data).length === 0) {
      return false;
    }
    return true;
  }
  public static ToEstDate(data: any): string {
    let dateValue = new Date();
    if (data) {
      const dateNumber = Date.parse(data);
      if (!isNaN(dateNumber)) {
        dateValue = new Date(dateNumber);
      }
    }
    let dd = dateValue.getDate();
    let mm = dateValue.getMonth() + 1;
    const yyyy = dateValue.getFullYear();
    let dayValue = dd.toString();
    if (dd < 10) {
      dayValue = '0' + dd.toString();
    }
    let monthValue = mm.toString();
    if (mm < 10) {
      monthValue = '0' + mm.toString();
    }
    const formattedDate = monthValue + '/' + dayValue + '/' + yyyy;
    return formattedDate;
  }
  public static ToNativeDate(data: any): Date {
    if (data) {
      const dateNumber = Date.parse(data);
      if (!isNaN(dateNumber)) {
        return new Date(dateNumber);
      }
    }
    return new Date();
  }
}
