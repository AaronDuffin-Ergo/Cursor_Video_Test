import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Button,
  DataGrid,
  DataGridBody,
  DataGridCell,
  DataGridHeader,
  DataGridHeaderCell,
  DataGridRow,
  Input,
  createTableColumn,
} from "@fluentui/react-components";
import {
  AddRegular,
  ArrowClockwiseRegular,
  ArrowLeftRegular,
  CheckmarkRegular,
  ChevronDownRegular,
  DataBarVerticalRegular,
  FilterRegular,
  SaveRegular,
  SearchRegular,
  ShareRegular,
} from "@fluentui/react-icons";
import { DynamicsViewTitlePicker, HeaderMenu, useFillResizableColumnSizing } from "./dynamicsListViewHelpers.jsx";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";

export default function EntityGrid({
  activeNav,
  ariaLabel,
  views,
  selectedViewId,
  onSelectViewId,
  columns,
  rows,
  getRowId,
  getSearchText,
  defaultSort,
  emptyNoun,
  chart = null,
  onToggleChart,
  onNavigateHome,
  sitemapCollapsed = false,
  onToggleSitemap,
}) {
  const [filter, setFilter] = useState("");
  const [sortState, setSortState] = useState(defaultSort);
  const [selectedRows, setSelectedRows] = useState(() => new Set());
  const [defaultViewId, setDefaultViewId] = useState(() => views.find((view) => view.isDefault)?.id ?? views[0]?.id);

  useEffect(() => {
    const onRefresh = () => {
      setFilter("");
      setSelectedRows(new Set());
    };
    window.addEventListener("corran-refresh", onRefresh);
    return () => window.removeEventListener("corran-refresh", onRefresh);
  }, []);

  const onMockCommand = useCallback(() => {}, []);
  const handleColumnSort = useCallback((columnId, direction) => {
    setSortState({ sortColumn: columnId, sortDirection: direction });
  }, []);

  const viewOptions = useMemo(
    () => views.map((view) => ({ ...view, isDefault: view.id === defaultViewId })),
    [views, defaultViewId],
  );

  const filteredItems = useMemo(() => {
    const query = filter.trim().toLowerCase();
    if (!query) return rows;
    return rows.filter((row) => getSearchText(row).toLowerCase().includes(query));
  }, [filter, getSearchText, rows]);

  const gridColumns = useMemo(
    () =>
      columns.map((column) =>
        createTableColumn({
          columnId: column.id,
          compare: column.compare,
          renderHeaderCell: () => (
            <HeaderMenu
              columnId={column.id}
              label={column.label}
              sortState={sortState}
              onSort={handleColumnSort}
              onMockCommand={onMockCommand}
            />
          ),
          renderCell: column.renderCell,
        }),
      ),
    [columns, handleColumnSort, onMockCommand, sortState],
  );

  const columnIds = useMemo(() => columns.map((column) => column.id), [columns]);
  const { scrollRef, columnSizingOptions, onColumnResize, resizableColumnsOptions } =
    useFillResizableColumnSizing(columnIds);
  return (
    <DynamicsAppShell
      activeNav={activeNav}
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main">
        <div className="dynamics-main-surface">
          <div className="dynamics-surface-card dynamics-surface-card--command">
            <div className="dynamics-commandbar" role="toolbar" aria-label="Commands">
              <div className="dynamics-commandbar__scroll">
                <Button appearance="subtle" type="button" icon={<ArrowLeftRegular />} aria-label="Back" onClick={onNavigateHome} />
                <Button appearance="subtle" type="button" onClick={() => setDefaultViewId(selectedViewId)}>
                  <span className="dynamics-cmd-btn__inner">
                    <SaveRegular className="dynamics-cmd-btn__icon" />
                    <span>Save As</span>
                  </span>
                </Button>
                <Button appearance="subtle" type="button" onClick={onNavigateHome}>
                  <span className="dynamics-cmd-btn__inner">
                    <AddRegular className="dynamics-cmd-btn__icon dynamics-cmd-btn__icon--add" />
                    <span>New</span>
                    <ChevronDownRegular className="dynamics-cmd-btn__chevron" aria-hidden="true" />
                  </span>
                </Button>
                <Button appearance="subtle" type="button" onClick={() => setDefaultViewId(selectedViewId)}>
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
                  }}
                >
                  <span className="dynamics-cmd-btn__inner">
                    <ArrowClockwiseRegular className="dynamics-cmd-btn__icon" />
                    <span>Refresh All</span>
                  </span>
                </Button>
              </div>
              <div className="dynamics-commandbar__right">
                <Button appearance="subtle" type="button" onClick={onNavigateHome}>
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
            <section className="dynamics-view" aria-label={ariaLabel}>
              <div className="dynamics-view-toolbar">
                <div className="dynamics-view-toolbar__title-wrap">
                  <DynamicsViewTitlePicker
                    views={viewOptions}
                    selectedViewId={selectedViewId}
                    onSelectViewId={(id) => {
                      onSelectViewId(id);
                      setSelectedRows(new Set());
                    }}
                    onManageViews={() => onSelectViewId(defaultViewId)}
                  />
                </div>
                <div className="dynamics-view-toolbar__controls">
                  {onToggleChart ? (
                    <button
                      type="button"
                      className={`dynamics-view-toolbar__link dynamics-view-toolbar__link--icon${chart ? " dynamics-view-toolbar__link--active" : ""}`}
                      aria-pressed={Boolean(chart)}
                      onClick={onToggleChart}
                    >
                      <DataBarVerticalRegular className="dynamics-view-toolbar__link-icon" aria-hidden="true" />
                      Show Chart
                    </button>
                  ) : null}
                  <button type="button" className="dynamics-view-toolbar__link dynamics-view-toolbar__link--icon" onClick={() => setFilter("")}>
                    <FilterRegular className="dynamics-view-toolbar__link-icon" aria-hidden="true" />
                    Edit filters
                  </button>
                  <Input
                    id="corran-keyword-filter"
                    className="dynamics-keyword-search"
                    placeholder="Filter by keyword"
                    value={filter}
                    onChange={(_, data) => setFilter(data.value)}
                    contentBefore={<SearchRegular className="dynamics-keyword-search__icon" aria-hidden />}
                    aria-label="Filter by keyword"
                  />
                </div>
              </div>

              <div className={chart ? "corran-view-split" : undefined}>
                <div className="dynamics-grid-card">
                  <div ref={scrollRef} className="dynamics-grid-scroll dynamics-grid-scroll--list">
                    <div className="dynamics-grid-scroll__inner">
                      <DataGrid
                        items={filteredItems}
                        columns={gridColumns}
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
                        getRowId={getRowId}
                        focusMode="composite"
                        aria-label={ariaLabel}
                      >
                        <DataGridHeader>
                          <DataGridRow selectionCell={{ "aria-label": "Select all rows" }}>
                            {({ renderHeaderCell }) => <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>}
                          </DataGridRow>
                        </DataGridHeader>
                        <DataGridBody>
                          {({ item, rowId }) => (
                            <DataGridRow key={rowId} selectionCell={{ "aria-label": "Select row" }}>
                              {({ renderCell }) => <DataGridCell>{renderCell(item)}</DataGridCell>}
                            </DataGridRow>
                          )}
                        </DataGridBody>
                      </DataGrid>
                      {filteredItems.length === 0 ? (
                        <p className="dynamics-grid-empty dynamics-grid-empty--block">
                          {filter.trim()
                            ? `No ${emptyNoun} match "${filter.trim()}".`
                            : `No ${emptyNoun} in this view.`}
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
                {chart}
              </div>
            </section>
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
