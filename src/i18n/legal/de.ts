import type { LegalDict } from "./tr";

const de: LegalDict = {
  nav: { privacy: "Datenschutz", legal: "Rechtliche Hinweise" },
  eyebrow: "Rechtliches",
  updated: "Zuletzt aktualisiert",
  privacy: {
    title: "Datenschutz und KVKK-Informationstext",
    intro:
      "Dieser Text wurde gemäß Art. 10 des türkischen Gesetzes Nr. 6698 zum Schutz personenbezogener Daten (KVKK) erstellt, um Sie darüber zu informieren, wie Ihre personenbezogenen Daten verarbeitet werden.",
    sections: [
      {
        h: "Verantwortlicher",
        p: ["Ihre personenbezogenen Daten werden von {controller} als Verantwortlichem verarbeitet. Unsere Kontaktdaten finden Sie auf der Seite Rechtliche Hinweise."],
        list: [],
      },
      {
        h: "Auf dieser Website erhobene Daten",
        p: [
          "Auf dieser Website gibt es keine Mitgliedschaft, kein Formular und keinen Zahlungsschritt. Die Website verwendet keine Cookies und enthält keine Analyse-, Werbe- oder Tracking-Werkzeuge.",
          "Der Dienstleister, der die Website hostet, kann technische Protokolle wie IP-Adresse, Browsertyp und Zugriffszeit führen, damit die Website sicher und unterbrechungsfrei funktioniert.",
        ],
        list: [],
      },
      {
        h: "Daten, die verarbeitet werden, wenn Sie uns über WhatsApp schreiben",
        p: ["Wir verarbeiten personenbezogene Daten nur dann, wenn Sie über WhatsApp Kontakt mit uns aufnehmen. In diesem Fall können folgende Daten verarbeitet werden:"],
        list: [
          "Ihr Name und Ihre Telefonnummer",
          "Der Inhalt Ihrer Nachrichten",
          "Die Adresse des Objekts, für das die Dienstleistung angefragt wird, und Angaben zum Objekt",
          "Die von Ihnen gesendeten Fotos und Videos",
          "Rechnungs- und Zahlungsdaten, falls eine Dienstleistung erbracht wird",
        ],
      },
      {
        h: "Zwecke der Verarbeitung",
        p: ["Ihre Daten werden nur zu folgenden Zwecken verarbeitet:"],
        list: [
          "Beantwortung Ihrer Anfrage und Erstellung eines Angebots",
          "Terminplanung und Erbringung der Dienstleistung",
          "Kommunikation nach der Dienstleistung",
          "Erfüllung gesetzlicher Pflichten wie der Rechnungsstellung",
        ],
      },
      {
        h: "Rechtsgrundlagen",
        p: ["Ihre Daten werden auf der Grundlage der folgenden Rechtsgrundlagen aus Art. 5 Abs. 2 KVKK verarbeitet:"],
        list: [
          "Die Verarbeitung steht in unmittelbarem Zusammenhang mit dem Abschluss oder der Erfüllung eines Vertrags (Art. 5(2)(c))",
          "Erfüllung einer rechtlichen Verpflichtung (Art. 5(2)(ç))",
          "Berechtigtes Interesse, sofern Ihre Grundrechte und Grundfreiheiten nicht beeinträchtigt werden (Art. 5(2)(f))",
        ],
      },
      {
        h: "Weitergabe der Daten",
        p: [
          "Ihre Daten werden nicht verkauft und nicht zu Marketingzwecken an Dritte weitergegeben. Sie können nur an die Teammitglieder, die die Dienstleistung erbringen, und bei gesetzlicher Verpflichtung an die zuständigen Behörden weitergegeben werden.",
          "WhatsApp ist ein Dienst von Meta Platforms. Ihre Korrespondenz über WhatsApp unterliegt den eigenen Bedingungen und der Datenschutzrichtlinie von WhatsApp, und diese Daten können auf Servern im Ausland verarbeitet werden.",
        ],
        list: [],
      },
      {
        h: "Speicherdauer",
        p: ["Ihre Daten werden aufbewahrt, bis Ihre Anfrage abgeschlossen ist, sowie für die in den einschlägigen Rechtsvorschriften vorgesehenen Aufbewahrungsfristen. Nach Ablauf der Frist werden sie gelöscht, vernichtet oder anonymisiert."],
        list: [],
      },
      {
        h: "Ihre Rechte",
        p: ["Gemäß Art. 11 KVKK haben Sie folgende Rechte:"],
        list: [
          "Zu erfahren, ob Ihre personenbezogenen Daten verarbeitet werden",
          "Auskunft darüber zu verlangen, falls Ihre Daten verarbeitet wurden",
          "Den Zweck der Verarbeitung zu erfahren und ob die Daten zweckgemäß verwendet werden",
          "Die Dritten im Inland oder Ausland zu kennen, an die die Daten übermittelt werden",
          "Die Berichtigung zu verlangen, falls die Daten unvollständig oder unrichtig verarbeitet wurden",
          "Die Löschung oder Vernichtung im Rahmen der im Gesetz genannten Voraussetzungen zu verlangen",
          "Zu verlangen, dass Berichtigung und Löschung den Dritten mitgeteilt werden, an die die Daten übermittelt wurden",
          "Einem für Sie nachteiligen Ergebnis zu widersprechen, das durch die Analyse mit automatisierten Systemen entsteht",
          "Schadensersatz zu verlangen, falls Ihnen durch eine rechtswidrige Verarbeitung ein Schaden entsteht",
        ],
      },
      {
        h: "Antragstellung",
        p: ["Ihre Anliegen zu Ihren Rechten können Sie uns über die Kontaktwege auf der Seite Rechtliche Hinweise übermitteln. Ihr Antrag wird spätestens innerhalb von dreißig Tagen beantwortet."],
        list: [],
      },
      {
        h: "Cookies",
        p: ["Diese Website verwendet keine Cookies und speichert keine Informationen zu Tracking-Zwecken auf Ihrem Gerät. Ihre Sprachwahl wird über den Sprachcode in der Adresszeile bestimmt."],
        list: [],
      },
    ],
  },
  legal: {
    title: "Rechtliche Hinweise",
    intro: "Angaben zu dem Unternehmen, dem diese Website gehört, und die Nutzungsbedingungen der Website.",
    companyTitle: "Angaben zum Unternehmen",
    fields: {
      owner: "Firmenbezeichnung",
      address: "Adresse",
      taxOffice: "Finanzamt",
      taxNo: "Steuernummer",
      mersis: "MERSIS-Nummer",
      email: "E-Mail",
      kep: "KEP-Adresse (registrierte E-Mail)",
      phone: "Telefon (WhatsApp)",
    },
    sections: [
      {
        h: "Zweck der Website",
        p: [
          "Diese Website wurde erstellt, um die von {controller} angebotenen Reinigungsdienstleistungen vorzustellen. Die Angaben auf der Website dienen der allgemeinen Information und stellen kein verbindliches Angebot dar.",
          "Umfang, Datum und Preis der Dienstleistung werden im Gespräch über WhatsApp durch gegenseitige Bestätigung festgelegt.",
        ],
      },
      {
        h: "Bilder",
        p: ["Die Fotos auf der Website sind Symbolbilder und zeigen nicht das Ergebnis der erbrachten Dienstleistungen. Quellen- und Lizenzangaben zu den Fotos stehen am Seitenende. Einige Bilder wurden mit künstlicher Intelligenz erzeugt."],
      },
      {
        h: "Geistiges Eigentum",
        p: ["Marke, Logo, Texte und Design der Website gehören dem Unternehmen {controller}. Sie dürfen nicht ohne Erlaubnis kopiert oder zu gewerblichen Zwecken verwendet werden."],
      },
      {
        h: "Externe Links",
        p: ["Die Schaltflächen auf der Website öffnen die WhatsApp-Anwendung. Für die Funktionsweise und den Inhalt von WhatsApp ist WhatsApp verantwortlich."],
      },
      {
        h: "Anwendbares Recht",
        p: ["Auf Streitigkeiten aus der Nutzung dieser Website findet türkisches Recht Anwendung. Die gesetzlichen Rechtsbehelfe der Verbraucher bleiben unberührt."],
      },
    ],
  },
};

export default de;
