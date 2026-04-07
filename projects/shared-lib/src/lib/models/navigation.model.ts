export interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  route: string;
  children?: NavigationItem[];
}

export interface NavigationState {
  items: NavigationItem[];
  activeRoute: string;
  sidebarCollapsed: boolean;
  loading: boolean;
}
