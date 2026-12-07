import {
  BuildingRegular,
  ClipboardTaskListLtrRegular,
  PersonRegular,
  WrenchRegular,
} from "@fluentui/react-icons";

const ITEMS = {
  workOrders: { label: "Work Orders", Icon: ClipboardTaskListLtrRegular },
  assets: { label: "Assets", Icon: WrenchRegular },
  sites: { label: "Sites", Icon: BuildingRegular },
  technicians: { label: "Technicians", Icon: PersonRegular },
};

export const SITEMAP_AREAS = [
  {
    id: "service",
    label: "Service",
    color: "#0f6cbd",
    groups: [{ label: "Service", items: ["workOrders", "assets", "sites", "technicians"] }],
  },
  {
    id: "settings",
    label: "Settings",
    color: "#3b3a39",
    groups: [],
  },
];

export const APPS = [{ id: "corran", label: "Corrán Field Service" }];

export function sitemapItem(itemId) {
  return ITEMS[itemId];
}
