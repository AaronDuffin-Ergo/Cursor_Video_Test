/** Sample data for Corrán Field Service. Swap this file to retarget the prototype. */

export const APP_NAME = "Corrán Field Service";
export const DEMO_NOW = new Date(2026, 11, 7, 9, 30, 0);
export const DEMO_CLOCK_LABEL = "7 Dec 2026, 09:30";

const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
const PLANNED_MAINTENANCE = /\b(annual|quarterly|inspection|test)\b/i;

function at(month, day, hour = 9, minute = 0) {
  return new Date(2026, month - 1, day, hour, minute, 0, 0);
}

export const sites = [
  { name: "Dundrum Office Park, Block C", location: "Dublin 14", type: "Office", depot: "Dublin", contract: "Gold" },
  { name: "Liffey Tech Campus", location: "Dublin 2", type: "Office", depot: "Dublin", contract: "Gold" },
  { name: "St. Brigid\u2019s NS", location: "Naas, Co. Kildare", type: "School", depot: "Dublin", contract: "Silver" },
  { name: "Clontarf Leisure Centre", location: "Dublin 3", type: "Leisure", depot: "Dublin", contract: "Silver" },
  { name: "Mahon Retail Unit 14", location: "Cork", type: "Retail", depot: "Cork", contract: "Silver" },
  { name: "Ballincollig Family Clinic", location: "Cork", type: "Healthcare", depot: "Cork", contract: "Platinum" },
  { name: "Harbour House", location: "Galway", type: "Office", depot: "Galway", contract: "Gold" },
  { name: "Salthill Business Park", location: "Galway", type: "Office", depot: "Galway", contract: "Silver" },
];

export const technicians = [
  { name: "Declan Murphy", depot: "Dublin", skills: "Heating and cooling" },
  { name: "Ciara Byrne", depot: "Dublin", skills: "Fire safety, Emergency lighting" },
  { name: "Tom\u00e1s Walsh", depot: "Dublin", skills: "Electrical" },
  { name: "Niamh Kelly", depot: "Cork", skills: "Electrical, Fire safety" },
  { name: "Eoin Fitzgerald", depot: "Cork", skills: "Heating and cooling" },
  { name: "S\u00edle Ward", depot: "Galway", skills: "Electrical, Fire safety" },
  { name: "Ronan Doyle", depot: "Galway", skills: "Plumbing, Gas boilers" },
];

export const dispatchers = [
  { name: "Aoife Brennan", depot: "Dublin", owns: "Dublin depot sites" },
  { name: "Conor Hayes", depot: "Cork", owns: "Cork depot sites" },
  { name: "Gr\u00e1inne Lynch", depot: "Galway", owns: "Galway depot sites" },
];

export const assets = [
  {
    id: "AST-3307",
    name: "Commercial gas boiler",
    site: "Harbour House",
    model: "Thermacore CX-90",
    serialNumber: "VL-40915",
    installed: "2016",
    lastServiced: "Sep 2026",
    warranty: "Expired",
  },
  {
    id: "AST-2201",
    name: "Rooftop AC unit",
    site: "Dundrum Office Park, Block C",
    model: "Coolair RT-400",
    serialNumber: "DK-77821",
    installed: "2019",
    lastServiced: "Mar 2026",
    warranty: "Expired",
  },
  {
    id: "AST-1150",
    name: "Fire alarm panel",
    site: "St. Brigid\u2019s NS",
    model: "Sentinel FP-8",
    serialNumber: "FA-11902",
    installed: "2021",
    lastServiced: "Dec 2026",
    warranty: "Under warranty",
  },
  {
    id: "AST-4412",
    name: "Vaccine fridge",
    site: "Ballincollig Family Clinic",
    model: "MediCold V-300",
    serialNumber: "MF-30377",
    installed: "2022",
    lastServiced: "Jun 2026",
    warranty: "Under warranty",
  },
];

function wo(id, site, issue, priority, status, technician, slaDue, slaDueLabel, createdOn, createdOnLabel, assetId = null) {
  return {
    id,
    site,
    issue,
    description: issue,
    priority,
    status,
    technician,
    slaDue,
    slaDueLabel,
    createdOn,
    createdOnLabel,
    assetId,
    assignedOn: technician ? createdOn : null,
  };
}

