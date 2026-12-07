import { useMemo } from "react";
import { Avatar, TableCellLayout } from "@fluentui/react-components";
import EntityGrid from "./EntityGrid.jsx";
import {
  STATUS_ORDER,
  WORK_ORDER_VIEWS,
  countByStatus,
  matchesWorkOrderView,
  ownerForSite,
  technicianLabel,
} from "./data/corranFieldService.js";

function textCell(value) {
  const text = value || "—";
  return (
    <TableCellLayout truncate title={text}>
      {text}
    </TableCellLayout>
  );
}

function linkCell(label, onClick, testId, id) {
  return (
    <button
      type="button"
      className="dynamics-grid-link"
      data-testid={testId}
      data-work-order-id={id}
      onClick={(event) => {
        event.stopPropagation();
        onClick();
      }}
    >
      {label}
    </button>
  );
}

export function StatusChart({ counts, viewLabel }) {
  const max = Math.max(1, ...STATUS_ORDER.map((status) => counts[status] ?? 0));
  return (
    <aside className="corran-chart" aria-label="Work orders by status">
      <h2 className="corran-chart__title">Work orders by status</h2>
      <p className="corran-chart__view">{viewLabel}</p>
      <ul className="corran-chart__list">
        {STATUS_ORDER.map((status) => {
          const count = counts[status] ?? 0;
          return (
            <li key={status} className="corran-chart__row">
              <span>{status}</span>
              <span className="corran-chart__track">
                <span
                  className="corran-chart__bar"
                  data-status={status}
                  style={{ width: `${(count / max) * 100}%` }}
                />
              </span>
              <span className="corran-chart__count" data-testid="chart-count" data-status={status}>
                {count}
              </span>
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

export default function WorkOrdersGrid({
  workOrders,
  selectedViewId,
  onSelectViewId,
  showChart,
  onToggleChart,
  onOpenWorkOrder,
  onOpenSite,
  onOpenTechnician,
  onOpenDispatcher,
  onNavigateHome,
  sitemapCollapsed,
  onToggleSitemap,
}) {
  const viewRows = useMemo(
    () => workOrders.filter((row) => matchesWorkOrderView(selectedViewId, row)),
    [selectedViewId, workOrders],
  );
  const viewLabel = WORK_ORDER_VIEWS.find((view) => view.id === selectedViewId)?.label ?? "Work Orders";
  const counts = useMemo(() => countByStatus(viewRows), [viewRows]);

  const columns = useMemo(
    () => [
      {
        id: "workOrderId",
        label: "Work Order ID",
        compare: (a, b) => a.id.localeCompare(b.id),
        renderCell: (item) => linkCell(item.id, () => onOpenWorkOrder(item.id), "work-order-link", item.id),
      },
      {
        id: "site",
        label: "Site",
        compare: (a, b) => a.site.localeCompare(b.site),
        renderCell: (item) => linkCell(item.site, () => onOpenSite(item.site), "site-link"),
      },
      {
        id: "issue",
        label: "Issue",
        compare: (a, b) => a.issue.localeCompare(b.issue),
        renderCell: (item) => textCell(item.issue),
      },
      {
        id: "priority",
        label: "Priority",
        compare: (a, b) => a.priority.localeCompare(b.priority),
        renderCell: (item) => textCell(item.priority),
      },
      {
        id: "status",
        label: "Status",
        compare: (a, b) => a.status.localeCompare(b.status),
        renderCell: (item) => textCell(item.status),
      },
      {
        id: "technician",
        label: "Technician",
        compare: (a, b) => technicianLabel(a).localeCompare(technicianLabel(b)),
        renderCell: (item) =>
          item.technician
            ? linkCell(item.technician, () => onOpenTechnician(item.technician), "technician-link")
            : textCell("None"),
      },
      {
        id: "slaDue",
        label: "SLA Due",
        compare: (a, b) => a.slaDue - b.slaDue,
        renderCell: (item) => textCell(item.slaDueLabel),
      },
      {
        id: "owner",
        label: "Owner",
        compare: (a, b) => (ownerForSite(a.site)?.name ?? "").localeCompare(ownerForSite(b.site)?.name ?? ""),
        renderCell: (item) => {
          const owner = ownerForSite(item.site);
          if (!owner) return textCell("—");
          return (
            <span className="dynamics-owner-cell">
              <Avatar name={owner.name} size={24} color="colorful" />
              <button
                type="button"
                className="dynamics-grid-link dynamics-owner-cell__name"
                onClick={(event) => {
                  event.stopPropagation();
                  onOpenDispatcher(owner.name);
                }}
              >
                {owner.name}
              </button>
            </span>
          );
        },
      },
      {
        id: "createdOn",
        label: "Created On",
        compare: (a, b) => a.createdOn - b.createdOn,
        renderCell: (item) => textCell(item.createdOnLabel),
      },
    ],
    [onOpenDispatcher, onOpenSite, onOpenTechnician, onOpenWorkOrder],
  );

  return (
    <EntityGrid
      activeNav="workOrders"
      ariaLabel="Work orders"
      views={WORK_ORDER_VIEWS}
      selectedViewId={selectedViewId}
      onSelectViewId={onSelectViewId}
      columns={columns}
      rows={viewRows}
      getRowId={(item) => item.id}
      getSearchText={(item) =>
        [
          item.id,
          item.site,
          item.issue,
          item.priority,
          item.status,
          technicianLabel(item),
          item.slaDueLabel,
          ownerForSite(item.site)?.name,
          item.createdOnLabel,
        ].join(" ")
      }
      defaultSort={{ sortColumn: "createdOn", sortDirection: "descending" }}
      emptyNoun="work orders"
      chart={showChart ? <StatusChart counts={counts} viewLabel={viewLabel} /> : null}
      onToggleChart={onToggleChart}
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    />
  );
}
