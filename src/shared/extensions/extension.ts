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
