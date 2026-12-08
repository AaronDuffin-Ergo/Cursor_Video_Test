import { Avatar, Input as FluentInput } from "@fluentui/react-components";

const EMPTY_VALUE = "—";

function displayOrEmpty(value) {
  return value ? String(value) : EMPTY_VALUE;
}

function readOnlyField(id, label, section, sectionLabel, getValue, extra = {}) {
  return {
    id,
    label,
    section,
    sectionLabel,
    getDisplayValue: (record) => displayOrEmpty(getValue(record)),
    render: (record) => (
      <FluentInput readOnly value={displayOrEmpty(getValue(record))} className="mda-input" />
    ),
    ...extra,
  };
}

function lookupField(id, label, section, sectionLabel, getValue, getOnOpen, extra = {}) {
  return {
    id,
    label,
    section,
    sectionLabel,
    lockControlType: true,
    getDisplayValue: (record) => displayOrEmpty(getValue(record)),
    render: (record, ctx) => {
      const value = getValue(record);
      if (!value) return <FluentInput readOnly value={EMPTY_VALUE} className="mda-input" />;
      const onOpen = getOnOpen?.(record, ctx);
      return (
        <button
          type="button"
          className="dynamics-grid-link mda-detail-row__lookup"
          onClick={onOpen ?? undefined}
          title={onOpen ? `Open ${value}` : value}
        >
          {value}
        </button>
      );
    },
    ...extra,
  };
}

export const ACCOUNT_DETAIL_FIELDS = [
  readOnlyField("accountName", "Account Name", "account", "Account", (account) => account.accountName, {
    required: true,
  }),
  readOnlyField("accountNumber", "Account Number", "account", "Account", (account) => account.accountNumber),
  readOnlyField("phone", "Main Phone", "account", "Account", (account) => account.phone),
  readOnlyField("mainEmail", "Email", "account", "Account", (account) => account.mainEmail),
  readOnlyField("website", "Website", "account", "Account", (account) => account.website),
  readOnlyField("industry", "Industry", "account", "Account", (account) => account.industry),
  readOnlyField("status", "Status", "account", "Account", (account) => account.status, { required: true }),
  {
    id: "primaryContact",
    label: "Primary Contact",
    section: "relationships",
    sectionLabel: "Relationships",
    lockControlType: true,
    getDisplayValue: (account) => account.primaryContact,
    render: (account, ctx) => {
      if (!account.primaryContact) {
        return <FluentInput readOnly value={EMPTY_VALUE} className="mda-input" />;
      }
      const canOpen = ctx.hasContact?.(account.primaryContact);
      return (
        <div className="mda-detail-row__owner">
          <Avatar name={account.primaryContact} size={20} color="colorful" />
          <button
            type="button"
            className="dynamics-grid-link mda-detail-row__lookup"
            onClick={canOpen ? () => ctx.onOpenContact(account.primaryContact) : undefined}
          >
            {account.primaryContact}
          </button>
        </div>
      );
    },
  },
  lookupField(
    "parentAccount",
    "Parent Account",
    "relationships",
    "Relationships",
    (account) => account.parentAccountName,
    (account, ctx) =>
      account.parentAccountName && ctx.hasAccount?.(account.parentAccountName)
        ? () => ctx.onOpenAccount(account.parentAccountName)
        : null,
  ),
  readOnlyField("address", "Address", "address", "Address", (account) => account.address),
  readOnlyField("city", "City", "address", "Address", (account) => account.city),
  readOnlyField("country", "Country", "address", "Address", (account) => account.country),
];

export const ACCOUNT_DETAIL_FIELD_IDS = ACCOUNT_DETAIL_FIELDS.map((field) => field.id);
