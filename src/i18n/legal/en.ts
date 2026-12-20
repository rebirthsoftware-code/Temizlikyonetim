import type { LegalDict } from "./tr";

const en: LegalDict = {
  nav: { privacy: "Privacy", legal: "Legal notice" },
  eyebrow: "Legal",
  updated: "Last updated",
  privacy: {
    title: "Privacy and KVKK information notice",
    intro:
      "This notice has been prepared in accordance with Article 10 of the Turkish Personal Data Protection Law No. 6698 (KVKK) to inform you about how your personal data is processed.",
    sections: [
      {
        h: "Data controller",
        p: ["Your personal data is processed by {controller} in its capacity as data controller. Our contact details are provided on the Legal notice page."],
        list: [],
      },
      {
        h: "Data collected on this site",
        p: [
          "This site has no membership, form or payment step. The site does not use cookies and contains no analytics, advertising or tracking tools.",
          "The service provider hosting the site may keep technical records such as IP address, browser type and time of access so that the site runs securely and without interruption.",
        ],
        list: [],
      },
      {
        h: "Data processed when you write to us on WhatsApp",
        p: ["We process personal data only when you contact us on WhatsApp. In that case, the following data may be processed:"],
        list: [
          "Your name and telephone number",
          "The content of your messages",
          "The address of the premises for which the service is requested and information about the premises",
          "The photos and videos you send",
          "Invoice and payment details if a service is provided",
        ],
      },
      {
        h: "Purposes of processing",
        p: ["Your data is processed only for the following purposes:"],
        list: [
          "Responding to your request and preparing a quote",
          "Scheduling an appointment and providing the service",
          "Handling communication after the service",
          "Fulfilling legal obligations such as invoicing",
        ],
      },
      {
        h: "Legal grounds",
        p: ["Your data is processed on the basis of the following legal grounds set out in Article 5, paragraph 2 of the KVKK:"],
        list: [
          "Processing is directly related to the conclusion or performance of a contract (Art. 5(2)(c))",
          "Fulfilment of a legal obligation (Art. 5(2)(ç))",
          "Legitimate interest, provided that your fundamental rights and freedoms are not harmed (Art. 5(2)(f))",
        ],
      },
      {
        h: "Transfer of data",
        p: [
          "Your data is not sold and is not shared with third parties for marketing purposes. It may be shared only with the team members who will provide the service and, where required by law, with authorised public authorities.",
          "WhatsApp is a service provided by Meta Platforms. Your correspondence on WhatsApp is subject to WhatsApp's own terms and privacy policy, and this data may be processed on servers located abroad.",
        ],
        list: [],
      },
      {
        h: "Retention period",
        p: ["Your data is kept until your request has been concluded and for the retention periods prescribed by the relevant legislation. When the period expires, it is erased, destroyed or anonymised."],
        list: [],
      },
      {
        h: "Your rights",
        p: ["Under Article 11 of the KVKK, you have the following rights:"],
        list: [
          "To learn whether your personal data is processed",
          "To request information about the processing if your data has been processed",
          "To learn the purpose of the processing and whether the data is used in accordance with that purpose",
          "To know the third parties, in Turkey or abroad, to whom the data is transferred",
          "To request rectification if the data has been processed incompletely or inaccurately",
          "To request erasure or destruction within the conditions set out in the Law",
          "To request that rectification and erasure be notified to the third parties to whom the data has been transferred",
          "To object to a result to your detriment arising from analysis by automated systems",
          "To claim compensation if you suffer damage due to unlawful processing",
        ],
      },
      {
        h: "Applications",
        p: ["You can send us your requests concerning your rights through the contact channels on the Legal notice page. Your application will be answered within thirty days at the latest."],
        list: [],
      },
      {
        h: "Cookies",
        p: ["This site does not use cookies and does not store information on your device for tracking purposes. Your language preference is determined by the language code in the address bar."],
        list: [],
      },
    ],
  },
  legal: {
    title: "Legal notice",
    intro: "Information about the business that owns this site and the terms of use of the site.",
    companyTitle: "Business details",
    fields: {
      owner: "Business name",
      address: "Address",
      taxOffice: "Tax office",
      taxNo: "Tax number",
      mersis: "MERSIS number",
      email: "E-mail",
      kep: "KEP address (registered e-mail)",
      phone: "Telephone (WhatsApp)",
    },
    sections: [
      {
        h: "Purpose of the site",
        p: [
          "This site has been prepared to present the cleaning services offered by {controller}. The information on the site is for general information purposes and does not constitute a binding offer.",
          "The scope, date and price of the service are determined by mutual confirmation in the conversation held on WhatsApp.",
        ],
      },
      {
        h: "Images",
        p: ["The photographs on the site are illustrative and do not show the results of the services provided. Source and licence information for the photographs is given at the bottom of the page. Some images were generated with artificial intelligence."],
      },
      {
        h: "Intellectual property rights",
        p: ["The trademark, logo, texts and design on the site belong to the business {controller}. They may not be copied or used for commercial purposes without permission."],
      },
      {
        h: "External links",
        p: ["The buttons on the site open the WhatsApp application. WhatsApp is responsible for the operation and content of WhatsApp."],
      },
      {
        h: "Applicable law",
        p: ["Turkish law applies to disputes arising from the use of this site. The statutory rights of consumers to seek legal remedies are reserved."],
      },
    ],
  },
};

export default en;