export const workOrders = [
  wo("WO-09811", "Harbour House", "Boiler not firing, replaced ignition part", "High", "Completed", "Ronan Doyle", at(2, 14, 17), "14 Feb 2026", at(2, 14), "14 Feb 2026", "AST-3307"),
  wo("WO-10052", "Harbour House", "Annual boiler service", "Low", "Completed", "Ronan Doyle", at(9, 30, 17), "30 Sep 2026", at(9, 15), "15 Sep 2026", "AST-3307"),
  wo("WO-10421", "Liffey Tech Campus", "Lighting circuit tripping", "Normal", "Completed", "Tom\u00e1s Walsh", at(11, 23, 17), "23 Nov 2026, 17:00", at(11, 23), "23 Nov 2026"),
  wo("WO-10422", "St. Brigid\u2019s NS", "Annual fire alarm service", "Normal", "Completed", "Ciara Byrne", at(12, 1, 17), "1 Dec 2026, 17:00", at(11, 24), "24 Nov 2026", "AST-1150"),
  wo("WO-10423", "Mahon Retail Unit 14", "Quarterly AC filter change", "Low", "Completed", "Eoin Fitzgerald", at(12, 2, 17), "2 Dec 2026, 17:00", at(11, 25), "25 Nov 2026"),
  wo("WO-10424", "Harbour House", "Low boiler pressure", "High", "Completed", "Ronan Doyle", at(11, 26, 12, 50), "26 Nov 2026, 12:50", at(11, 26), "26 Nov 2026", "AST-3307"),
  wo("WO-10425", "Clontarf Leisure Centre", "Extractor fan noise", "Normal", "Completed", "Declan Murphy", at(11, 27, 19), "27 Nov 2026, 19:00", at(11, 27), "27 Nov 2026"),
  wo("WO-10426", "Ballincollig Family Clinic", "Emergency lighting test", "Low", "In Progress", "Niamh Kelly", at(12, 9, 17), "9 Dec 2026, 17:00", at(11, 28), "28 Nov 2026"),
  wo("WO-10427", "Dundrum Office Park, Block C", "Annual AC service", "Normal", "Assigned", "Declan Murphy", at(12, 10, 17), "10 Dec 2026, 17:00", at(12, 1), "1 Dec 2026", "AST-2201"),
  wo("WO-10428", "Salthill Business Park", "Fire door closer faulty", "Normal", "Assigned", "S\u00edle Ward", at(12, 8, 17), "8 Dec 2026, 17:00", at(12, 1), "1 Dec 2026"),
  wo("WO-10429", "Liffey Tech Campus", "Server room UPS alarm", "High", "In Progress", "Tom\u00e1s Walsh", at(12, 8, 17), "8 Dec 2026, 17:00", at(12, 2), "2 Dec 2026"),
  wo("WO-10430", "Mahon Retail Unit 14", "Electrical inspection", "Normal", "Assigned", "Niamh Kelly", at(12, 10, 17), "10 Dec 2026, 17:00", at(12, 2), "2 Dec 2026"),
  wo("WO-10431", "St. Brigid\u2019s NS", "Emergency lighting fault", "High", "In Progress", "Ciara Byrne", at(12, 8, 17), "8 Dec 2026, 17:00", at(12, 3), "3 Dec 2026"),
  wo("WO-10432", "Clontarf Leisure Centre", "Changing room lights flickering", "Low", "Assigned", "Tom\u00e1s Walsh", at(12, 12, 17), "12 Dec 2026, 17:00", at(12, 3), "3 Dec 2026"),
  wo("WO-10433", "Ballincollig Family Clinic", "Waiting room AC not cooling", "Normal", "Assigned", "Eoin Fitzgerald", at(12, 9, 17), "9 Dec 2026, 17:00", at(12, 4), "4 Dec 2026"),
  wo("WO-10434", "Harbour House", "Quarterly fire alarm test", "Low", "Assigned", "S\u00edle Ward", at(12, 11, 17), "11 Dec 2026, 17:00", at(12, 4), "4 Dec 2026"),
  wo("WO-10435", "Dundrum Office Park, Block C", "No cooling on floor 3", "High", "In Progress", "Declan Murphy", at(12, 7, 13), "7 Dec 2026, 13:00", at(12, 5), "5 Dec 2026", "AST-2201"),
  wo("WO-10436", "Salthill Business Park", "Car park lighting out", "Normal", "Assigned", "S\u00edle Ward", at(12, 9, 17), "9 Dec 2026, 17:00", at(12, 5), "5 Dec 2026"),
  wo("WO-10437", "Liffey Tech Campus", "Fire alarm sounding at random", "Normal", "Unassigned", null, at(12, 9, 17), "9 Dec 2026, 17:00", at(12, 7, 7, 50), "7 Dec 2026, 07:50"),
  wo("WO-10438", "Ballincollig Family Clinic", "Vaccine fridge temperature alarm", "Urgent", "Unassigned", null, at(12, 7, 10, 20), "7 Dec 2026, 10:20", at(12, 7, 8, 20), "7 Dec 2026, 08:20", "AST-4412"),
  wo("WO-10439", "Mahon Retail Unit 14", "Power out on shop floor", "High", "Unassigned", null, at(12, 7, 16, 35), "7 Dec 2026, 16:35", at(12, 7, 8, 35), "7 Dec 2026, 08:35"),
  wo("WO-10440", "Harbour House", "Boiler failure, no heating", "Urgent", "Unassigned", null, at(12, 7, 12, 45), "7 Dec 2026, 12:45", at(12, 7, 8, 45), "7 Dec 2026, 08:45", "AST-3307"),
];

