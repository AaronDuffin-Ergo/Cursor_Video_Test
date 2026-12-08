import { useCallback, useMemo, useState } from "react";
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
} from "@fluentui/react-components";
import {
  AddRegular,
  ArrowClockwiseRegular,
  ArrowLeftRegular,
  CheckmarkRegular,
  ChevronDownRegular,
  ColumnTripleEditRegular,
  FilterRegular,
  SaveRegular,
  SearchRegular,
  ShareRegular,
} from "@fluentui/react-icons";
import { DynamicsViewTitlePicker, useFillResizableColumnSizing } from "./dynamicsListViewHelpers.jsx";
import GridColumnEditToolbar from "./layoutCustomization/GridColumnEditToolbar.jsx";
import GridHeaderDnD from "./layoutCustomization/GridHeaderDnD.jsx";
import { ACCOUNT_DETAIL_FIELD_IDS } from "./layoutCustomization/detailFieldConfigs.jsx";
import { useLayoutCustomization } from "./layoutCustomization/LayoutCustomizationContext.jsx";
import useCustomizableGridColumns from "./layoutCustomization/useCustomizableGridColumns.jsx";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import "./DynamicsGrid.css";

const ACCOUNT_COLUMN_IDS = ["accountName", "phone", "mainEmail", "industry", "primaryContact", "city", "status"];

const ACCOUNT_VIEWS = [
  { id: "active", label: "Active Accounts", isDefault: true, filter: (account) => account.status === "Active" },
  { id: "all", label: "All Accounts", isDefault: false, filter: () => true },
  { id: "inactive", label: "Inactive Accounts", isDefault: false, filter: (account) => account.status === "Inactive" },
];

function textCell(value) {
  const text = value === undefined || value === null || value === "" ? "—" : String(value);
  return (
    <TableCellLayout truncate title={text}>
      {text}
    </TableCellLayout>
  );
}

function compareText(getValue) {
  return (a, b) => String(getValue(a) ?? "").localeCompare(String(getValue(b) ?? ""));
}

