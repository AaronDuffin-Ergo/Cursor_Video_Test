import { useEffect, useState } from "react";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import RecordTimelineAside from "./detailRecord/RecordTimelineAside.jsx";
import DetailRow from "./detailRecord/DetailRow.jsx";
import {
  LookupField,
  ProcessBar,
  RecordCommandBar,
  RecordTitle,
  SummaryField,
  TextField,
  WorkOrderSubgrid,
} from "./recordChrome.jsx";
import {
  assetById,
  deriveTimeline,
  earlierAssetWorkOrders,
  ownerForSite,
  technicians,
} from "./data/corranFieldService.js";

const TABS = [
  { id: "general", label: "General" },
  { id: "assetHistory", label: "Asset History" },
  { id: "timeline", label: "Timeline" },
];

export default function WorkOrderDetail({
  workOrder,
  workOrders,
  onSaveTechnician,
  onBack,
  onOpenSite,
  onOpenAsset,
  onOpenTechnician,
  onOpenDispatcher,
  onOpenWorkOrder,
  onNavigateHome,
  sitemapCollapsed,
  onToggleSitemap,
}) {
  const [tab, setTab] = useState("general");
  const [technician, setTechnician] = useState(workOrder.technician ?? "");
  const owner = ownerForSite(workOrder.site);
  const asset = workOrder.assetId ? assetById(workOrder.assetId) : null;
  const history = earlierAssetWorkOrders(workOrder, workOrders);
  const timeline = deriveTimeline(workOrder);

  useEffect(() => {
    setTechnician(workOrder.technician ?? "");
  }, [workOrder.id, workOrder.technician, workOrder.status]);

  useEffect(() => {
    const reset = () => setTechnician(workOrder.technician ?? "");
    const assign = () => {
      setTab("general");
      window.setTimeout(() => document.getElementById("corran-technician")?.focus(), 0);
    };
    window.addEventListener("corran-refresh", reset);
    window.addEventListener("corran-assign", assign);
    return () => {
      window.removeEventListener("corran-refresh", reset);
      window.removeEventListener("corran-assign", assign);
    };
  }, [workOrder.technician]);

  const save = () => onSaveTechnician(workOrder.id, technician);
  const focusTechnician = () => {
    setTab("general");
    document.getElementById("corran-technician")?.focus();
  };

  return (
    <DynamicsAppShell
      activeNav="workOrders"
      appClassName="mda-new-record mda-detail-record"
      headerVariant="detail"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main mda-record-main">
        <RecordCommandBar
          onBack={onBack}
          backLabel="Back to work orders"
          onSave={save}
          onSaveClose={() => {
            save();
            onBack();
          }}
          onRefresh={() => setTechnician(workOrder.technician ?? "")}
          onAssign={focusTechnician}
        />
        <div className="mda-record-workspace">
          <div className="mda-record-form mda-detail-page-layout">
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="work-order-title">
              <header className="mda-record-header mda-record-header--detail">
                <RecordTitle titleId="work-order-title" recordId={workOrder.id} subtitle={`Work Order · ${workOrder.priority}`} />
                <div className="mda-record-header__summary">
                  <div className="mda-record-header__context">
                    <SummaryField primary={workOrder.priority} caption="Priority" />
                    <SummaryField primary={workOrder.status} caption="Status" testId="record-status" />
                    <SummaryField
                      primary={workOrder.technician || "None"}
                      caption="Technician"
                      showAvatar={Boolean(workOrder.technician)}
                      onOpen={workOrder.technician ? () => onOpenTechnician(workOrder.technician) : undefined}
                    />
                    <SummaryField primary={workOrder.slaDueLabel} caption="SLA Due" />
                  </div>
                </div>
              </header>
              <ProcessBar status={workOrder.status} />
              <div className="mda-tabs mda-tabs--in-summary mda-application-tabs" role="tablist" aria-label="Work order tabs">
                {TABS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    id={`work-order-tab-${item.id}`}
                    aria-selected={tab === item.id}
                    aria-controls="work-order-tab-panel"
                    className={`mda-tab ${tab === item.id ? "mda-tab--active" : ""}`}
                    onClick={() => setTab(item.id)}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </section>

            <div id="work-order-tab-panel" role="tabpanel" aria-labelledby={`work-order-tab-${tab}`}>
              {tab === "general" ? (
                <section className="mda-record-card mda-record-card--form" aria-label="Work order">
                  <div className="mda-detail-columns">
                    <p className="mda-form-section__title mda-form-section__title--first">Work order</p>
                    <TextField label="Work Order ID" value={workOrder.id} />
                    <LookupField label="Site" value={workOrder.site} onOpen={() => onOpenSite(workOrder.site)} />
                    <LookupField
                      label="Asset"
                      value={workOrder.assetId}
                      onOpen={workOrder.assetId ? () => onOpenAsset(workOrder.assetId) : undefined}
                    />
                    <TextField label="Issue" value={workOrder.issue} />
                    <TextField label="Description" value={workOrder.description} multiline wide />
                    <TextField label="Priority" value={workOrder.priority} />
                    <TextField label="Status" value={workOrder.status} />
                    <DetailRow label="Technician">
                      <select
                        id="corran-technician"
                        className="mda-select"
                        data-testid="technician-select"
                        aria-label="Technician"
                        value={technician}
                        onChange={(event) => setTechnician(event.target.value)}
                      >
                        <option value="">None</option>
                        {technicians.map((person) => (
                          <option key={person.name} value={person.name}>
                            {person.name}
                          </option>
                        ))}
                      </select>
                    </DetailRow>
                    <TextField label="SLA Due" value={workOrder.slaDueLabel} />
                    <LookupField
                      label="Owner"
                      value={owner?.name}
                      avatar
                      onOpen={owner ? () => onOpenDispatcher(owner.name) : undefined}
                    />
                  </div>
                </section>
              ) : null}

              {tab === "assetHistory" ? (
                asset ? (
                  <>
                    <section className="mda-record-card" aria-label="Linked asset">
                      <dl className="corran-asset-summary">
                        <div>
                          <dt>Asset ID</dt>
                          <dd>
                            <button type="button" className="dynamics-grid-link" onClick={() => onOpenAsset(asset.id)}>
                              {asset.id}
                            </button>
                          </dd>
                        </div>
                        <div>
                          <dt>Name</dt>
                          <dd>{asset.name}</dd>
                        </div>
                        <div>
                          <dt>Site</dt>
                          <dd>
                            <button type="button" className="dynamics-grid-link" onClick={() => onOpenSite(asset.site)}>
                              {asset.site}
                            </button>
                          </dd>
                        </div>
                        <div>
                          <dt>Model</dt>
                          <dd>{asset.model}</dd>
                        </div>
                        <div>
                          <dt>Serial Number</dt>
                          <dd>{asset.serialNumber}</dd>
                        </div>
                        <div>
                          <dt>Last Serviced</dt>
                          <dd>{asset.lastServiced}</dd>
                        </div>
                      </dl>
                    </section>
                    <WorkOrderSubgrid
                      title="Earlier work orders"
                      rows={history}
                      onOpenWorkOrder={onOpenWorkOrder}
                      testId="asset-history-link"
                    />
                  </>
                ) : (
                  <section className="mda-record-card mda-application-tab-placeholder" aria-label="Asset history">
                    <h3 className="mda-application-tab-placeholder__title">No linked asset</h3>
                    <p className="mda-application-tab-placeholder__text">This work order is not linked to an asset.</p>
                  </section>
                )
              ) : null}

              {tab === "timeline" ? (
                <RecordTimelineAside
                  activities={timeline}
                  regardingLabel="Work Order"
                  regardingName={workOrder.id}
                  recordMetaLabel={`Record created on ${workOrder.createdOnLabel}`}
                />
              ) : null}
            </div>
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
