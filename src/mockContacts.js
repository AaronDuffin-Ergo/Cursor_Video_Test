/**
 * Fictional contact records for the customer demo.
 * Each contact is linked to an account by parentAccountName.
 */

export function fullName(contact) {
  return `${contact.firstName} ${contact.lastName}`;
}

export const mockContacts = [
  {
    contactId: "CON-1001",
    firstName: "Maeve",
    lastName: "Harte",
    jobTitle: "Operations Director",
    email: "maeve.harte@northline.example.com",
    telephone: "+1 415 555 0148",
    mobile: "+1 415 555 2201",
    parentAccountName: "Northline Logistics",
    address: "410 Market Street",
    city: "San Francisco",
    status: "Active",
  },
  {
    contactId: "CON-1002",
    firstName: "Tom",
    lastName: "Reilly",
    jobTitle: "Finance Lead",
    email: "tom.reilly@northline.example.com",
    telephone: "+1 415 555 0149",
    mobile: "+1 415 555 2208",
    parentAccountName: "Northline Logistics",
    address: "410 Market Street",
    city: "San Francisco",
    status: "Active",
  },
  {
    contactId: "CON-1003",
    firstName: "Chris",
    lastName: "Adeyemi",
    jobTitle: "Depot Manager",
    email: "chris.adeyemi@northline.example.com",
    telephone: "+1 415 555 0172",
    mobile: "+1 415 555 3310",
    parentAccountName: "Northline Parcel",
    address: "88 Bryant Street",
    city: "San Francisco",
    status: "Active",
  },
  {
    contactId: "CON-1004",
    firstName: "Asha",
    lastName: "Rahman",
    jobTitle: "Clinic Manager",
    email: "asha.rahman@brightpath.example.com",
    telephone: "+44 20 7946 0182",
    mobile: "+44 7700 900218",
    parentAccountName: "Brightpath Clinics",
    address: "12 Wren Lane",
    city: "London",
    status: "Active",
  },
  {
    contactId: "CON-1005",
    firstName: "Jonah",
    lastName: "Ellis",
    jobTitle: "Buyer",
    email: "jonah.ellis@harborpine.example.com",
    telephone: "+1 206 555 0133",
    mobile: "+1 206 555 4412",
    parentAccountName: "Harbor & Pine",
    address: "220 Pike Place",
    city: "Seattle",
    status: "Active",
  },
  {
    contactId: "CON-1006",
    firstName: "Priya",
    lastName: "Shah",
    jobTitle: "Store Lead",
    email: "priya.shah@lumen.example.com",
    telephone: "+1 312 555 0190",
    mobile: "+1 312 555 5521",
    parentAccountName: "Lumen Retail",
    address: "500 West Madison",
    city: "Chicago",
    status: "Inactive",
  },
  {
    contactId: "CON-1007",
    firstName: "Lena",
    lastName: "Voss",
    jobTitle: "Producer",
    email: "lena.voss@fieldwork.example.com",
    telephone: "+49 30 555 0164",
    mobile: "+49 151 555 0164",
    parentAccountName: "Fieldwork Studios",
    address: "7 Linienstrasse",
    city: "Berlin",
    status: "Active",
  },
];

export function contactByName(name) {
  return mockContacts.find((contact) => fullName(contact) === name) ?? null;
}

export function contactsForAccount(accountName) {
  return mockContacts.filter((contact) => contact.parentAccountName === accountName);
}
