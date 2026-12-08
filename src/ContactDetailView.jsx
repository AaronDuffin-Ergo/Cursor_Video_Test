import { Avatar, Button as FluentButton, Input as FluentInput } from "@fluentui/react-components";
import {
  ArrowClockwiseRegular,
  ArrowLeftRegular,
  ChevronDownRegular,
  FlowRegular,
  PersonAddRegular,
  SaveRegular,
  ShareRegular,
} from "@fluentui/react-icons";
import { fullName } from "./mockContacts.js";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import "./DynamicsGrid.css";
import "./DynamicsDetail.css";

const disabledCommand = { appearance: "subtle", type: "button", disabled: true, title: "Preview only" };

function show(value) {
  return value ? String(value) : "—";
}

function Field({ label, value, children }) {
  return (
    <div className="mda-detail-row">
      <label className="mda-detail-row__label">
        <span className="mda-detail-row__label-text">{label}</span>
      </label>
      <div className="mda-detail-row__control">
        <div className="mda-detail-row__control-field">
          <span className="mda-detail-row__req" aria-hidden="true" />
          <div className="mda-detail-row__control-inner">
            {children ?? <FluentInput readOnly value={value} className="mda-input" />}
          </div>
        </div>
      </div>
    </div>
  );
}

function SummaryField({ primary, caption, showAvatar = false }) {
  return (
    <div className="mda-record-header__summary-field">
      <div className="mda-record-header__summary-top">
        {showAvatar ? <Avatar name={primary} size={24} color="colorful" /> : null}
        <span className="mda-record-header__summary-strong">{primary || "—"}</span>
      </div>
      <span className="mda-record-header__summary-caption">{caption}</span>
    </div>
  );
}

export default function ContactDetailView({
  contact,
  onBack,
  onOpenAccount,
  hasAccount,
  onNavigateHome,
  sitemapCollapsed = false,
  onToggleSitemap,
}) {
  const name = fullName(contact);
  const canOpenAccount = Boolean(contact.parentAccountName) && hasAccount?.(contact.parentAccountName);

  return (
    <DynamicsAppShell
      activeNav="contacts"
      appClassName="mda-new-record mda-detail-record"
      headerVariant="detail"
      onNavigateHome={onNavigateHome}
      sitemapCollapsed={sitemapCollapsed}
      onToggleSitemap={onToggleSitemap}
    >
      <main className="dynamics-main mda-record-main">
        <div className="mda-record-commandbar" role="toolbar" aria-label="Record commands">
          <FluentButton
            appearance="subtle"
            icon={<ArrowLeftRegular fontSize={16} />}
            onClick={onBack}
            type="button"
            aria-label="Back to contacts"
          />
          <FluentButton {...disabledCommand} icon={<SaveRegular fontSize={16} />}>
            Save
          </FluentButton>
          <FluentButton {...disabledCommand} icon={<SaveRegular fontSize={16} />}>
            Save &amp; Close
          </FluentButton>
          <FluentButton {...disabledCommand} icon={<ArrowClockwiseRegular fontSize={16} />}>
            Refresh
          </FluentButton>
          <FluentButton {...disabledCommand} icon={<PersonAddRegular fontSize={16} />}>
            Assign
          </FluentButton>
          <FluentButton {...disabledCommand} icon={<FlowRegular fontSize={16} />} iconPosition="before">
            <span className="mda-commandbar__flow-label">
              Flow <ChevronDownRegular fontSize={12} />
            </span>
          </FluentButton>
          <span className="mda-record-commandbar__spacer" aria-hidden="true" />
          <FluentButton {...disabledCommand} icon={<ShareRegular fontSize={16} />} iconPosition="before">
            <span className="mda-commandbar__flow-label">
              Share <ChevronDownRegular fontSize={12} />
            </span>
          </FluentButton>
        </div>

        <div className="mda-record-workspace">
          <div className="mda-record-form mda-detail-page-layout">
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="contact-record-title">
              <header className="mda-record-header mda-record-header--detail">
                <div className="mda-record-header__main mda-application-header__main">
                  <Avatar name={name} size={40} color="neutral" />
                  <div>
                    <h2 id="contact-record-title" className="mda-record-header__title mda-record-header__title--primary">
                      <span className="mda-record-header__title-id">{name}</span>
                      <span className="mda-record-header__title-sep"> - </span>
                      <span className="mda-record-header__title-saved">Saved</span>
                    </h2>
                    <p className="mda-record-header__subtitle">Contact · {contact.jobTitle}</p>
                  </div>
                </div>
                <div className="mda-record-header__summary">
                  <div className="mda-record-header__context">
                    <SummaryField primary={contact.jobTitle} caption="Job Title" />
                    <SummaryField primary={contact.parentAccountName} caption="Account" showAvatar />
                    <SummaryField primary={contact.email} caption="Email" />
                    <SummaryField primary={contact.status} caption="Status" />
                  </div>
                </div>
              </header>
            </section>

            <section className="mda-record-card mda-record-card--form" aria-label="Contact details">
              <div className="mda-detail-columns mda-contact-form">
                <p className="mda-form-section__title mda-form-section__title--first">Contact</p>
                <Field label="First Name" value={contact.firstName} />
                <Field label="Last Name" value={contact.lastName} />
                <Field label="Job Title" value={contact.jobTitle} />
                <Field label="Email" value={contact.email} />
                <Field label="Business Phone" value={show(contact.telephone)} />
                <Field label="Mobile Phone" value={show(contact.mobile)} />
                <Field label="Account">
                  {canOpenAccount ? (
                    <button
                      type="button"
                      className="dynamics-grid-link mda-detail-row__lookup"
                      onClick={() => onOpenAccount(contact.parentAccountName)}
                    >
                      {contact.parentAccountName}
                    </button>
                  ) : (
                    <FluentInput readOnly value={show(contact.parentAccountName)} className="mda-input" />
                  )}
                </Field>
                <Field label="Address" value={show(contact.address)} />
                <Field label="City" value={show(contact.city)} />
                <Field label="Status" value={contact.status} />
              </div>
            </section>
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
