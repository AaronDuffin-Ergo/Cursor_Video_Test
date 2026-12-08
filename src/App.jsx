import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { useCallback, useEffect, useMemo, useState } from "react";
import AccountDetailView from "./AccountDetailView.jsx";
import AccountsGrid from "./AccountsGrid.jsx";
import ContactDetailView from "./ContactDetailView.jsx";
import ContactsGrid from "./ContactsGrid.jsx";
import { LayoutCustomizationProvider } from "./layoutCustomization/LayoutCustomizationContext.jsx";
import { mockAccounts } from "./mockAccounts.js";
import { fullName, mockContacts } from "./mockContacts.js";
import { ShellNavigationProvider } from "./shell/ShellNavigationContext.jsx";
import { SITEMAP_AREAS } from "./shell/sitemapAreas.js";

export default function App() {
  const [accounts] = useState(() => [...mockAccounts]);
  const [contacts] = useState(() => [...mockContacts]);
  const [view, setView] = useState({ type: "accounts" });
  const [areaId, setAreaId] = useState("customers");
  const [sitemapCollapsed, setSitemapCollapsed] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(max-width: 720px)").matches) setSitemapCollapsed(true);
  }, []);

  const toggleSitemap = useCallback(() => {
    setSitemapCollapsed((prev) => !prev);
  }, []);

  const detailContact = useMemo(() => {
    if (view.type !== "contactDetail") return null;
    return contacts.find((contact) => fullName(contact) === view.contactName) ?? null;
  }, [contacts, view]);

  const detailAccount = useMemo(() => {
    if (view.type !== "accountDetail") return null;
    return accounts.find((account) => account.accountName === view.accountName) ?? null;
  }, [accounts, view]);

  const goAccounts = useCallback(() => setView({ type: "accounts" }), []);
  const goContacts = useCallback(() => setView({ type: "contacts" }), []);

  const openAccount = useCallback((accountName, source = {}) => {
    setView({
      type: "accountDetail",
      accountName,
      fromContact: source.fromContact || "",
    });
  }, []);

  const openContact = useCallback((contactName, source = {}) => {
    setView({
      type: "contactDetail",
      contactName,
      fromAccount: source.fromAccount || "",
    });
  }, []);

  const hasAccount = useCallback(
    (accountName) => accounts.some((account) => account.accountName === accountName),
    [accounts],
  );
  const hasContact = useCallback(
    (contactName) => contacts.some((contact) => fullName(contact) === contactName),
    [contacts],
  );

  const shellNavigation = useMemo(
    () => ({
      onNavigateAccounts: goAccounts,
      onNavigateContacts: goContacts,
      appId: "sample",
      appLabel: "Sample",
      areas: SITEMAP_AREAS,
      areaId,
      onSelectApp: () => {
        setAreaId("customers");
        setView({ type: "accounts" });
      },
      onSelectArea: setAreaId,
    }),
    [areaId, goAccounts, goContacts],
  );

  const nav = {
    onNavigateHome: goAccounts,
    sitemapCollapsed,
    onToggleSitemap: toggleSitemap,
  };

  let screen = <AccountsGrid accounts={accounts} onOpenAccount={(name) => openAccount(name)} {...nav} />;
  if (detailContact) {
    screen = (
      <ContactDetailView
        key={detailContact.contactId}
        contact={detailContact}
        onBack={view.fromAccount ? () => openAccount(view.fromAccount) : goContacts}
        onOpenAccount={(accountName) => openAccount(accountName, { fromContact: fullName(detailContact) })}
        hasAccount={hasAccount}
        {...nav}
      />
    );
  } else if (detailAccount) {
    screen = (
      <AccountDetailView
        key={detailAccount.accountId}
        account={detailAccount}
        onBack={view.fromContact ? () => openContact(view.fromContact) : goAccounts}
        onOpenAccount={(accountName) => openAccount(accountName)}
        onOpenContact={(contactName) => openContact(contactName, { fromAccount: detailAccount.accountName })}
        hasAccount={hasAccount}
        hasContact={hasContact}
        {...nav}
      />
    );
  } else if (view.type === "contacts") {
    screen = <ContactsGrid contacts={contacts} onOpenContact={(name) => openContact(name)} {...nav} />;
  }

  return (
    <FluentProvider theme={webLightTheme}>
      <ShellNavigationProvider value={shellNavigation}>
        <LayoutCustomizationProvider
          isRecordDetailView={view.type === "accountDetail"}
          isListView={view.type === "accounts"}
        >
          {screen}
        </LayoutCustomizationProvider>
      </ShellNavigationProvider>
    </FluentProvider>
  );
}