export default function AccountsGrid({
  accounts,
  onOpenAccount,
  onNavigateHome,
  sitemapCollapsed = false,
  onToggleSitemap,
}) {
  const [filter, setFilter] = useState("");
  const [sortState, setSortState] = useState({ sortColumn: "accountName", sortDirection: "ascending" });
  const [selectedRows, setSelectedRows] = useState(() => new Set());
  const [selectedViewId, setSelectedViewId] = useState(ACCOUNT_VIEWS[0].id);

  const onMockCommand = useCallback(() => {}, []);

  const handleColumnSort = useCallback((columnId, direction) => {
    setSortState({ sortColumn: columnId, sortDirection: direction });
  }, []);

  const filteredItems = useMemo(() => {
    const view = ACCOUNT_VIEWS.find((item) => item.id === selectedViewId) ?? ACCOUNT_VIEWS[0];
    const query = filter.trim().toLowerCase();
    return accounts.filter(view.filter).filter((row) => {
      if (!query) return true;
      return [
        row.accountName,
        row.accountNumber,
        row.phone,
        row.mainEmail,
        row.website,
        row.industry,
        row.primaryContact,
        row.parentAccountName,
        row.city,
        row.country,
        row.status,
      ].some((value) => String(value ?? "").toLowerCase().includes(query));
    });
  }, [accounts, filter, selectedViewId]);

  const { toggleEditMode, gridEditMode } = useLayoutCustomization();

  const columnDefs = useMemo(
    () => ({
      accountName: {
        label: "Account Name",
        compare: compareText((row) => row.accountName),
        renderCell: (item) => (
          <button
            type="button"
            className="dynamics-grid-link"
            onClick={(event) => {
              event.stopPropagation();
              onOpenAccount?.(item.accountName);
            }}
            aria-label={`Open account ${item.accountName}`}
          >
            {item.accountName}
          </button>
        ),
      },
      accountNumber: {
        label: "Account Number",
        compare: compareText((row) => row.accountNumber),
        renderCell: (item) => textCell(item.accountNumber),
      },
      phone: {
        label: "Main Phone",
        compare: compareText((row) => row.phone),
        renderCell: (item) => textCell(item.phone),
      },
      mainEmail: {
        label: "Email",
        compare: compareText((row) => row.mainEmail),
        renderCell: (item) => textCell(item.mainEmail),
      },
      website: {
        label: "Website",
        compare: compareText((row) => row.website),
        renderCell: (item) => textCell(item.website),
      },
      industry: {
        label: "Industry",
        compare: compareText((row) => row.industry),
        renderCell: (item) => textCell(item.industry),
      },
      primaryContact: {
        label: "Primary Contact",
        compare: compareText((row) => row.primaryContact),
        renderCell: (item) => textCell(item.primaryContact),
      },
      parentAccountName: {
        label: "Parent Account",
        compare: compareText((row) => row.parentAccountName),
        renderCell: (item) => textCell(item.parentAccountName),
      },
      city: {
        label: "City",
        compare: compareText((row) => row.city),
        renderCell: (item) => textCell(item.city),
      },
      country: {
        label: "Country",
        compare: compareText((row) => row.country),
        renderCell: (item) => textCell(item.country),
      },
      status: {
        label: "Status",
        compare: compareText((row) => row.status),
        renderCell: (item) => textCell(item.status),
      },
    }),
    [onOpenAccount],
  );

  const { columns, visibleColumnIds, addableColumns, handleColumnDragEnd, handleAddColumn, handleResetGridLayout } =
    useCustomizableGridColumns({
      entityKey: "account",
      defaultColumnIds: ACCOUNT_COLUMN_IDS,
      detailFieldIds: ACCOUNT_DETAIL_FIELD_IDS,
      columnDefs,
      sortState,
      onSort: handleColumnSort,
      onMockCommand,
    });

  const { scrollRef, columnSizingOptions, onColumnResize, resizableColumnsOptions } =
    useFillResizableColumnSizing(visibleColumnIds);

  return (
    <DynamicsAppShell
      activeNav="accounts"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main">
        <div className="dynamics-main-surface">
          <div className="dynamics-surface-card dynamics-surface-card--command">
            <div className="dynamics-commandbar" role="toolbar" aria-label="Commands">
              <div className="dynamics-commandbar__scroll">
                <Button appearance="subtle" type="button" icon={<ArrowLeftRegular />} aria-label="Back" onClick={onMockCommand} />
                <Button appearance="subtle" type="button" onClick={onMockCommand}>
                  <span className="dynamics-cmd-btn__inner">
                    <SaveRegular className="dynamics-cmd-btn__icon" />
                    <span>Save As</span>
                  </span>
                </Button>
                <Button appearance="subtle" type="button" onClick={onMockCommand}>
                  <span className="dynamics-cmd-btn__inner">
                    <AddRegular className="dynamics-cmd-btn__icon dynamics-cmd-btn__icon--add" />
                    <span>New</span>
                    <ChevronDownRegular className="dynamics-cmd-btn__chevron" aria-hidden="true" />
                  </span>
                </Button>
                <Button appearance="subtle" type="button" onClick={onMockCommand}>
                  <span className="dynamics-cmd-btn__inner">
                    <CheckmarkRegular className="dynamics-cmd-btn__icon" />
                    <span>Set As Default</span>
                  </span>
                </Button>
                <Button
                  appearance="subtle"
                  type="button"
                  onClick={() => {
                    setFilter("");
                    setSelectedRows(new Set());
                    setSelectedViewId(ACCOUNT_VIEWS[0].id);
                  }}
                >
                  <span className="dynamics-cmd-btn__inner">
                    <ArrowClockwiseRegular className="dynamics-cmd-btn__icon" />
                    <span>Refresh All</span>
                  </span>
                </Button>
              </div>
              <div className="dynamics-commandbar__right">
                <Button appearance="subtle" type="button" onClick={onMockCommand}>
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
            <section className="dynamics-view" aria-label="Accounts view">
              <div className="dynamics-view-toolbar">
                <div className="dynamics-view-toolbar__title-wrap">
                  <DynamicsViewTitlePicker
                    views={ACCOUNT_VIEWS}
                    selectedViewId={selectedViewId}
                    onSelectViewId={(id) => {
                      setSelectedViewId(id);
                      setSelectedRows(new Set());
                    }}
                    onManageViews={onMockCommand}
                  />
                </div>
                <div className="dynamics-view-toolbar__controls">
                  <button
                    type="button"
                    className={`dynamics-view-toolbar__link dynamics-view-toolbar__link--icon${gridEditMode ? " dynamics-view-toolbar__link--active" : ""}`}
                    onClick={toggleEditMode}
                    aria-pressed={gridEditMode}
                  >
                    <ColumnTripleEditRegular className="dynamics-view-toolbar__link-icon" aria-hidden="true" />
                    {gridEditMode ? "Done editing columns" : "Edit columns"}
                  </button>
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
                {gridEditMode ? (
                  <GridColumnEditToolbar
                    addableColumns={addableColumns}
                    onAddColumn={handleAddColumn}
                    onReset={handleResetGridLayout}
                  />
                ) : null}
                <div ref={scrollRef} className="dynamics-grid-scroll dynamics-grid-scroll--list">
                  <div className="dynamics-grid-scroll__inner">
                    <DataGrid
                      items={filteredItems}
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
                      getRowId={(item) => item.accountId}
                      focusMode="composite"
                      aria-label="Accounts"
                    >
                      <DataGridHeader>
                        <GridHeaderDnD gridEditMode={gridEditMode} sortableIds={visibleColumnIds} onDragEnd={handleColumnDragEnd}>
                          <DataGridRow selectionCell={{ "aria-label": "Select all rows" }}>
                            {({ renderHeaderCell }) => <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>}
                          </DataGridRow>
                        </GridHeaderDnD>
                      </DataGridHeader>
                      <DataGridBody>
                        {({ item, rowId }) => (
                          <DataGridRow
                            key={rowId}
                            selectionCell={{ "aria-label": "Select row" }}
                            onDoubleClick={(event) => {
                              event.preventDefault();
                              onOpenAccount?.(item.accountName);
                            }}
                          >
                            {({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}
                          </DataGridRow>
                        )}
                      </DataGridBody>
                    </DataGrid>
                    {filteredItems.length === 0 ? (
                      <p className="dynamics-grid-empty dynamics-grid-empty--block">
                        {filter.trim() ? `No accounts match "${filter.trim()}".` : "No accounts in this view."}
                      </p>
                    ) : null}
                    <footer className="dynamics-grid-footer">
                      <span className="dynamics-grid-footer__count">Rows: {filteredItems.length}</span>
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
