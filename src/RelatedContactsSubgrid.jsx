import { useMemo, useState } from "react";
import { Button } from "@fluentui/react-components";
import { AddRegular, ArrowClockwiseRegular, ChevronDownRegular } from "@fluentui/react-icons";
import { contactsForAccount, fullName } from "./mockContacts.js";

const COLUMNS = [
  { id: "name", label: "Full Name" },
  { id: "jobTitle", label: "Job Title" },
  { id: "email", label: "Email" },
  { id: "telephone", label: "Business Phone" },
  { id: "status", label: "Status" },
];

export default function RelatedContactsSubgrid({ accountName, onOpenContact }) {
  const rows = useMemo(
    () => contactsForAccount(accountName).map((contact) => ({ ...contact, name: fullName(contact) })),
    [accountName],
  );
  const [sort, setSort] = useState({ column: "name", direction: "ascending" });
  const [selected, setSelected] = useState(() => new Set());
  const [notice, setNotice] = useState("");

  const sortedRows = useMemo(() => {
    const copy = [...rows];
    copy.sort((a, b) => {
      const result = String(a[sort.column] ?? "").localeCompare(String(b[sort.column] ?? ""));
      return sort.direction === "ascending" ? result : -result;
    });
    return copy;
  }, [rows, sort]);

  const allSelected = rows.length > 0 && selected.size === rows.length;
  const someSelected = selected.size > 0 && !allSelected;

  const toggleSort = (columnId) => {
    setSort((current) =>
      current.column === columnId
        ? { column: columnId, direction: current.direction === "ascending" ? "descending" : "ascending" }
        : { column: columnId, direction: "ascending" },
    );
  };

  const toggleRow = (id) => {
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <section className="mda-record-card mda-related-subgrid" aria-label="Related contacts">
      <header className="mda-related-subgrid__header">
        <h3 className="mda-related-subgrid__title">Related contacts</h3>
        <div className="mda-related-subgrid__commands" role="toolbar" aria-label="Contact commands">
          <Button appearance="subtle" type="button" onClick={() => setNotice("New contact is not available in this mock.")}>
            <span className="dynamics-cmd-btn__inner">
              <AddRegular className="dynamics-cmd-btn__icon" />
              <span>New Contact</span>
            </span>
          </Button>
          <Button
            appearance="subtle"
            type="button"
            onClick={() => {
              setSelected(new Set());
              setNotice("");
            }}
          >
            <span className="dynamics-cmd-btn__inner">
              <ArrowClockwiseRegular className="dynamics-cmd-btn__icon" />
              <span>Refresh</span>
            </span>
          </Button>
        </div>
      </header>
      {notice ? <p className="mda-related-subgrid__notice">{notice}</p> : null}
      <div className="mda-related-subgrid__scroll">
        <table className="mda-related-subgrid__table">
          <thead>
            <tr>
              <th className="mda-related-subgrid__check" scope="col">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(element) => {
                    if (element) element.indeterminate = someSelected;
                  }}
                  onChange={() => setSelected(allSelected ? new Set() : new Set(rows.map((row) => row.contactId)))}
                  aria-label="Select all contacts"
                  disabled={rows.length === 0}
                />
              </th>
              {COLUMNS.map((column) => {
                const active = sort.column === column.id;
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
            {sortedRows.map((row) => {
              const isSelected = selected.has(row.contactId);
              return (
                <tr
                  key={row.contactId}
                  className={isSelected ? "mda-related-subgrid__row--selected" : ""}
                  onClick={() => toggleRow(row.contactId)}
                >
                  <td className="mda-related-subgrid__check">
                    <input
                      type="checkbox"
                      checked={isSelected}
                      onChange={() => toggleRow(row.contactId)}
                      onClick={(event) => event.stopPropagation()}
                      aria-label={`Select ${row.name}`}
                    />
                  </td>
                  <td>
                    <button
                      type="button"
                      className="dynamics-grid-link"
                      onClick={(event) => {
                        event.stopPropagation();
                        onOpenContact?.(row.name);
                      }}
                    >
                      {row.name}
                    </button>
                  </td>
                  <td>{row.jobTitle}</td>
                  <td>{row.email}</td>
                  <td>{row.telephone}</td>
                  <td>{row.status}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {rows.length === 0 ? <p className="mda-related-subgrid__empty">No contacts are linked to this account.</p> : null}
      </div>
      <footer className="mda-related-subgrid__footer">Rows: {rows.length}</footer>
    </section>
  );
}