export const WORK_ORDER_VIEWS = [
  { id: "active", label: "Active Work Orders", isDefault: true },
  { id: "unassigned", label: "Unassigned", isDefault: false },
  { id: "slaAtRisk", label: "SLA At Risk", isDefault: false },
  { id: "completed", label: "Completed", isDefault: false },
  { id: "all", label: "All Work Orders", isDefault: false },
];

export const STATUS_ORDER = ["Unassigned", "Assigned", "In Progress", "Completed"];
export const PROCESS_STAGES = ["New", "Assigned", "In Progress", "Completed"];

export function cloneWorkOrders(source = workOrders) {
  return source.map((item) => ({
    ...item,
    slaDue: new Date(item.slaDue.getTime()),
    createdOn: new Date(item.createdOn.getTime()),
    assignedOn: item.assignedOn ? new Date(item.assignedOn.getTime()) : null,
  }));
}

export function isPlannedMaintenance(workOrder) {
  return PLANNED_MAINTENANCE.test(workOrder.issue);
}

export function isFault(workOrder) {
  return !isPlannedMaintenance(workOrder);
}

export function isOpenStatus(status) {
  return status !== "Completed";
}

export function isSlaAtRisk(workOrder, now = DEMO_NOW) {
  const clock = now instanceof Date ? now : DEMO_NOW;
  if (workOrder.technician) return false;
  const delta = workOrder.slaDue.getTime() - clock.getTime();
  return delta >= 0 && delta <= FOUR_HOURS_MS;
}

export function matchesWorkOrderView(viewId, workOrder, now = DEMO_NOW) {
  if (viewId === "active") return isOpenStatus(workOrder.status);
  if (viewId === "unassigned") return workOrder.status === "Unassigned";
  if (viewId === "slaAtRisk") return isSlaAtRisk(workOrder, now);
  if (viewId === "completed") return workOrder.status === "Completed";
  return true;
}

export function countByStatus(rows) {
  const counts = { Unassigned: 0, Assigned: 0, "In Progress": 0, Completed: 0 };
  for (const row of rows) {
    if (counts[row.status] != null) counts[row.status] += 1;
  }
  return counts;
}

export function openJobCount(technicianName, rows) {
  return rows.filter((row) => row.technician === technicianName && isOpenStatus(row.status)).length;
}

export function siteByName(name) {
  return sites.find((site) => site.name === name) ?? null;
}

