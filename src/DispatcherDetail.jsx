import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import { RecordCommandBar, RecordTitle, TextField, WorkOrderSubgrid } from "./recordChrome.jsx";
import { workOrdersForOwner } from "./data/corranFieldService.js";

export default function DispatcherDetail({
  dispatcher,
  workOrders,
  onBack,
  onOpenWorkOrder,
  onNavigateHome,
  sitemapCollapsed,
  onToggleSitemap,
}) {
  const related = workOrdersForOwner(dispatcher.name, workOrders);
  return (
    <DynamicsAppShell
      activeNav=""
      appClassName="mda-new-record mda-detail-record"
      headerVariant="detail"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main mda-record-main">
        <RecordCommandBar onBack={onBack} backLabel="Back" />
        <div className="mda-record-workspace">
          <div className="mda-record-form mda-detail-page-layout">
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="dispatcher-title">
              <header className="mda-record-header mda-record-header--detail">
                <RecordTitle titleId="dispatcher-title" recordId={dispatcher.name} subtitle="Dispatcher" />
              </header>
            </section>
            <section className="mda-record-card mda-record-card--form" aria-label="Dispatcher">
              <div className="mda-detail-columns">
                <p className="mda-form-section__title mda-form-section__title--first">Dispatcher</p>
                <TextField label="Name" value={dispatcher.name} />
                <TextField label="Depot" value={dispatcher.depot} />
                <TextField label="Owns work orders for" value={dispatcher.owns} />
              </div>
            </section>
            <WorkOrderSubgrid title="Work Orders" rows={related} onOpenWorkOrder={onOpenWorkOrder} />
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
