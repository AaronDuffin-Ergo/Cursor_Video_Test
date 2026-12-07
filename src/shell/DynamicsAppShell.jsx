import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AddSquareRegular,
  ArrowClockwiseRegular,
  CheckmarkRegular,
  ChevronDownRegular,
  ChevronUpDownRegular,
  ClockRegular,
  FilterRegular,
  HomeRegular,
  LineHorizontal3Regular,
  PinRegular,
  QuestionCircleRegular,
  SearchRegular,
  SettingsRegular,
} from "@fluentui/react-icons";
import PowerAppsAppLauncherIcon from "../PowerAppsAppLauncherIcon.jsx";
import { APPS, SITEMAP_AREAS, sitemapItem } from "./sitemapAreas.js";
import { useShellNavigation } from "./ShellNavigationContext.jsx";

function AreaTile({ area }) {
  return (
    <span className="dynamics-area-tile" style={{ background: area.color }} aria-hidden="true">
      {area.label.slice(0, 1)}
    </span>
  );
}

function AppLauncher({ appId, onSelectApp }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="dynamics-app-launcher" ref={rootRef}>
      <button
        type="button"
        className="dynamics-app-header__logo"
        aria-label="App launcher"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <PowerAppsAppLauncherIcon />
      </button>
      {open ? (
        <ul className="dynamics-app-launcher__menu" role="menu" aria-label="Apps">
          {APPS.map((app) => {
            const selected = app.id === appId;
            return (
              <li key={app.id}>
                <button
                  type="button"
                  role="menuitem"
                  className={`dynamics-app-launcher__option${selected ? " dynamics-app-launcher__option--selected" : ""}`}
                  aria-current={selected ? "true" : undefined}
                  onClick={() => {
                    onSelectApp?.(app.id);
                    setOpen(false);
                  }}
                >
                  <span>{app.label}</span>
                  {selected ? <CheckmarkRegular aria-hidden /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}

function AreaSwitcher({ areas, areaId, onSelectArea, collapsed }) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const current = areas.find((area) => area.id === areaId) ?? areas[0];

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="dynamics-area-switcher" ref={rootRef}>
      {open ? (
        <ul className="dynamics-area-switcher__menu" role="listbox" aria-label="Change area">
          {areas.map((area) => {
            const selected = area.id === current.id;
            return (
              <li key={area.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  className={`dynamics-area-switcher__option${selected ? " dynamics-area-switcher__option--selected" : ""}`}
                  onClick={() => {
                    onSelectArea?.(area.id);
                    setOpen(false);
                  }}
                >
                  <AreaTile area={area} />
                  <span className="dynamics-area-switcher__option-label">{area.label}</span>
                  {selected ? <CheckmarkRegular className="dynamics-area-switcher__check" aria-hidden /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
      <button
        type="button"
        className="dynamics-area-switcher__button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={`Change area. Current area: ${current.label}`}
        onClick={() => setOpen((value) => !value)}
      >
        <AreaTile area={current} />
        {collapsed ? null : (
          <>
            <span className="dynamics-area-switcher__label">{current.label}</span>
            <ChevronUpDownRegular className="dynamics-area-switcher__chevron" aria-hidden />
          </>
        )}
      </button>
    </div>
  );
}

function NavFlyout({ label, icon: Icon, items }) {
  const [open, setOpen] = useState(false);
  const [pos, setPos] = useState({ top: 0, left: 0 });
  const rootRef = useRef(null);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    const onPointerDown = (event) => {
      const target = event.target;
      if (rootRef.current?.contains(target) || menuRef.current?.contains(target)) return;
      setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className="corran-flyout" ref={rootRef}>
      <button
        type="button"
        className="dynamics-sitemap__item"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          setPos({ top: rect.top, left: rect.right + 4 });
          setOpen((value) => !value);
        }}
      >
        <Icon className="dynamics-sitemap__icon" />
        <span className="dynamics-sitemap__label">{label}</span>
        <ChevronDownRegular className="dynamics-sitemap__chevron" />
      </button>
      {open
        ? createPortal(
            <ul
              ref={menuRef}
              className="corran-flyout__menu"
              role="menu"
              aria-label={label}
              style={{ top: pos.top, left: pos.left }}
            >
              {items.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    role="menuitem"
                    className="corran-flyout__item"
                    onClick={() => {
                      setOpen(false);
                      item.onSelect?.();
                    }}
                  >
                    <span className="corran-flyout__label">{item.label}</span>
                    {item.detail ? <span className="corran-flyout__detail">{item.detail}</span> : null}
                  </button>
                </li>
              ))}
            </ul>,
            document.body,
          )
        : null}
    </div>
  );
}

export default function DynamicsAppShell({
  activeNav = "",
  appClassName = "",
  headerVariant = "list",
  children,
  onNavigateHome,
  sitemapCollapsed = false,
  onToggleSitemap,
}) {
  const {
    onNavigateItem,
    recentItems = [],
    onOpenRecent,
    pinnedItems = [],
    onOpenPinned,
    onHeaderSearch,
    onHeaderRefresh,
    onNavigateSettings,
    onQuickCreate,
    appId = "corran",
    appLabel = "Corrán Field Service",
    areas = SITEMAP_AREAS,
    areaId = "service",
    onSelectApp,
    onSelectArea,
  } = useShellNavigation();
  const serviceArea = areas.find((area) => area.id === "service") ?? areas[0];
  const appClass = ["dynamics-app", sitemapCollapsed ? "dynamics-app--sitemap-collapsed" : "", appClassName]
    .filter(Boolean)
    .join(" ");

  const navItemClass = (key) =>
    ["dynamics-sitemap__item", activeNav === key ? "dynamics-sitemap__item--active" : ""].filter(Boolean).join(" ");

  const recentMenu = recentItems.length
    ? recentItems.map((item) => ({ ...item, onSelect: () => onOpenRecent?.(item.id) }))
    : [{ id: "workOrders", label: "Work Orders", detail: "No recent records yet", onSelect: () => onNavigateHome?.() }];
  const pinnedMenu = pinnedItems.length
    ? pinnedItems.map((item) => ({ ...item, onSelect: () => onOpenPinned?.(item.id) }))
    : [{ id: "workOrders", label: "Work Orders", detail: "Active Work Orders", onSelect: () => onNavigateHome?.() }];

  return (
    <div className={appClass}>
      <header className="dynamics-app-header" role="banner">
        <div className="dynamics-app-header__brand">
          <AppLauncher appId={appId} onSelectApp={onSelectApp} />
          <span className="dynamics-app-header__product">Power Apps</span>
          <span className="dynamics-app-header__pipe" aria-hidden="true">
            |
          </span>
          <span className="dynamics-app-header__app">{appLabel}</span>
          <span className="corran-prototype-tag">Prototype</span>
          <span className="dynamics-app-header__divider" aria-hidden="true" />
          <span className="dynamics-app-header__env">SANDBOX</span>
        </div>
        <div className="dynamics-app-header__actions">
          <button type="button" className="dynamics-app-header__icon-btn" aria-label="Search" onClick={() => onHeaderSearch?.()}>
            <SearchRegular />
          </button>
          {headerVariant === "detail" ? (
            <>
              <button type="button" className="dynamics-app-header__icon-btn" aria-label="Quick create" onClick={() => onQuickCreate?.()}>
                <AddSquareRegular />
              </button>
              <button type="button" className="dynamics-app-header__icon-btn" aria-label="Filter" onClick={() => onHeaderSearch?.()}>
                <FilterRegular />
              </button>
              <button type="button" className="dynamics-app-header__icon-btn" aria-label="Settings" onClick={() => onNavigateSettings?.()}>
                <SettingsRegular />
              </button>
              <button type="button" className="dynamics-app-header__icon-btn" aria-label="Help" onClick={() => onNavigateSettings?.()}>
                <QuestionCircleRegular />
              </button>
            </>
          ) : (
            <>
              <button type="button" className="dynamics-app-header__icon-btn" aria-label="Refresh" onClick={() => onHeaderRefresh?.()}>
                <ArrowClockwiseRegular />
              </button>
              <button type="button" className="dynamics-app-header__icon-btn" aria-label="Settings" onClick={() => onNavigateSettings?.()}>
                <SettingsRegular />
              </button>
            </>
          )}
          <button type="button" className="dynamics-app-header__user" aria-label="Account" onClick={() => onNavigateSettings?.()}>
            AD
          </button>
        </div>
      </header>

      <div className="dynamics-app-body">
        <nav
          className={`dynamics-sitemap mda-sitemap ${sitemapCollapsed ? "dynamics-sitemap--collapsed" : ""}`}
          aria-label="Site map"
        >
          <div className="dynamics-sitemap__scroll">
            <button
              type="button"
              className="dynamics-sitemap__toggle"
              onClick={onToggleSitemap}
              aria-label={sitemapCollapsed ? "Expand site map" : "Collapse site map"}
              aria-expanded={!sitemapCollapsed}
            >
              <LineHorizontal3Regular className="dynamics-sitemap__toggle-icon" />
            </button>
            <ul className="dynamics-sitemap__list dynamics-sitemap__list--pinned">
              <li>
                <button type="button" className={navItemClass("home")} onClick={() => onNavigateHome?.()}>
                  <HomeRegular className="dynamics-sitemap__icon" />
                  <span className="dynamics-sitemap__label">Home</span>
                </button>
              </li>
              <li>
                <NavFlyout label="Recent" icon={ClockRegular} items={recentMenu} />
              </li>
              <li>
                <NavFlyout label="Pinned" icon={PinRegular} items={pinnedMenu} />
              </li>
            </ul>

            {serviceArea.groups.map((group) => (
              <section key={`${serviceArea.id}-${group.label}`} aria-label={group.label}>
                {group.label ? <p className="mda-sitemap__group-label">{group.label}</p> : null}
                <ul className="dynamics-sitemap__list dynamics-sitemap__list--section">
                  {group.items.map((itemId) => {
                    const item = sitemapItem(itemId);
                    const Icon = item.Icon;
                    return (
                      <li key={itemId}>
                        <button
                          type="button"
                          className={navItemClass(itemId)}
                          onClick={() => onNavigateItem?.(itemId)}
                          title={item.label}
                        >
                          <Icon className="dynamics-sitemap__icon" />
                          <span className="dynamics-sitemap__label">{item.label}</span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </section>
            ))}
          </div>
          <AreaSwitcher areas={areas} areaId={areaId} onSelectArea={onSelectArea} collapsed={sitemapCollapsed} />
        </nav>

        {children}
      </div>
    </div>
  );
}
