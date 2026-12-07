import { useMemo, useState } from "react";
import { Avatar, Button as FluentButton, Input, Textarea } from "@fluentui/react-components";
import {
  ArrowClockwiseRegular,
  ArrowLeftRegular,
  ChevronDownRegular,
  PersonAddRegular,
  SaveRegular,
  WarningRegular,
} from "@fluentui/react-icons";
import DetailRow from "./detailRecord/DetailRow.jsx";
import { PROCESS_STAGES, processStageIndex, technicianLabel } from "./data/corranFieldService.js";

export function RecordCommandBar({ onBack, backLabel, onSave, onSaveClose, onRefresh, onAssign }) {
  return (
    <div className="mda-record-commandbar" role="toolbar" aria-label="Record commands">
      <FluentButton appearance="subtle" icon={<ArrowLeftRegular fontSize={16} />} onClick={onBack} type="button" aria-label={backLabel} />
      {onSave ? (
        <FluentButton appearance="subtle" icon={<SaveRegular fontSize={16} />} onClick={onSave} type="button" data-testid="save-work-order">
          Save
        </FluentButton>
      ) : null}
      {onSaveClose ? (
        <FluentButton appearance="subtle" icon={<SaveRegular fontSize={16} />} onClick={onSaveClose} type="button">
          Save &amp; Close
        </FluentButton>
      ) : null}
      {onRefresh ? (
        <FluentButton appearance="subtle" icon={<ArrowClockwiseRegular fontSize={16} />} onClick={onRefresh} type="button">
          Refresh
        </FluentButton>
      ) : null}
      {onAssign ? (
        <FluentButton appearance="subtle" icon={<PersonAddRegular fontSize={16} />} onClick={onAssign} type="button">
          Assign
        </FluentButton>
      ) : null}
    </div>
  );
}

export function SummaryField({ primary, caption, showAvatar = false, onOpen, testId }) {
  const text = primary || "—";
  return (
    <div className="mda-record-header__summary-field">
      <div className="mda-record-header__summary-top">
        {showAvatar && primary ? <Avatar name={primary} size={24} color="colorful" /> : null}
        {onOpen ? (
          <button type="button" className="mda-record-header__summary-link" onClick={onOpen}>
            {text}
          </button>
        ) : (
          <span className="mda-record-header__summary-strong" data-testid={testId}>
            {text}
          </span>
        )}
      </div>
      <span className="mda-record-header__summary-caption">{caption}</span>
    </div>
  );
}

export function RecordTitle({ id, titleId, recordId, subtitle }) {
  return (
    <div className="mda-record-header__main mda-application-header__main">
      <Avatar name={recordId} size={40} color="neutral" />
      <div>
        <h2 id={titleId} className="mda-record-header__title mda-record-header__title--primary">
          <span className="mda-record-header__title-id">{recordId}</span>
          <span className="mda-record-header__title-sep"> - </span>
          <span className="mda-record-header__title-saved">Saved</span>
        </h2>
        <p className="mda-record-header__subtitle" id={id}>
          {subtitle}
        </p>
      </div>
    </div>
  );
}

export function TextField({ label, value, wide = false, multiline = false }) {
  const text = value ? String(value) : "—";
  return (
    <DetailRow label={label} alignTop={multiline} className={wide ? "mda-detail-row--wide" : ""}>
      {multiline ? (
        <Textarea readOnly value={text} className="mda-input" resize="none" rows={3} />
      ) : (
        <Input readOnly value={text} className="mda-input" />
      )}
    </DetailRow>
  );
}

export function LookupField({ label, value, onOpen, avatar = false }) {
  if (!value) return <TextField label={label} value="" />;
  return (
    <DetailRow label={label}>
      <div className={avatar ? "mda-detail-row__owner" : undefined}>
        {avatar ? <Avatar name={value} size={20} color="colorful" /> : null}
        <button
          type="button"
          className="dynamics-grid-link mda-detail-row__lookup"
          title={`Open ${value}`}
          onClick={onOpen}
        >
          {value}
        </button>
      </div>
    </DetailRow>
  );
}

