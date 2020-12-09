export interface RouteData {
  path?: string;
  title?: string;
  icon?: string;
  visible?: boolean;
  parentPath?: string;
  isSelected?: boolean;
  node?: RouteData[];
}
