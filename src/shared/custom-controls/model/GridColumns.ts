export interface GridColumns {
  /**
   * @description Icon for the column header row
   */
  icon?: string;
  /**
   * @description The column name to be used for fetching/binding data
   */
  name: string;
  /**
   * @description The column name to be displayed
   */
  displayName: string;
  /**
   * @description Property for disabling sorting
   */
  disableSorting?: boolean;
  /**
   * @description Property for disabling sorting
   */
  type?: string;
}
