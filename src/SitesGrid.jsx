import { useMemo } from "react";
import { TableCellLayout } from "@fluentui/react-components";
import EntityGrid from "./EntityGrid.jsx";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import { RecordCommandBar, RecordTitle, TextField, WorkOrderSubgrid } from "./recordChrome.jsx";
import { workOrdersForSite } from "./data/corranFieldService.js";

const VIEWS = [{ id: "all", label: "All Sites", isDefault: true }];

function textCell(value) {
  return (
    <TableCellLayout truncate title={value}>
      {value}
    </TableCellLayout>
  );
}

export default function SitesGrid({ sites, onOpenSite, onNavigateHome, sitemapCollapsed, onToggleSitemap }) {
  const columns = useMemo(
    () => [
      {
        id: "site",
        label: "Site",
        compare: (a, b) => a.name.localeCompare(b.name),
        renderCell: (item) => (
          <button
            type="button"
            className="dynamics-grid-link"
            data-testid="site-row"
            onClick={(event) => {
              event.stopPropagation();
              onOpenSite(item.name);
            }}
          >
            {item.name}
          </button>
        ),
      },
      {
        id: "location",
        label: "Location",
        compare: (a, b) => a.location.localeCompare(b.location),
        renderCell: (item) => textCell(item.location),
      },
      {
        id: "type",
        label: "Type",
        compare: (a, b) => a.type.localeCompare(b.type),
        renderCell: (item) => textCell(item.type),
      },
      {
        id: "depot",
        label: "Depot",
        compare: (a, b) => a.depot.localeCompare(b.depot),
        renderCell: (item) => textCell(item.depot),
      },
      {
        id: "contract",
        label: "Contract",
        compare: (a, b) => a.contract.localeCompare(b.contract),
        renderCell: (item) => textCell(item.contract),
      },
    ],
    [onOpenSite],
  );

  return (
    <EntityGrid
      activeNav="sites"
      ariaLabel="Sites"
      views={VIEWS}
      selectedViewId="all"
      onSelectViewId={() => {}}
      columns={columns}
      rows={sites}
      getRowId={(item) => item.name}
      getSearchText={(item) => [item.name, item.location, item.type, item.depot, item.contract].join(" ")}
      defaultSort={{ sortColumn: "site", sortDirection: "ascending" }}
      emptyNoun="sites"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    />
  );
}

export function SiteDetail({ site, workOrders, onBack, onOpenWorkOrder, onNavigateHome, sitemapCollapsed, onToggleSitemap }) {
  const related = workOrdersForSite(site.name, workOrders);
  return (
    <DynamicsAppShell
      activeNav="sites"
      appClassName="mda-new-record mda-detail-record"
      headerVariant="detail"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main mda-record-main">
        <RecordCommandBar onBack={onBack} backLabel="Back to sites" />
        <div className="mda-record-workspace">
          <div className="mda-record-form mda-detail-page-layout">
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="site-title">
              <header className="mda-record-header mda-record-header--detail">
                <RecordTitle titleId="site-title" recordId={site.name} subtitle={`Site · ${site.type}`} />
              </header>
            </section>
            <section className="mda-record-card mda-record-card--form" aria-label="Site">
              <div className="mda-detail-columns">
                <p className="mda-form-section__title mda-form-section__title--first">Site</p>
                <TextField label="Site" value={site.name} />
                <TextField label="Location" value={site.location} />
                <TextField label="Type" value={site.type} />
                <TextField label="Depot" value={site.depot} />
                <TextField label="Contract" value={site.contract} />
              </div>
            </section>
            <WorkOrderSubgrid title="Work Orders" rows={related} onOpenWorkOrder={onOpenWorkOrder} />
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
