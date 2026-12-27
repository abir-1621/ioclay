export type NavLeaf = { label: string; href: string; summary?: string };
export type NavColumn = { title: string; href: string; description: string; items: NavLeaf[] };
export type NavData = {
  servicesLabel: string;
  servicesOverview: NavLeaf;
  columns: NavColumn[];
  links: NavLeaf[];
  cta: NavLeaf;
};
