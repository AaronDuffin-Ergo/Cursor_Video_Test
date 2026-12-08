# Dynamics template

A clickable Microsoft Dynamics 365 / Power Apps mock you can show to a customer before their own tables exist. It uses sample data only. Open an account, follow the primary contact, and rearrange the account form. Layout edits stay in this browser.

The shell comes from the SUSI Dynamics mock, with the grant screens removed. The app name in the header is **Sample**.

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm start
```

`npm start` builds the app and serves it at:

```text
http://localhost:4317/
```

For live reloading while you edit, use `npm run dev`.

## What you can click through

- **Accounts** — the home view. Active, All, and Inactive views. Open a record for the standard fields, the activity timeline, and the related contacts.
- **Contacts** — people linked to those accounts. Open a contact, then open their account.
- **Layout edit** — on Accounts, choose **Edit columns** to reorder, hide, and add columns. On an account record, choose **Edit form** to rearrange fields, add a field, and move the form, timeline, and related-contacts cards.

Northline Logistics has the sample timeline. Northline Parcel and Lumen Retail are the parent-account examples.

## Make it the next customer's app

1. Change the app label in [`src/shell/sitemapAreas.js`](src/shell/sitemapAreas.js) (`APPS`) and the matching `appLabel` in [`src/App.jsx`](src/App.jsx).
2. Replace the rows in [`src/mockAccounts.js`](src/mockAccounts.js) and [`src/mockContacts.js`](src/mockContacts.js).
3. Copy [`src/AccountsGrid.jsx`](src/AccountsGrid.jsx) and [`src/AccountDetailView.jsx`](src/AccountDetailView.jsx) for each new table, then add the table to the sitemap and to `App.jsx`.

There is no login. Nothing is saved on a server. Layout edits are stored in the browser.
