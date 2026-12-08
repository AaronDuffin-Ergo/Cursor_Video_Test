import { useMemo, useState } from "react";
import {
  Button,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  Input,
  TableCellLayout,
  createTableColumn,
} from "@fluentui/react-components";
import {
  AddRegular,
  ArrowClockwiseRegular,
  ArrowLeftRegular,
  CheckmarkRegular,
  ChevronDownRegular,
  FilterRegular,
  SaveRegular,
  SearchRegular,
  ShareRegular,
} from "@fluentui/react-icons";
import { DynamicsViewTitlePicker, useFillResizableColumnSizing } from "./dynamicsListViewHelpers.jsx";
import { fullName } from "./mockContacts.js";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import "./DynamicsGrid.css";

const VIEWS = [
  { id: "active", label: "Active Contacts", isDefault: true, filter: (contact) => contact.status === "Active" },
  { id: "all", label: "All Contacts", isDefault: false, filter: () => true },
];
const COLUMN_IDS = ["fullName", "jobTitle", "email", "parentAccountName", "telephone", "status"];

function textCell(value) {
  const text = value === undefined || value === null || value === "" ? "—" : String(value);
  return (
    <TableCellLayout truncate title={text}>
      {text}
    </TableCellLayout>
  );
}

export default function ContactsGrid({
  contacts,
  onOpenContact,
  onNavigateHome,
  sitemapCollapsed = false,
  onToggleSitemap,
}) {
  const [filter, setFilter] = useState("");
  const [sortState, setSortState] = useState({ sortColumn: "fullName", sortDirection: "ascending" });
  const [selectedRows, setSelectedRows] = useState(() => new Set());
  const [selectedViewId, setSelectedViewId] = useState(VIEWS[0].id);
  const { scrollRef, columnSizingOptions, onColumnResize, resizableColumnsOptions } =
    useFillResizableColumnSizing(COLUMN_IDS);

  const items = useMemo(() => {
    const view = VIEWS.find((item) => item.id === selectedViewId) ?? VIEWS[0];
    const query = filter.trim().toLowerCase();
    return contacts
      .filter(view.filter)
      .map((contact) => ({ ...contact, name: fullName(contact) }))
      .filter((contact) => {
        if (!query) return true;
        return [contact.name, contact.jobTitle, contact.email, contact.parentAccountName, contact.telephone, contact.city, contact.status]
          .some((value) => String(value ?? "").toLowerCase().includes(query));
      });
  }, [contacts, filter, selectedViewId]);

  const columns = useMemo(
    () => [
      createTableColumn({
        columnId: "fullName",
        compare: (a, b) => a.name.localeCompare(b.name),
        renderHeaderCell: () => "Full Name",
        renderCell: (item) => (
          <button
            type="button"
            className="dynamics-grid-link"
            onClick={(event) => {
              event.stopPropagation();
              onOpenContact?.(item.name);
            }}
          >
            {item.name}
          </button>
        ),
      }),
      createTableColumn({
        columnId: "jobTitle",
        compare: (a, b) => a.jobTitle.localeCompare(b.jobTitle),
        renderHeaderCell: () => "Job Title",
        renderCell: (item) => textCell(item.jobTitle),
      }),
      createTableColumn({
        columnId: "email",
        compare: (a, b) => a.email.localeCompare(b.email),
        renderHeaderCell: () => "Email",
        renderCell: (item) => textCell(item.email),
      }),
      createTableColumn({
        columnId: "parentAccountName",
        compare: (a, b) => a.parentAccountName.localeCompare(b.parentAccountName),
        renderHeaderCell: () => "Account",
        renderCell: (item) => textCell(item.parentAccountName),
      }),
      createTableColumn({
        columnId: "telephone",
        compare: (a, b) => a.telephone.localeCompare(b.telephone),
        renderHeaderCell: () => "Business Phone",
        renderCell: (item) => textCell(item.telephone),
      }),
      createTableColumn({
        columnId: "status",
        compare: (a, b) => a.status.localeCompare(b.status),
        renderHeaderCell: () => "Status",
        renderCell: (item) => textCell(item.status),
      }),
    ],
    [onOpenContact],
  );

  const resetView = () => {
    setFilter("");
    setSelectedRows(new Set());
    setSelectedViewId(VIEWS[0].id);
  };

  return (
    <DynamicsAppShell
      activeNav="contacts"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main">
        <div className="dynamics-main-surface">
          <div className="dynamics-surface-card dynamics-surface-card--command">
            <div className="dynamics-commandbar" role="toolbar" aria-label="Commands">
              <div className="dynamics-commandbar__scroll">
                <Button appearance="subtle" type="button" icon={<ArrowLeftRegular />} aria-label="Back" />
                <Button appearance="subtle" type="button">
                  <span className="dynamics-cmd-btn__inner">
                    <SaveRegular className="dynamics-cmd-btn__icon" />
                    <span>Save As</span>
                  </span>
                </Button>
                <Button appearance="subtle" type="button">
                  <span className="dynamics-cmd-btn__inner">
                    <AddRegular className="dynamics-cmd-btn__icon dynamics-cmd-btn__icon--add" />
                    <span>New</span>
                    <ChevronDownRegular className="dynamics-cmd-btn__chevron" aria-hidden="true" />
                  </span>
                </Button>
                <Button appearance="subtle" type="button">
                  <span className="dynamics-cmd-btn__inner">
                    <CheckmarkRegular className="dynamics-cmd-btn__icon" />
                    <span>Set As Default</span>
                  </span>
                </Button>
                <Button appearance="subtle" type="button" onClick={resetView}>
                  <span className="dynamics-cmd-btn__inner">
                    <ArrowClockwiseRegular className="dynamics-cmd-btn__icon" />
                    <span>Refresh All</span>
                  </span>
                </Button>
              </div>
              <div className="dynamics-commandbar__right">
                <Button appearance="subtle" type="button">
                  <span className="dynamics-cmd-btn__inner">
                    <ShareRegular className="dynamics-cmd-btn__icon" />
                    <span>Share</span>
                    <ChevronDownRegular className="dynamics-cmd-btn__chevron" aria-hidden="true" />
                  </span>
                </Button>
              </div>
            </div>
          </div>

          <div className="dynamics-surface-card dynamics-surface-card--view">
            <section className="dynamics-view" aria-label="Contacts view">
              <div className="dynamics-view-toolbar">
                <div className="dynamics-view-toolbar__title-wrap">
                  <DynamicsViewTitlePicker
                    views={VIEWS}
                    selectedViewId={selectedViewId}
                    onSelectViewId={(id) => {
                      setSelectedViewId(id);
                      setSelectedRows(new Set());
                    }}
                    onManageViews={() => {}}
                  />
                </div>
                <div className="dynamics-view-toolbar__controls">
                  <button type="button" className="dynamics-view-toolbar__link dynamics-view-toolbar__link--icon">
                    <FilterRegular className="dynamics-view-toolbar__link-icon" aria-hidden="true" />
                    Edit filters
                  </button>
                  <Input
                    className="dynamics-keyword-search"
                    placeholder="Filter by keyword"
                    value={filter}
                    onChange={(_, data) => setFilter(data.value)}
                    contentBefore={<SearchRegular className="dynamics-keyword-search__icon" aria-hidden />}
                    aria-label="Filter by keyword"
                  />
                </div>
              </div>
              <div className="dynamics-grid-card">
                <div ref={scrollRef} className="dynamics-grid-scroll dynamics-grid-scroll--list">
                  <div className="dynamics-grid-scroll__inner">
                    <DataGrid
                      items={items}
                      columns={columns}
                      sortable
                      sortState={sortState}
                      onSortChange={(_, next) => setSortState(next)}
                      resizableColumns
                      columnSizingOptions={columnSizingOptions}
                      onColumnResize={onColumnResize}
                      resizableColumnsOptions={resizableColumnsOptions}
                      selectionMode="multiselect"
                      selectionAppearance="neutral"
                      subtleSelection
                      selectedItems={selectedRows}
                      onSelectionChange={(_, data) => setSelectedRows(data.selectedItems)}
                      size="small"
                      getRowId={(item) => item.contactId}
                      focusMode="composite"
                      aria-label="Contacts"
                    >
                      <DataGridHeader>
                        <DataGridRow selectionCell={{ "aria-label": "Select all rows" }}>
                          {({ renderHeaderCell }) => <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>}
                        </DataGridRow>
                      </DataGridHeader>
                      <DataGridBody>
                        {({ item, rowId }) => (
                          <DataGridRow
                            key={rowId}
                            selectionCell={{ "aria-label": "Select row" }}
                            onDoubleClick={(event) => {
                              event.preventDefault();
                              onOpenContact?.(item.name);
                            }}
                          >
                            {({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}
                          </DataGridRow>
                        )}
                      </DataGridBody>
                    </DataGrid>
                    {items.length === 0 ? (
                      <p className="dynamics-grid-empty dynamics-grid-empty--block">
                        {filter.trim() ? `No contacts match "${filter.trim()}".` : "No contacts in this view."}
                      </p>
                    ) : null}
                    <footer className="dynamics-grid-footer">
                      <span className="dynamics-grid-footer__count">Rows: {items.length}</span>
                      {selectedRows.size > 0 ? (
                        <>
                          <span className="dynamics-grid-footer__divider" aria-hidden="true">
                            |
                          </span>
                          <span className="dynamics-grid-footer__count">{selectedRows.size} selected</span>
                        </>
                      ) : null}
                    </footer>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
