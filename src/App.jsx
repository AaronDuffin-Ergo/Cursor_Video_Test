import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { useCallback, useMemo, useRef, useState } from "react";
import { ShellNavigationProvider } from "./shell/ShellNavigationContext.jsx";
import { SITEMAP_AREAS } from "./shell/sitemapAreas.js";
import WorkOrdersGrid from "./WorkOrdersGrid.jsx";
import WorkOrderDetail from "./WorkOrderDetail.jsx";
import AssetsGrid from "./AssetsGrid.jsx";
import AssetDetail from "./AssetDetail.jsx";
import SitesGrid, { SiteDetail } from "./SitesGrid.jsx";
import TechniciansGrid, { TechnicianDetail } from "./TechniciansGrid.jsx";
import DispatcherDetail from "./DispatcherDetail.jsx";
import SettingsPage from "./SettingsPage.jsx";
import {
  APP_NAME,
  applyTechnicianSave,
  assetById,
  assets,
  cloneWorkOrders,
  dispatcherByName,
  siteByName,
  sites,
  technicianByName,
  technicians,
} from "./data/corranFieldService.js";
import "./StudentsGrid.css";
import "./StudentDetailView.css";
import "./corranVisuals.css";

export default function App() {
  const [workOrders, setWorkOrders] = useState(() => cloneWorkOrders());
  const [view, setView] = useState({ type: "workOrders" });
  const [areaId, setAreaId] = useState("service");
  const [backStack, setBackStack] = useState([]);
  const [recent, setRecent] = useState([]);
  const [sitemapCollapsed, setSitemapCollapsed] = useState(false);
  const [workOrderViewId, setWorkOrderViewId] = useState("active");
  const [showChart, setShowChart] = useState(false);
  const viewRef = useRef(view);
  const workOrdersRef = useRef(workOrders);
  viewRef.current = view;
  workOrdersRef.current = workOrders;

  const open = useCallback((next, entry) => {
    setBackStack((stack) => [...stack, viewRef.current]);
    setView(next);
    setAreaId(next.type === "settings" ? "settings" : "service");
    if (entry) {
      setRecent((items) => [entry, ...items.filter((item) => item.id !== entry.id)].slice(0, 8));
    }
  }, []);

  const go = useCallback((next, area = "service") => {
    setBackStack([]);
    setView(next);
    setAreaId(area);
  }, []);

  const goBack = useCallback(() => {
    setBackStack((stack) => {
      if (stack.length === 0) {
        setView({ type: "workOrders" });
        setAreaId("service");
        return stack;
      }
      const previous = stack[stack.length - 1];
      setView(previous);
      setAreaId(previous.type === "settings" ? "settings" : "service");
      return stack.slice(0, -1);
    });
  }, []);

  const goWorkOrders = useCallback(
    (resetView = false) => {
      if (resetView) setWorkOrderViewId("active");
      go({ type: "workOrders" });
    },
    [go],
  );

  const goSettings = useCallback(() => go({ type: "settings" }, "settings"), [go]);

  const openWorkOrder = useCallback(
    (id) => {
      const row = workOrdersRef.current.find((item) => item.id === id);
      if (!row) return;
      open({ type: "workOrder", id }, { id: `workOrder:${id}`, label: id, detail: row.issue });
    },
    [open],
  );
  const openAsset = useCallback(
    (id) => {
      const asset = assetById(id);
      if (!asset) return;
      open({ type: "asset", id }, { id: `asset:${id}`, label: id, detail: asset.name });
    },
    [open],
  );
  const openSite = useCallback(
    (name) => {
      if (!siteByName(name)) return;
      open({ type: "site", name }, { id: `site:${name}`, label: name, detail: "Site" });
    },
    [open],
  );
  const openTechnician = useCallback(
    (name) => {
      if (!technicianByName(name)) return;
      open({ type: "technician", name }, { id: `technician:${name}`, label: name, detail: "Technician" });
    },
    [open],
  );
  const openDispatcher = useCallback(
    (name) => {
      if (!dispatcherByName(name)) return;
      open({ type: "dispatcher", name }, { id: `dispatcher:${name}`, label: name, detail: "Dispatcher" });
    },
    [open],
  );

  const openRecent = useCallback(
    (id) => {
      const sep = id.indexOf(":");
      const kind = id.slice(0, sep);
      const key = id.slice(sep + 1);
      if (kind === "workOrder") openWorkOrder(key);
      else if (kind === "asset") openAsset(key);
      else if (kind === "site") openSite(key);
      else if (kind === "technician") openTechnician(key);
      else if (kind === "dispatcher") openDispatcher(key);
    },
    [openAsset, openDispatcher, openSite, openTechnician, openWorkOrder],
  );

  const saveTechnician = useCallback((id, technicianName) => {
    setWorkOrders((current) => current.map((row) => (row.id === id ? applyTechnicianSave(row, technicianName) : row)));
  }, []);

  const shellNavigation = useMemo(
    () => ({
      appId: "corran",
      appLabel: APP_NAME,
      areas: SITEMAP_AREAS,
      areaId,
      onSelectApp: () => goWorkOrders(true),
      onSelectArea: (nextArea) => {
        if (nextArea === "settings") goSettings();
        else goWorkOrders(true);
      },
      onNavigateItem: (itemId) => {
        if (itemId === "assets") go({ type: "assets" });
        else if (itemId === "sites") go({ type: "sites" });
        else if (itemId === "technicians") go({ type: "technicians" });
        else goWorkOrders(true);
      },
      recentItems: recent,
      onOpenRecent: openRecent,
      pinnedItems: [{ id: "workOrders", label: "Work Orders", detail: "Active Work Orders" }],
      onOpenPinned: () => goWorkOrders(true),
      onNavigateSettings: goSettings,
      onHeaderRefresh: () => window.dispatchEvent(new Event("corran-refresh")),
      onHeaderSearch: () => {
        const node = document.getElementById("corran-keyword-filter");
        const input = node?.tagName === "INPUT" ? node : node?.querySelector("input");
        if (input) {
          input.focus();
          return;
        }
        go({ type: "workOrders" });
      },
      onQuickCreate: () => {
        if (viewRef.current.type === "workOrder") {
          window.dispatchEvent(new Event("corran-assign"));
          return;
        }
        go({ type: "workOrders" });
      },
    }),
    [areaId, go, goSettings, goWorkOrders, openRecent, recent],
  );

  const nav = {
    onNavigateHome: () => goWorkOrders(true),
    sitemapCollapsed,
    onToggleSitemap: () => setSitemapCollapsed((value) => !value),
  };

  const workOrder = view.type === "workOrder" ? workOrders.find((row) => row.id === view.id) : null;
  const asset = view.type === "asset" ? assetById(view.id) : null;
  const site = view.type === "site" ? siteByName(view.name) : null;
  const technician = view.type === "technician" ? technicianByName(view.name) : null;
  const dispatcher = view.type === "dispatcher" ? dispatcherByName(view.name) : null;

  let screen = (
    <WorkOrdersGrid
      workOrders={workOrders}
      selectedViewId={workOrderViewId}
      onSelectViewId={setWorkOrderViewId}
      showChart={showChart}
      onToggleChart={() => setShowChart((value) => !value)}
      onOpenWorkOrder={openWorkOrder}
      onOpenSite={openSite}
      onOpenTechnician={openTechnician}
      onOpenDispatcher={openDispatcher}
      {...nav}
    />
  );

  if (workOrder) {
    screen = (
      <WorkOrderDetail
        key={workOrder.id}
        workOrder={workOrder}
        workOrders={workOrders}
        onSaveTechnician={saveTechnician}
        onBack={goBack}
        onOpenSite={openSite}
        onOpenAsset={openAsset}
        onOpenTechnician={openTechnician}
        onOpenDispatcher={openDispatcher}
        onOpenWorkOrder={openWorkOrder}
        {...nav}
      />
    );
  } else if (asset) {
    screen = (
      <AssetDetail
        key={asset.id}
        asset={asset}
        workOrders={workOrders}
        onBack={goBack}
        onOpenSite={openSite}
        onOpenWorkOrder={openWorkOrder}
        {...nav}
      />
    );
  } else if (site) {
    screen = (
      <SiteDetail
        key={site.name}
        site={site}
        workOrders={workOrders}
        onBack={goBack}
        onOpenWorkOrder={openWorkOrder}
        {...nav}
      />
    );
  } else if (technician) {
    screen = (
      <TechnicianDetail
        key={technician.name}
        technician={technician}
        workOrders={workOrders}
        onBack={goBack}
        onOpenWorkOrder={openWorkOrder}
        {...nav}
      />
    );
  } else if (dispatcher) {
    screen = (
      <DispatcherDetail
        key={dispatcher.name}
        dispatcher={dispatcher}
        workOrders={workOrders}
        onBack={goBack}
        onOpenWorkOrder={openWorkOrder}
        {...nav}
      />
    );
  } else if (view.type === "settings") {
    screen = <SettingsPage onBack={goBack} {...nav} />;
  } else if (view.type === "assets") {
    screen = <AssetsGrid assets={assets} onOpenAsset={openAsset} onOpenSite={openSite} {...nav} />;
  } else if (view.type === "sites") {
    screen = <SitesGrid sites={sites} onOpenSite={openSite} {...nav} />;
  } else if (view.type === "technicians") {
    screen = <TechniciansGrid technicians={technicians} workOrders={workOrders} onOpenTechnician={openTechnician} {...nav} />;
  }

  return (
    <FluentProvider theme={webLightTheme}>
      <ShellNavigationProvider value={shellNavigation}>{screen}</ShellNavigationProvider>
    </FluentProvider>
  );
}
