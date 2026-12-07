import { useMemo } from "react";
import { Avatar, TableCellLayout } from "@fluentui/react-components";
import EntityGrid from "./EntityGrid.jsx";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import { RecordCommandBar, RecordTitle, TextField, WorkOrderSubgrid } from "./recordChrome.jsx";
import { openJobCount, workOrdersForTechnician } from "./data/corranFieldService.js";

const VIEWS = [{ id: "all", label: "All Technicians", isDefault: true }];

function textCell(value) {
  return (
    <TableCellLayout truncate title={String(value)}>
      {value}
    </TableCellLayout>
  );
}

export default function TechniciansGrid({
  technicians,
  workOrders,
  onOpenTechnician,
  onNavigateHome,
  sitemapCollapsed,
  onToggleSitemap,
}) {
  const columns = useMemo(
    () => [
      {
        id: "name",
        label: "Name",
        compare: (a, b) => a.name.localeCompare(b.name),
        renderCell: (item) => (
          <span className="dynamics-owner-cell">
            <Avatar name={item.name} size={24} color="colorful" />
            <button
              type="button"
              className="dynamics-grid-link dynamics-owner-cell__name"
              data-testid="technician-row"
              onClick={(event) => {
                event.stopPropagation();
                onOpenTechnician(item.name);
              }}
            >
              {item.name}
            </button>
          </span>
        ),
      },
      {
        id: "depot",
        label: "Depot",
        compare: (a, b) => a.depot.localeCompare(b.depot),
        renderCell: (item) => textCell(item.depot),
      },
      {
        id: "skills",
        label: "Skills",
        compare: (a, b) => a.skills.localeCompare(b.skills),
        renderCell: (item) => textCell(item.skills),
      },
      {
        id: "openJobs",
        label: "Open Jobs",
        compare: (a, b) => openJobCount(a.name, workOrders) - openJobCount(b.name, workOrders),
        renderCell: (item) => (
          <span data-testid="open-jobs" data-technician={item.name}>
            {openJobCount(item.name, workOrders)}
          </span>
        ),
      },
    ],
    [onOpenTechnician, workOrders],
  );

  return (
    <EntityGrid
      activeNav="technicians"
      ariaLabel="Technicians"
      views={VIEWS}
      selectedViewId="all"
      onSelectViewId={() => {}}
      columns={columns}
      rows={technicians}
      getRowId={(item) => item.name}
      getSearchText={(item) => [item.name, item.depot, item.skills, String(openJobCount(item.name, workOrders))].join(" ")}
      defaultSort={{ sortColumn: "name", sortDirection: "ascending" }}
      emptyNoun="technicians"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    />
  );
}

export function TechnicianDetail({
  technician,
  workOrders,
  onBack,
  onOpenWorkOrder,
  onNavigateHome,
  sitemapCollapsed,
  onToggleSitemap,
}) {
  const related = workOrdersForTechnician(technician.name, workOrders);
  const openJobs = openJobCount(technician.name, workOrders);
  return (
    <DynamicsAppShell
      activeNav="technicians"
      appClassName="mda-new-record mda-detail-record"
      headerVariant="detail"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main mda-record-main">
        <RecordCommandBar onBack={onBack} backLabel="Back to technicians" />
        <div className="mda-record-workspace">
          <div className="mda-record-form mda-detail-page-layout">
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="technician-title">
              <header className="mda-record-header mda-record-header--detail">
                <RecordTitle titleId="technician-title" recordId={technician.name} subtitle={`Technician · ${technician.depot}`} />
              </header>
            </section>
            <section className="mda-record-card mda-record-card--form" aria-label="Technician">
              <div className="mda-detail-columns">
                <p className="mda-form-section__title mda-form-section__title--first">Technician</p>
                <TextField label="Name" value={technician.name} />
                <TextField label="Depot" value={technician.depot} />
                <TextField label="Skills" value={technician.skills} />
                <TextField label="Open Jobs" value={String(openJobs)} />
              </div>
            </section>
            <WorkOrderSubgrid title="Work Orders" rows={related} onOpenWorkOrder={onOpenWorkOrder} />
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
