import { useMemo } from "react";
import { Avatar, Button as FluentButton } from "@fluentui/react-components";
import {
  ArrowClockwiseRegular,
  ArrowLeftRegular,
  ChevronDownRegular,
  EditRegular,
  FlowRegular,
  PersonAddRegular,
  SaveRegular,
  ShareRegular,
} from "@fluentui/react-icons";
import RecordTimelineAside from "./detailRecord/RecordTimelineAside.jsx";
import CustomizableCardGrid from "./layoutCustomization/CustomizableCardGrid.jsx";
import CustomizableFieldSection from "./layoutCustomization/CustomizableFieldSection.jsx";
import { ACCOUNT_DETAIL_FIELDS } from "./layoutCustomization/detailFieldConfigs.jsx";
import { useLayoutCustomization } from "./layoutCustomization/LayoutCustomizationContext.jsx";
import RelatedContactsSubgrid from "./RelatedContactsSubgrid.jsx";
import DynamicsAppShell from "./shell/DynamicsAppShell.jsx";
import "./DynamicsGrid.css";
import "./DynamicsDetail.css";

const dateShort = new Intl.DateTimeFormat(undefined, { dateStyle: "medium" });
const disabledCommand = { appearance: "subtle", type: "button", disabled: true, title: "Preview only" };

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

export default function AccountDetailView({
  account,
  onBack,
  onOpenAccount,
  onOpenContact,
  hasAccount,
  hasContact,
  onNavigateHome,
  sitemapCollapsed = false,
  onToggleSitemap,
}) {
  const { toggleEditMode, editMode } = useLayoutCustomization();
  const fieldContext = useMemo(
    () => ({
      hasAccount,
      onOpenAccount,
      hasContact,
      onOpenContact,
    }),
    [hasAccount, hasContact, onOpenAccount, onOpenContact],
  );

  return (
    <DynamicsAppShell
      activeNav="accounts"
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
            aria-label="Back to accounts"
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
          <FluentButton
            appearance="subtle"
            type="button"
            icon={<EditRegular fontSize={16} />}
            onClick={toggleEditMode}
            aria-pressed={editMode}
          >
            {editMode ? "Done editing" : "Edit form"}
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
            <section className="mda-record-card mda-record-card--summary-band" aria-labelledby="account-record-title">
              <header className="mda-record-header mda-record-header--detail">
                <div className="mda-record-header__main mda-application-header__main">
                  <Avatar name={account.accountName} size={40} color="neutral" />
                  <div>
                    <h2 id="account-record-title" className="mda-record-header__title mda-record-header__title--primary">
                      <span className="mda-record-header__title-id">{account.accountName}</span>
                      <span className="mda-record-header__title-sep"> - </span>
                      <span className="mda-record-header__title-saved">Saved</span>
                    </h2>
                    <p className="mda-record-header__subtitle">Account · {account.industry}</p>
                  </div>
                </div>
                <div className="mda-record-header__summary">
                  <div className="mda-record-header__context">
                    <SummaryField primary={account.primaryContact} caption="Primary Contact" showAvatar />
                    <SummaryField primary={account.industry} caption="Industry" />
                    <SummaryField primary={account.city} caption="City" />
                    <SummaryField primary={account.status} caption="Status" />
                  </div>
                </div>
              </header>
            </section>

            <CustomizableCardGrid
              entityKey="account"
              cards={{
                form: {
                  label: "Account details",
                  render: () => (
                    <section className="mda-record-card mda-record-card--form" aria-label="Account details">
                      <CustomizableFieldSection
                        entityKey="account"
                        record={account}
                        fields={ACCOUNT_DETAIL_FIELDS}
                        context={fieldContext}
                      />
                    </section>
                  ),
                },
                timeline: {
                  label: "Timeline",
                  render: () => (
                    <RecordTimelineAside
                      activities={account.timeline}
                      regardingLabel="Account"
                      regardingName={account.accountName}
                      recordMetaLabel={`Record created on ${dateShort.format(account.createdOn)}`}
                    />
                  ),
                },
                rail: {
                  label: "Related contacts",
                  render: () => (
                    <RelatedContactsSubgrid accountName={account.accountName} onOpenContact={onOpenContact} />
                  ),
                },
              }}
            />
          </div>
        </div>
      </main>
    </DynamicsAppShell>
  );
}
