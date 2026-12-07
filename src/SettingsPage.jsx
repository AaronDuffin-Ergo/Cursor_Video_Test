import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import { RecordCommandBar, RecordTitle, TextField } from "./recordChrome.jsx";
import { APP_NAME, DEMO_CLOCK_LABEL } from "./data/corranFieldService.js";

export default function SettingsPage({ onBack, onNavigateHome, sitemapCollapsed, onToggleSitemap }) {
  return (
    <DynamicsAppShell
      activeNav=""
      appClassName="mda-new-record mda-detail-record"
      headerVariant="list"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main mda-record-main">
        <RecordCommandBar onBack={onBack} backLabel="Back to work orders" />
        <div className="mda-record-workspace">
          <div className="mda-record-form mda-detail-page-layout">
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="settings-title">
              <header className="mda-record-header mda-record-header--detail">
                <RecordTitle titleId="settings-title" recordId="Settings" subtitle={APP_NAME} />
              </header>
            </section>
            <section className="mda-record-card mda-record-card--form" aria-label="Settings">
              <div className="mda-detail-columns">
                <p className="mda-form-section__title mda-form-section__title--first">Prototype</p>
                <TextField label="App name" value={APP_NAME} />
                <TextField label="Demo clock" value={DEMO_CLOCK_LABEL} />
              </div>
            </section>
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