export function assetById(id) {
  return assets.find((asset) => asset.id === id) ?? null;
}

export function technicianByName(name) {
  return technicians.find((person) => person.name === name) ?? null;
}

export function dispatcherByName(name) {
  return dispatchers.find((person) => person.name === name) ?? null;
}

export function ownerForSite(siteName) {
  const site = siteByName(siteName);
  if (!site) return null;
  return dispatchers.find((person) => person.depot === site.depot) ?? null;
}

export function technicianLabel(workOrder) {
  return workOrder.technician || "None";
}

export function faultsInLast12Months(assetId, rows, now = DEMO_NOW) {
  const start = new Date(now.getTime());
  start.setFullYear(start.getFullYear() - 1);
  return rows.filter(
    (row) => row.assetId === assetId && isFault(row) && row.createdOn >= start && row.createdOn <= now,
  );
}

export function assetShowsWarning(assetId, rows, now = DEMO_NOW) {
  return faultsInLast12Months(assetId, rows, now).length >= 2;
}

export function earlierAssetWorkOrders(workOrder, rows) {
  if (!workOrder?.assetId) return [];
  return rows
    .filter((row) => row.assetId === workOrder.assetId && row.id !== workOrder.id && row.createdOn < workOrder.createdOn)
    .sort((a, b) => a.createdOn - b.createdOn);
}

export function workOrdersForAsset(assetId, rows) {
  return rows.filter((row) => row.assetId === assetId).sort((a, b) => a.createdOn - b.createdOn);
}

export function workOrdersForSite(siteName, rows) {
  return rows.filter((row) => row.site === siteName).sort((a, b) => a.createdOn - b.createdOn);
}

export function workOrdersForTechnician(name, rows) {
  return rows.filter((row) => row.technician === name).sort((a, b) => b.createdOn - a.createdOn);
}

export function workOrdersForOwner(ownerName, rows) {
  return rows.filter((row) => ownerForSite(row.site)?.name === ownerName).sort((a, b) => b.createdOn - a.createdOn);
}

export function processStageIndex(status) {
  if (status === "Assigned") return 1;
  if (status === "In Progress") return 2;
  if (status === "Completed") return 3;
  return 0;
}

export function deriveTimeline(workOrder) {
  const owner = ownerForSite(workOrder.site);
  const actor = owner?.name ?? "Dispatcher";
  const notes = [
    {
      id: `${workOrder.id}-created`,
      at: workOrder.createdOn,
      kind: "autoPost",
      title: "Work order created",
      summary: "Work order logged",
      body: `${workOrder.issue} Priority ${workOrder.priority}.`,
      actor,
      avatarName: actor,
    },
  ];
  if (workOrder.technician) {
    const assignedAt = workOrder.assignedOn ?? workOrder.createdOn;
    notes.push({
      id: `${workOrder.id}-assigned`,
      at: assignedAt,
      kind: "task",
      title: "Assignment",
      summary: `Assigned to ${workOrder.technician}`,
      body: `Technician set to ${workOrder.technician}. Status is ${workOrder.status}.`,
      actor,
      avatarName: actor,
      state: workOrder.status === "Completed" ? "Completed" : "Open",
    });
    if (workOrder.status === "In Progress" || workOrder.status === "Completed") {
      notes.push({
        id: `${workOrder.id}-status`,
        at: new Date(assignedAt.getTime() + 60 * 1000),
        kind: "autoPost",
        title: `Status ${workOrder.status}`,
        summary: workOrder.status,
        body: `Status updated to ${workOrder.status}.`,
        actor,
        avatarName: actor,
      });
    }
  }
  return notes.sort((a, b) => b.at - a.at);
}

export function applyTechnicianSave(workOrder, technicianName, now = DEMO_NOW) {
  const technician = technicianName || null;
  if (technician === (workOrder.technician || null)) return workOrder;
  const next = { ...workOrder, technician };
  if (!workOrder.technician && technician && workOrder.status === "Unassigned") {
    next.status = "Assigned";
    next.assignedOn = new Date(now.getTime());
  }
  return next;
}