export function ProcessBar({ status }) {
  const current = processStageIndex(status);
  return (
    <ol className="corran-process" aria-label="Process">
      {PROCESS_STAGES.map((stage, index) => {
        const state = index === current ? "current" : index < current ? "complete" : "upcoming";
        return (
          <li
            key={stage}
            className={`corran-process__stage${state === "current" ? " corran-process__stage--current" : ""}${state === "complete" ? " corran-process__stage--complete" : ""}`}
            aria-current={state === "current" ? "step" : undefined}
            data-testid="process-stage"
            data-stage={stage}
            data-state={state}
          >
            {stage}
          </li>
        );
      })}
    </ol>
  );
}

export function FaultWarning({ count, assetId }) {
  if (count < 2) return null;
  return (
    <div className="corran-warning" role="status" data-testid="asset-warning">
      <WarningRegular aria-hidden="true" />
      <span>
        {assetId} has had {count} faults in the last 12 months.
      </span>
    </div>
  );
}

export function WorkOrderSubgrid({ title, rows, onOpenWorkOrder, testId = "work-order-subgrid-link" }) {
  const [sort, setSort] = useState(null);
  const columns = [
    { id: "id", label: "Work Order ID" },
    { id: "issue", label: "Issue" },
    { id: "priority", label: "Priority" },
    { id: "status", label: "Status" },
    { id: "technician", label: "Technician" },
    { id: "slaDueLabel", label: "SLA Due" },
  ];
  const sorted = useMemo(() => {
    if (!sort) return rows;
    const copy = [...rows];
    copy.sort((a, b) => {
      const left = sort.column === "technician" ? technicianLabel(a) : String(a[sort.column] ?? "");
      const right = sort.column === "technician" ? technicianLabel(b) : String(b[sort.column] ?? "");
      const result = left.localeCompare(right);
      return sort.direction === "ascending" ? result : -result;
    });
    return copy;
  }, [rows, sort]);

  const toggleSort = (columnId) => {
    setSort((current) =>
      current?.column === columnId
        ? { column: columnId, direction: current.direction === "ascending" ? "descending" : "ascending" }
        : { column: columnId, direction: "ascending" },
    );
  };

  return (
    <section className="mda-record-card mda-related-subgrid" aria-label={title}>
      <header className="mda-related-subgrid__header">
        <h3 className="mda-related-subgrid__title">{title}</h3>
        <div className="mda-related-subgrid__commands" role="toolbar" aria-label={`${title} commands`}>
          <FluentButton appearance="subtle" type="button" onClick={() => setSort(null)}>
            <span className="dynamics-cmd-btn__inner">
              <ArrowClockwiseRegular className="dynamics-cmd-btn__icon" />
              <span>Refresh</span>
            </span>
          </FluentButton>
        </div>
      </header>
      <div className="mda-related-subgrid__scroll">
        <table className="mda-related-subgrid__table">
          <thead>
            <tr>
              {columns.map((column) => {
                const active = sort?.column === column.id;
                return (
                  <th key={column.id} scope="col" aria-sort={active ? sort.direction : "none"}>
                    <button type="button" className="mda-related-subgrid__sort" onClick={() => toggleSort(column.id)}>
                      <span>{column.label}</span>
                      <ChevronDownRegular
                        className={`mda-related-subgrid__chevron${active && sort.direction === "ascending" ? " mda-related-subgrid__chevron--up" : ""}`}
                        aria-hidden
                      />
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {sorted.map((row) => (
              <tr key={row.id}>
                <td>
                  <button
                    type="button"
                    className="dynamics-grid-link"
                    data-testid={testId}
                    data-work-order-id={row.id}
                    onClick={() => onOpenWorkOrder(row.id)}
                  >
                    {row.id}
                  </button>
                </td>
                <td>{row.issue}</td>
                <td>{row.priority}</td>
                <td>{row.status}</td>
                <td>{technicianLabel(row)}</td>
                <td>{row.slaDueLabel}</td>
              </tr>
            ))}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="mda-related-subgrid__empty">No work orders.</p> : null}
      </div>
      <footer className="mda-related-subgrid__footer">Rows: {rows.length}</footer>
    </section>
  );
}
