export interface RouteData {
  path?: string;
  title?: string;
  icon?: string;
  level?: number;
  visible?: boolean;
  parentPath?: string;
  isSelected?: boolean;
  node?: RouteData[];
}
