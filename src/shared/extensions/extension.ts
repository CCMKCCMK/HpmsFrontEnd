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
}
