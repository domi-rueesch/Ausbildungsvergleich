/*
 * Argumentarium: Nachhaltigkeit gegenüber Investoren vertreten
 *
 * Jede Karte beantwortet eine typische Investorenfrage mit einer Kernaussage,
 * belegten Fakten (mit Quelle) und einem konkreten Vorgehen im Projekt.
 * «weiterbildungen» verweist auf ids aus weiterbildungen.js.
 * Angaben ohne Gewähr; Zahlen vor Verwendung in Präsentationen an der Quelle prüfen.
 */
window.ARGUMENTARIUM = {
  stand: "2026-11-30",
  einleitung: "Investoren entscheiden nach Rendite, Risiko, Werterhalt und dem, was sie ihren eigenen Geldgebern berichten müssen. Moralische Argumente überzeugen in diesem Umfeld selten. Wirksamer ist es, Nachhaltigkeit als Risikomanagement und Werttreiber zu zeigen, mit Zahlen aus dem konkreten Projekt.",
  argumente: [
    {
      id: "regulierung",
      frage: "«Das ist doch freiwillig.»",
      titel: "Die Regeln von morgen gelten für die Gebäude von heute",
      kern: "Ein Gebäude, das heute geplant wird, steht 2050 noch. Netto-Null ist seit 2025 Gesetz, und die Kantone führen Grenzwerte für graue Energie ein. Wer jetzt nur das Minimum baut, riskiert teure Nachrüstungen vor dem Ende der Nutzungsdauer.",
      fakten: [
        { text: "Das Klima- und Innovationsgesetz (KlG) ist seit 1.1.2025 in Kraft und verankert Netto-Null bis 2050, mit Zwischenzielen und Richtwerten u.a. für den Gebäudesektor.", quelle: "BAFU", url: "https://www.bafu.admin.ch/de/netto-null-ziel-2050" },
        { text: "Für Gebäude wird in Fachquellen ein Richtwert von −82 % Emissionen bis 2040 gegenüber 1990 genannt (Betrieb, ohne graue Emissionen). Vor Verwendung im Gesetzestext prüfen.", quelle: "Swiss Climate", url: "https://www.swissclimate.ch/blog/das-schweizer-klima-und-innovationsgesetz-klg" },
        { text: "Die Kantone haben im August 2025 die MuKEn 2025 verabschiedet. Neu gelten Grenzwerte für graue Energie bei Neubauten, und die Wärme soll erneuerbar erzeugt werden. Die Umsetzung in kantonales Recht läuft schrittweise.", quelle: "EnDK / Energiehub Gebäude", url: "https://energiehub-gebaeude.ch/energiepolitik-der-kantone/muken-2025/" },
        { text: "Stand Ende 2026: Die Umsetzung dauert Jahre (EnDK-Ziel 2025–2030). Genf hat Grenzwerte für graue Energie als erster Kanton im Baugesetz verankert; in der Zentralschweiz ist die MuKEn 2025 noch in keinem Kanton eingeführt. Im Projekt also immer prüfen, was im jeweiligen Kanton schon gilt.", quelle: "espazium / Energie Zentralschweiz", url: "https://www.espazium.ch/de/aktuelles/graue-energie-grenzwerte-verbindlich-muken" }
      ],
      vorgehen: "Im Vorprojekt zeigen, welche Anforderungen im Kanton bereits gelten und welche bald kommen. Eine Variante auf heutigem Minimum einer zukunftsfähigen Variante gegenüberstellen, inklusive der Nachrüstkosten, die beim Minimum später anfallen.",
      weiterbildungen: ["enbau-cas-nb", "graue-energie-kurs", "hslu-cas-klimaneutral"]
    },
    {
      id: "stranded",
      frage: "«Was kostet uns das, wenn wir nichts tun?»",
      titel: "Stranded Assets: Das Risiko liegt beim Nichtstun",
      kern: "Gebäude, die den CO₂-Absenkpfad verfehlen, verlieren an Wert und Vermietbarkeit oder brauchen Sanierungen zur Unzeit. Für Investoren ist das ein Bewertungsrisiko, kein Umweltthema.",
      fakten: [
        { text: "Der Carbon Risk Real Estate Monitor (CRREM) definiert pro Land und Nutzung, wie viel CO₂ ein Gebäude bis 2050 jährlich ausstossen darf. Wer darüber liegt, gilt als «stranded».", quelle: "Wüest Partner", url: "https://www.wuestpartner.com/ch-de/2023/08/28/stranded-assets-eigentuemer-tun-immobilien-zu-hohen-co2-emissionen-problemfaellen-werden/" },
        { text: "Methodisch bedingt liegt rund jede zweite Immobilie über dem Durchschnittspfad, die meisten lassen sich aber durch Sanierung zurückführen. Mit dem neuen Basisjahr 2020 stranden Gebäude im Schnitt früher.", quelle: "Wüest Partner", url: "https://www.wuestpartner.com/de-de/blog/stranded-assets-immobilien-problemfaellen-werden/" },
        { text: "Eine Zürcher Studie ordnet rund 23 % des Preisaufschlags von Minergie-Wohnungen der Zukunftssicherheit gegenüber Regulierung und Markt zu (Stadt Zürich: 33 %).", quelle: "Kempf & Syz 2022, SN Business & Economics", url: "https://link.springer.com/article/10.1007/s43546-022-00346-8" }
      ],
      vorgehen: "Für Bestandsobjekte den CRREM-Pfad oder den Absenkpfad des Investors abfragen und zeigen, ab wann das Gebäude ohne Massnahmen darüber liegt. Dann den Sanierungszeitpunkt so legen, dass er ohnehin fällige Instandsetzungen mitnimmt.",
      weiterbildungen: ["unibas-cas-sre", "bfh-cas-portfolio", "zhaw-cas-lcm-immo"]
    },
    {
      id: "rendite",
      frage: "«Das rechnet sich nicht.»",
      titel: "Nachhaltige Gebäude erzielen messbar höhere Mieten und Preise",
      kern: "Schweizer Studien zeigen Mehrmieten und Mehrpreise für zertifizierte Gebäude, die die Mehrkosten in der Regel decken. Der Vorsprung schrumpft aber, je strenger die gesetzlichen Mindeststandards werden. Ein Grund mehr, nicht nur das Minimum zu bauen.",
      fakten: [
        { text: "Minergie-Mehrfamilienhäuser (2010–2020): 1,6–5,1 % höhere Baukosten, aber 2,6–6,6 % höhere Nettoanfangsmieten; einzelne grüne Massnahmen ohne Label zeigten keinen Mieteffekt. Laut Minergie-Studienliste sind die Mietunterschiede in einer neueren Fassung statistisch nicht signifikant.", quelle: "Kempf (HSLU), Minergie-Studienliste", url: "https://www.minergie.ch/de/downloads/studien/" },
        { text: "Preisaufschlag für Minergie-Wohneigentum: rund 2,5 % im Kanton und 4,9 % in der Stadt Zürich; der grösste Teil davon wird mit höherem Komfort erklärt, nicht mit Energieersparnis.", quelle: "Kempf & Syz 2022", url: "https://link.springer.com/article/10.1007/s43546-022-00346-8" },
        { text: "Mehrere Studien beobachten, dass die Green Premia über die Zeit kleiner werden, weil die Baustandards sich an Minergie annähern.", quelle: "Kempf 2023, Journal of Sustainable Real Estate", url: "https://www.tandfonline.com/doi/full/10.1080/19498276.2023.2180835" }
      ],
      vorgehen: "Statt «nachhaltig vs. günstig» eine Lebenszyklusrechnung zeigen: Mehrkosten, Förderbeiträge, Mietzinspotenzial, tiefere Nebenkosten (Vermietbarkeit) und vermiedene Nachrüstung. Den Komfortnutzen (Raumklima, Hitze im Sommer) als Vermarktungsargument benennen.",
      weiterbildungen: ["hslu-cas-red", "unibas-cas-sre", "zhaw-cas-si"]
    },
    {
      id: "reporting",
      frage: "«Unsere Geldgeber interessiert das nicht.»",
      titel: "Die Geldgeber müssen darüber berichten",
      kern: "Immobilienfonds, Anlagestiftungen und Pensionskassen weisen heute Energie- und CO₂-Kennzahlen ihrer Portfolios aus. Jedes Projekt landet in diesem Reporting. Ein Gebäude, das die Kennzahlen verbessert, hilft dem Investor direkt gegenüber seinen eigenen Anlegern.",
      fakten: [
        { text: "Die AMAS hat 2022 umweltrelevante Kennzahlen für Immobilienfonds eingeführt (Energieträgermix, Energie- und CO₂-Intensität, Abdeckungsgrad). Seit der Selbstregulierung 2023 sind sie für Mitglieder verbindlich. Die KGAST übernimmt sie für Anlagestiftungen.", quelle: "realestatemove.ch / KGAST", url: "https://realestatemove.ch/2023/09/25/amas-erhoeht-die-umwelttransparenz-anforderungen-fuer-immobilienfonds/" },
        { text: "Der ASIP-ESG-Reporting-Standard für Pensionskassen (2022, revidiert 2025) empfiehlt Immobilienkennzahlen nach REIDA-Methodik.", quelle: "PwC Schweiz", url: "https://www.pwc.ch/de/insights/finanzdienstleistungen/2025-asip-esg-reporting-standard-fuer-pensionskassen.html" },
        { text: "Der REIDA-Benchmark lag 2022 bei rund 13 kg CO₂e pro m² Energiebezugsfläche (Durchschnitt teilnehmender Portfolios). Das ist ein Massstab, an dem sich Investoren messen lassen.", quelle: "immo!nvest", url: "https://www.immo-invest.ch/en/meilenstein-der-transparenz-ueber-treibhausgasemissionen-der-immobilienbranche/" },
        { text: "Der REIDA-Benchmark wächst: 2025 nahmen 90 Portfolios mit rund 240 Mrd. CHF Marktwert teil. Der Report 2026 erscheint am 10.12.2026; danach lohnen sich aktuelle Vergleichswerte.", quelle: "REIDA", url: "https://www.reida.ch/co2-daten" },
        { text: "Seit 1.1.2024 müssen grosse Publikumsgesellschaften, Banken und Versicherungen nach TCFD über Klimarisiken und Reduktionsziele berichten, inkl. Emissionen der Wertschöpfungskette. Eine geplante Verschärfung (u.a. Netto-Null-Fahrpläne für Finanzinstitute) hat der Bundesrat im Juni 2025 vorerst sistiert; die bestehende Pflicht gilt weiter.", quelle: "admin.ch", url: "https://www.admin.ch/de/newnsb/o-9C-JRLbzdn2YfnJFzh7" }
      ],
      vorgehen: "Fragen, welche Kennzahlen der Investor berichtet und welche Ziele er öffentlich kommuniziert hat (Geschäftsbericht, Nachhaltigkeitsbericht). Dann das Projekt genau in diesen Kennzahlen darstellen: kg CO₂e/m² EBF, Energieträger, Abweichung zum Absenkpfad.",
      weiterbildungen: ["unibas-cas-sre", "hslu-cas-gebaeudelabel", "zhaw-cas-si"]
    },
    {
      id: "grau",
      frage: "«Abbrechen und neu bauen ist einfacher.»",
      titel: "Graue Emissionen: Umbau ist oft die klimawirksamste Variante",
      kern: "Bei effizienten Neubauten verursacht die Erstellung über die Lebensdauer mehr Emissionen als der Betrieb. Wer den Bestand weiternutzt, spart diese Emissionen. Mit den neuen Grenzwerten für graue Energie wird das auch regulatorisch relevant.",
      fakten: [
        { text: "Bei Neubauten mit guter Hülle und erneuerbarer Wärme übersteigen die Emissionen aus der Erstellung jene des gesamten Betriebs.", quelle: "KBOB Faktenblatt graue Treibhausgasemissionen (2025)", url: "https://www.kbob.admin.ch/dam/de/sd-web/EVJE4OxZ16O1/20250404_FB_Graue_Treibhausgasemissionen_DE.pdf" },
        { text: "Baumaterialien sind für rund 10 % des Treibhausgas-Fussabdrucks der Schweiz verantwortlich, vor allem Zement, Metalle und Glas.", quelle: "KBOB", url: "https://www.kbob.admin.ch/dam/de/sd-web/EVJE4OxZ16O1/20250404_FB_Graue_Treibhausgasemissionen_DE.pdf" },
        { text: "Die Norm SIA 390/1 «Klimapfad» (seit 1.2.2025) ersetzt das Merkblatt SIA 2040 und bewertet Treibhausgase über den ganzen Lebenszyklus: Erstellung, Betrieb, Mobilität.", quelle: "espazium", url: "https://www.espazium.ch/de/aktuelles/norm-sia-390-1-klimapfad" }
      ],
      vorgehen: "Bei Ersatzneubau-Diskussionen früh eine Variante «Weiterbauen» mit Treibhausgasbilanz (SIA 390/1 bzw. SIA 2032) rechnen. Zeigen, dass der Bestand Bewilligungs- und Zeitvorteile haben kann (Bestandesgarantie, kürzere Bauzeit).",
      weiterbildungen: ["zhaw-cas-bestand", "enbau-cas-zirk", "ecobau-lehrgang"]
    },
    {
      id: "foerderung",
      frage: "«Das Budget ist fix.»",
      titel: "Fördergelder senken die Mehrkosten",
      kern: "Bund und Kantone fördern Dämmung, Heizungsersatz und Fernwärmeanschluss. Das Gebäudeprogramm bleibt trotz Sparpaket des Bundes bestehen, aber mit kleinerem Budget; ab 2028 wird es mit dem Impulsprogramm neu aufgestellt. Wer die Förderung früh einplant, verkleinert die Mehrkosten, die er dem Investor erklären muss.",
      fakten: [
        { text: "Das Gebäudeprogramm von Bund und Kantonen fördert u.a. Wärmedämmung, den Ersatz fossiler Heizungen und Fernwärmeanschlüsse. Für viele Beiträge braucht es einen GEAK Plus, und das Gesuch muss vor Baubeginn eingereicht werden.", quelle: "IWB / Kanton Zürich", url: "https://www.iwb.ch/klimadreh/ratgeber/heizung-ersetzen/das-gebaeudeprogramm" },
        { text: "Entlastungspaket 27: Das Parlament hat das Gebäudeprogramm nicht gestrichen. Ab 2027 stehen höchstens rund 450 Mio. CHF pro Jahr zur Verfügung (davon max. 410 Mio. für das Programm von Bund und Kantonen). 2027 ist ein Übergangsjahr, ab 2028 folgt ein neu gestaltetes Programm zusammen mit dem Impulsprogramm.", quelle: "Minergie / EnDK", url: "https://www.minergie.ch/de/news/news-de/rettung-des-gebaeudeprogramms/" },
        { text: "Die Beitragshöhen sind kantonal verschieden. Das aktuelle Förderprogramm des Kantons nachsehen (z.B. Kanton Zürich 2026).", quelle: "Kanton Zürich", url: "https://www.zh.ch/content/dam/zhweb/bilder-dokumente/themen/umwelt-tiere/energie/energieberatung-und-energiefoerderung/ktzh_foerderprogramm_2026.pdf" }
      ],
      vorgehen: "Förderbeiträge in jede Kostenschätzung als eigene Zeile aufnehmen. Den GEAK Plus früh veranlassen und Gesuche früh einreichen: Mit kleinerem Budget und der Umstellung 2028 können Bedingungen und Beiträge ändern.",
      weiterbildungen: ["hslu-cas-energieberatung", "geak-experte", "fhnw-cas-ege"]
    }
  ],
  gespraech: {
    titel: "Im festgefahrenen Büro: so bringst du das Thema durch",
    tipps: [
      { titel: "Sprache wechseln", text: "Von «Klima» zu «Risiko, Rendite, Werterhalt». Dieselbe Massnahme als Absicherung gegen Regulierung und Leerstand formulieren." },
      { titel: "Mit dem Projekt rechnen, nicht mit Prinzipien", text: "Zwei Varianten mit Kosten, Förderbeiträgen, CO₂-Kennzahl und Mietpotenzial nebeneinanderstellen. Entscheiden lässt du die anderen." },
      { titel: "Klein anfangen", text: "Ein Pilotprojekt mit einem offenen Investor oder eine einzelne Massnahme (z.B. Re-Use eines Bauteils, Holz-Hybrid-Aufstockung) schafft eine Referenz, auf die du später zeigen kannst." },
      { titel: "Verbündete suchen", text: "Bei grossen Investoren gibt es oft ESG- oder Reporting-Verantwortliche, die selbst Ziele erfüllen müssen. Sie sind deine natürlichen Partner, häufig mehr als die Projektleitung auf Investorenseite." },
      { titel: "Zum Büro-Standard machen", text: "Einen kurzen Nachhaltigkeits-Check (graue Emissionen, Energieträger, Förderung) fix im Vorprojekt verankern. Dann muss nicht jedes Mal neu diskutiert werden, ob man darüber spricht." },
      { titel: "Glaubwürdig bleiben", text: "Keine übertriebenen Zahlen. Unsicherheiten offen nennen (z.B. dass Green Premia kleiner werden). Das schützt vor dem Vorwurf von Greenwashing und macht dich zur verlässlichen Ansprechperson." }
    ],
    fragen: [
      "Welche CO₂- oder Netto-Null-Ziele hat Ihr Fonds, Ihre Anlagestiftung oder Ihre Pensionskasse kommuniziert?",
      "Wie wird dieses Gebäude in Ihrem ESG-Reporting erscheinen, und liegt es über oder unter Ihrem Absenkpfad?",
      "Wie lange wollen Sie die Liegenschaft halten, und in welchem Zustand soll sie beim Verkauf sein?",
      "Welche Instandsetzungen stehen in den nächsten 10–15 Jahren ohnehin an?",
      "Gibt es Mieter oder Nutzer, die ein Label oder bestimmte Kennzahlen verlangen?"
    ]
  },
  lernpfad: [
    { stufe: "Sofort (½ bis 4 Tage)", text: "Fachlich sattelfest werden und die Investorensprache lernen.", ids: ["graue-energie-kurs", "curem-sre", "snbs-ce", "ecobau-lehrgang"] },
    { stufe: "Vertiefen (CAS, 4–8 Monate)", text: "Ein CAS aus Immobilien- oder Investorensicht kombiniert mit einem CAS zu Veränderung im eigenen Büro.", ids: ["unibas-cas-sre", "hslu-cas-gebaeudelabel", "enbau-cas-nb", "hslu-cas-klimaneutral", "hslu-cas-change"] },
    { stufe: "Positionieren (MAS, 2–3 Jahre)", text: "Für eine Rolle als Nachhaltigkeitsverantwortliche:r im Büro oder den Wechsel auf die Investorenseite.", ids: ["enbau-mas", "fhnw-mas-nee", "curem-mas"] }
  ]
};
