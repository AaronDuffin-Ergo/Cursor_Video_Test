import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import { FaultWarning, LookupField, RecordCommandBar, RecordTitle, TextField, WorkOrderSubgrid } from "./recordChrome.jsx";
import { faultsInLast12Months, workOrdersForAsset } from "./data/corranFieldService.js";

export default function AssetDetail({
  asset,
  workOrders,
  onBack,
  onOpenSite,
  onOpenWorkOrder,
  onNavigateHome,
  sitemapCollapsed,
  onToggleSitemap,
}) {
  const related = workOrdersForAsset(asset.id, workOrders);
  const faults = faultsInLast12Months(asset.id, workOrders);

  return (
    <DynamicsAppShell
      activeNav="assets"
      appClassName="mda-new-record mda-detail-record"
      headerVariant="detail"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main mda-record-main">
        <RecordCommandBar onBack={onBack} backLabel="Back to assets" />
        <div className="mda-record-workspace">
          <div className="mda-record-form mda-detail-page-layout">
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="asset-title">
              <header className="mda-record-header mda-record-header--detail">
                <RecordTitle titleId="asset-title" recordId={asset.id} subtitle={`Asset · ${asset.name}`} />
              </header>
            </section>
            <section className="mda-record-card mda-record-card--form" aria-label="Asset">
              <FaultWarning count={faults.length} assetId={asset.id} />
              <div className="mda-detail-columns">
                <p className="mda-form-section__title mda-form-section__title--first">Asset</p>
                <TextField label="Asset ID" value={asset.id} />
                <TextField label="Name" value={asset.name} />
                <LookupField label="Site" value={asset.site} onOpen={() => onOpenSite(asset.site)} />
                <TextField label="Model" value={asset.model} />
                <TextField label="Serial Number" value={asset.serialNumber} />
                <TextField label="Installed" value={asset.installed} />
                <TextField label="Last Serviced" value={asset.lastServiced} />
                <TextField label="Warranty" value={asset.warranty} />
              </div>
            </section>
            <WorkOrderSubgrid title="Work Orders" rows={related} onOpenWorkOrder={onOpenWorkOrder} />
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
