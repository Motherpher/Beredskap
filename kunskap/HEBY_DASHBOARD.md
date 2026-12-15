# Heby under ytan — APS arbetsdashboard

[← Beredskap](../README.md) · [Beredskaps huvudöversikt](../DASHBOARD.md) · [Fördjupningen](HEBY_UNDER_YTAN.md) · [Artiklar](../article/README.md) · [Källbibliotek](../kallor/README.md)

**Perspektiv på översvämningen 2023 · Kunskapsutveckling och fördjupning · REPOSITORY_NATIVE**

Presentation uppdaterad 2026-12-14. Källregistrens senaste daterade underlag 2026-11-20. Inte en ny empirisk undersökning, live-status eller formell forskningsorganisation. [Gällande direktiv](../governance/CHANGE_ORDER_006_KNOWLEDGE_PLATFORM_AND_GIS.md).

![Källstyrd Heby-översikt](generated/heby-overview.svg)

## Läget i arbetet

| Källor registrerade | HARP RefA klarerade | Databehov | Prövbara argument |
|---:|---:|---:|---:|
| **177** | **0** | **20** | **15** |

| Produktspår | Dokumenterat läge | Öppna |
|---|---|---|
| Del 1 – Vilken kunskap rann förbi? | Underlagsinsamling och argumentprövning | [Del 1](HEBY_UNDER_YTAN.md) · [Källprotokoll](../research/DEEP_RESEARCH_DEL1_PROMPT.md) |
| Del 2 – Hur ser vi det som bara rinner på? | Civilsamhällets förutsättningar och beredskapsnytta; underlag | [Del 2](CIVILSAMHALLET.md) |
| Artikel 1 – Ett elverks tragedi | Synopsis/storyboard v1.1; faktiskt manus och sakgranskning återstår | [Artikel 1](../article/ARTIKEL_01_SYNOPSIS_STORYBOARD.md) |
| Artikel 2 – Vem tar hand om dem som tar hand om krisen? | Synopsis/storyboard v1.1; faktiskt manus och sakgranskning återstår | [Artikel 2](../article/ARTIKEL_02_SYNOPSIS_STORYBOARD.md) |
| Multinivåatlas | 8 planerade kartprodukter, 0 verifierade i dokumenterad snapshot | [QGIS-dashboard](https://github.com/Motherpher/Beredskap/blob/spatial/qgis-heby-uppsala-v1/spatial/13-metadata-dashboard/README.md) |
| Kunskapsrapport | Disposition och underlag; inte färdig rapport | [Rapportstruktur](../reports/HEBY_UNDER_YTAN_STRUCTURE.md) |

## 1. Käll- och dataförmåga

180 råa källrecords → 177 unika käll-ID:n; 3 alias deduplicerade enligt masterindex. 0 RefA-klarerade. Automatisk kandidattaggning är inte belägg.

| Evidensnivå i behovsregistret | Poster |
|---|---:|
| M2 – HISTORICAL_CASE_DOCUMENTED_WITH_OPEN_QUALITY_GAPS | 1 |
| M1 – SOURCE_OR_SECONDARY_INDICATION_FOUND | 11 |
| M0 – MISSING_VERIFIED_DATA | 8 |

| Del | Databehov |
|---|---:|
| D1 | 11 |
| D1+D2 | 1 |
| D2 | 8 |

0 dataposter markerade raw_data_received i behovsregistret; inte ett påstående om alla befintliga data. [Datakatalog](DATA_OCH_BELAGG.md) · [Källmaster](../sources/registry/HARP_MASTER_INDEX.json) · [Registerprotokoll](../governance/HARP_REGISTER_PROTOCOL.md).

### Databehov – väg till belägg
| ID | Del | Önskat underlag | Evidensnivå / status |
|---|---|---|---|
| DATA-01 | D1 | Historisk översvämningskronologi 1900–2023 för respektive avrinningsområde | M2 / OPEN_NOT_FULLY_VALIDATED |
| DATA-02 | D1 | Officiell tim-/dygnsnederbörd och stationmetadata aug–sep 2023 | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-03 | D1 | Historiska flödes-/nivåserier Örsundaån vs Tämnarån | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-04 | D1 | GIS-modellernas faktiska geografiska täckning 2000–2023 | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-05 | D1 | Reningsverkets och elcentralens historiska installations-, flytt- och skyddsbeslut | M0 / OPEN_NOT_FULLY_VALIDATED |
| DATA-06 | D1 | SMHI-varningar, mottagningsloggar och faktiska drift-/åtgärdstider 1–8 sep | M0 / OPEN_NOT_FULLY_VALIDATED |
| DATA-07 | D1 | Bräddning, recipient, driftstopp, utsläpp och samhällsekonomisk konsekvens | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-08 | D1 | Hebys RSA före 2023 och åtgärds-/budgetuppföljning | M0 / OPEN_NOT_FULLY_VALIDATED |
| DATA-09 | D1 | VA-taxa och investeringshistorik 2000–2026 | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-10 | D1 | Dåtida tillämplig lag, föreskrift, tillsyn och rättslig rådighet | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-11 | D1+D2 | Överföringsbar lärdom Gävle 2021, Västmanland 2014/2018 | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-12 | D2 | Föreningslivets aktiva baslinje i Heby 2000–2026 | M0 / OPEN_NOT_FULLY_VALIDATED |
| DATA-13 | D2 | Föreningars insatser före/under/efter 2023 | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-14 | D2 | Logisk och praktisk närhet samt indirekta stödbehov | M0 / OPEN_NOT_FULLY_VALIDATED |
| DATA-15 | D2 | Civilsamhällets behov, nyckelbehov, nyckelnyttor och resursvillkor | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-16 | D2 | Datamodell för/om/till civilsamhället och indikatorer | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-17 | D2 | Daterade civila platsobservationer med proveniens | M0 / OPEN_NOT_FULLY_VALIDATED |
| DATA-18 | D2 | Weak signals → scenario → beslut med återkoppling | M0 / OPEN_NOT_FULLY_VALIDATED |
| DATA-19 | D2 | Röda Korset/FRG/Sala-Heby historiska lärandekedja | M1 / OPEN_NOT_FULLY_VALIDATED |
| DATA-20 | D1 | Sektorskompetens VA och mottagningshistoria 2015–2023 | M0 / OPEN_NOT_FULLY_VALIDATED |

Inga exakta skyddsvärda objektuppgifter eller privata adresser tillförs. Källvägar, luckor och åtkomst finns i [befintligt behovsregister](../data/DATA_REQUIREMENTS.json). Ingen ny källinhämtning genom dashboarden.

## 2. Argument och motprövning
15 prövbara argument; inte 15 slutsatser. [Argumentbank](ARGUMENT_OCH_MOTPROVNING.md).

| ID | Del | Möjligt argument | Status |
|---|---|---|---|
| ARG-01 | D1 | Historisk och modern översvämningsrisk var i princip kartläggningsbar | PRELIMINARY_OR_OPEN |
| ARG-02 | D1 | Heby hade skyfallsprinciper före 2023 | PRELIMINARY_OR_OPEN |
| ARG-03 | D1 | Kunskap kan ha fallit bort mellan miljö-/vattenkvalitetsförvaltning och krisberedskap | PRELIMINARY_OR_OPEN |
| ARG-04 | D1 | Elcentralens risk kan ha varit möjlig att begränsa före 2023 | PRELIMINARY_OR_OPEN |
| ARG-05 | D1 | Fyra dygn och sista timmarna kan avslöja verkligt handlingsutrymme | PRELIMINARY_OR_OPEN |
| ARG-06 | D1 | Jämförelsefall och branschkunskap kunde vara relevanta | PRELIMINARY_OR_OPEN |
| ARG-07 | D1 | Kostnader och skyldigheter måste prövas mot dåtidens förutsättningar | PRELIMINARY_OR_OPEN |
| ARG-08 | D2 | Ett levande civilsamhälle är kapacitet innan akut insats | PRELIMINARY_OR_OPEN |
| ARG-09 | D2 | Logisk närhet och praktisk närhet kan divergera | PRELIMINARY_OR_OPEN |
| ARG-10 | D2 | Indirekt stöd kan frigöra direkt krisförmåga | PRELIMINARY_OR_OPEN |
| ARG-11 | D2 | Civilsamhället kan bidra med svaga signaler och bredare datalager | PRELIMINARY_OR_OPEN |
| ARG-12 | D2 | Mångkällighet kan förbättra framsyn men också skapa brus | PRELIMINARY_OR_OPEN |
| ARG-13 | D2 | Resurssvaga föreningar kan inte antas vara mobiliseringsbara | PRELIMINARY_OR_OPEN |
| ARG-14 | D2 | Offentlig mottagningskapacitet är en central förutsättningsstruktur | PRELIMINARY_OR_OPEN |
| ARG-15 | BRIDGE | Del 1 och 2 kan visa hur ett samhälle känner sin egen kontext | PRELIMINARY_OR_OPEN |

## 3. Arbetsnavigation och milstolpar
| Milstolpe | Kunskapsresultat | Registerstatus |
|---|---|---|
| [MS0 · Källarkitektur och taggning](https://github.com/Motherpher/Beredskap/issues/2) | HARP master, ID-crosswalk, taxonomy, wiki-staging och valideringsscript | in_progress |
| [MS1 · Datagap och originalåtkomst](https://github.com/Motherpher/Beredskap/issues/3) | Beställda dokument, råserier, original-SGU/SMHI/GIS, kommunala RSA och driftloggar | not_started |
| [MS2 · Historisk risk- och scenario-baslinje](https://github.com/Motherpher/Beredskap/issues/4) | Kronologi 1900–2023, hydrogeografi och modellernas faktiskt dokumenterade täckning | not_started |
| [MS3 · Teknisk elcentral och krisens förlopp](https://github.com/Motherpher/Beredskap/issues/5) | Anläggningsbiografi, tidslinje varning→larm→säker frånkoppling→återstart | not_started |
| [MS4 · Institutionell kunskap och handlingsalternativ](https://github.com/Motherpher/Beredskap/issues/6) | RSA→beslut→budget→åtgärd med samtida normer, jämförelse Gävle och Västmanland | not_started |
| [MS5 · Civilsamhällets baslinje och empiriska kedja](https://github.com/Motherpher/Beredskap/issues/7) | Föreningslivets nuläge/historik, FRG, Tegelvallen, VNV, Röda Korset och samverkansloggar | not_started |
| [MS6 · Civic sensing och strategisk framsyn](https://github.com/Motherpher/Beredskap/issues/8) | Data-/observationsram, signalregister, pilotmetod, scenarier och governance | not_started |
| [MS7 · Argumentbank och integrerad syntes](https://github.com/Motherpher/Beredskap/issues/9) | Evidens- och motargumentmatriser för Del 1 och Del 2 | not_started |
| [MS8 · Granskad rapport och två artikelförutsättningar](https://github.com/Motherpher/Beredskap/issues/10) | Heby under ytan Del 1 och Del 2; artikel 1 Ett elverks tragedi | not_started |

Status från milstolpsregistret 2026-11-20; inte en ny avläsning av ärendenas live-status. Befintliga WP00–23 ändras inte. [Roadmap](../roadmap/MASTER_ROADMAP.md).

## 4. Redaktionell arbetsyta
Artiklarna är samhällsessäer inom kunskapsutveckling. [Redaktionell brief](../article/README.md) · [Källor som driver berättelsen](../article/KALLOR_I_BERATTELSEN.md). Nästa sakliga steg är att pröva centrala påståenden mot original, motargument och relevant sakkunskap, inte att färdigförklara text eller lägga en godtycklig källkvot.

## 5. GIS och relation till Ideburen
Beredskap äger kunskapsfrågorna; FF-Spatial äger geodata och QGIS-kontrakt; FFOS eventuell separat auktoriserad samordning. [Kartprogram](KARTOR_OCH_GEOGRAFI.md) · [QGIS-branch](https://github.com/Motherpher/Beredskap/tree/spatial/qgis-heby-uppsala-v1/spatial). Ingen operativ API-/QGIS-körning belagd i branchens källstatus; 0 verifierade kartor. [Integrations- och publiceringsgränser](../governance/CHANGE_ORDER_006_KNOWLEDGE_PLATFORM_AND_GIS.md).

Ideburen är en möjlig kompletterande kunskapskälla, inte nytt ägarskap över Heby eller automatisk användning av nationell engagemangsdata som lokal krisempiri. Inga nya empiriska slutsatser eller offentliga kartprodukter här.

**Nästa arbetsval:** fortsätt med originalbelägg för Del 1 och Del 2, kontrollera respektive artikelpåståenden och kartdatans årgång/åtkomst. Följ faktisk källstatus, inte en färdigställandeprocent. [Generering](HEBY_DASHBOARD_GENERATION.md) · [APS-lokator](heby-aps-locator.json).
