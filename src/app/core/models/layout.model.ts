export interface LayoutConfig {
  slug: string;
  name: string;
  regions: LayoutRegions;
}

export interface LayoutRegions {
  header: string[];
  sidebar: string[];
  content: string[];
  footer: string[];
}

export interface WidgetConfig {
  id: string;
  type: string;
  title?: string;
  config?: Record<string, unknown>;
}
