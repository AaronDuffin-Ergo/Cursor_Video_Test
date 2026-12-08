import { BuildingRegular, PersonRegular } from "@fluentui/react-icons";

const ITEMS = {
  accounts: { label: "Accounts", Icon: BuildingRegular },
  contacts: { label: "Contacts", Icon: PersonRegular },
};

export const SITEMAP_AREAS = [
  {
    id: "customers",
    label: "Customers",
    color: "#0f6cbd",
    groups: [{ label: "Customers", items: ["accounts", "contacts"] }],
  },
];

export const APPS = [{ id: "sample", label: "Sample" }];

export function sitemapItem(itemId) {
  return ITEMS[itemId];
}
