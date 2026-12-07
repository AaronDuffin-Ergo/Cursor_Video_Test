import { useMemo } from "react";
import { TableCellLayout } from "@fluentui/react-components";
import EntityGrid from "./EntityGrid.jsx";

const VIEWS = [{ id: "all", label: "All Assets", isDefault: true }];

function textCell(value) {
  const text = value || "—";
  return (
    <TableCellLayout truncate title={text}>
      {text}
    </TableCellLayout>
  );
}

export default function AssetsGrid({
  assets,
  onOpenAsset,
  onOpenSite,
  onNavigateHome,
  sitemapCollapsed,
  onToggleSitemap,
}) {
  const columns = useMemo(
    () => [
      {
        id: "assetId",
        label: "Asset ID",
        compare: (a, b) => a.id.localeCompare(b.id),
        renderCell: (item) => (
          <button
            type="button"
            className="dynamics-grid-link"
            data-testid="asset-link"
            onClick={(event) => {
              event.stopPropagation();
              onOpenAsset(item.id);
            }}
          >
            {item.id}
          </button>
        ),
      },
      {
        id: "name",
        label: "Name",
        compare: (a, b) => a.name.localeCompare(b.name),
        renderCell: (item) => textCell(item.name),
      },
      {
        id: "site",
        label: "Site",
        compare: (a, b) => a.site.localeCompare(b.site),
        renderCell: (item) => (
          <button
            type="button"
            className="dynamics-grid-link"
            onClick={(event) => {
              event.stopPropagation();
              onOpenSite(item.site);
            }}
          >
            {item.site}
          </button>
        ),
      },
      {
        id: "model",
        label: "Model",
        compare: (a, b) => a.model.localeCompare(b.model),
        renderCell: (item) => textCell(item.model),
      },
      {
        id: "lastServiced",
        label: "Last Serviced",
        compare: (a, b) => a.lastServiced.localeCompare(b.lastServiced),
        renderCell: (item) => textCell(item.lastServiced),
      },
      {
        id: "warranty",
        label: "Warranty",
        compare: (a, b) => a.warranty.localeCompare(b.warranty),
        renderCell: (item) => textCell(item.warranty),
      },
    ],
    [onOpenAsset, onOpenSite],
  );

  return (
    <EntityGrid
      activeNav="assets"
      ariaLabel="Assets"
      views={VIEWS}
      selectedViewId="all"
      onSelectViewId={() => {}}
      columns={columns}
      rows={assets}
      getRowId={(item) => item.id}
      getSearchText={(item) => [item.id, item.name, item.site, item.model, item.lastServiced, item.warranty].join(" ")}
      defaultSort={{ sortColumn: "assetId", sortDirection: "ascending" }}
      emptyNoun="assets"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    />
  );
}
