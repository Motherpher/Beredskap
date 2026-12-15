# Heby/Uppsala — APS GIS-dashboard

[← GIS-arbetsyta](../README.md) · [Heby under ytan](https://github.com/Motherpher/Beredskap/blob/main/kunskap/HEBY_DASHBOARD.md) · [Atlas](../ATLAS.md)

**2026-12-14 · 8 planerade kartprodukter · status från befintlig branch.** Kartprogram och kontrakt etablerade; inga verifierade kartor eller godkänd API-/QGIS-körning i källstate. Detta är en arbetsnavigation, inte en publicerad atlas eller ny forskningsidentitet.

![Planerad kartportfölj och integrationsläge](generated/overview.svg)

## Kartportfölj
| ID | Kartprodukt | Fråga | Geo-/tidsnivå | Acceptans |
|---|---|---|---|---|
| **MAP-01** | Heby i Uppsala län | Var ligger Heby i regionens naturgeografiska, administrativa och sociala kontext? | Län → kommun → delområde, flera årgångar | Auktoritativt län/kommununderlag, CRS och datum |
| **MAP-02** | Civilsamhällets landskap | Vilka typer av *aktiva* idéburna aktörer kan beläggas och på vilken geografisk nivå? | Heby + län, 2000–2026 | Definition aktiv, registerbias, offentlig källåtkomst |
| **MAP-03** | Föreningarnas verkliga närhet | Hur skiljer sig juridisk hemvist, lokal, verksamhetsområde och mobilitet? | Kommun / aggregerad delnivå | Ej punkt från registreringsadress utan verifiering |
| **MAP-04** | Samhällsförutsättningar och delaktighet | Vilka strukturella möjligheter och hinder finns för deltagande och tillgänglighet? | Län / kommun / aggregerat område | Småtalsskydd, denominatorkontroll, jämförbar tid |
| **MAP-05** | Vatten och riskens geografi | Hur varierar terräng, hydrologi och historiska/modelldefinierade risker? | Örsundaån/Tämnarån separat, 1900–2026 | Modelltyp, scenario och geografi tydligt åtskilda |
| **MAP-06** | Före/under/efter | Hur förändras verksamhet, samhällsfunktion och återhämtning över tid? | 2022–2026 och historiska punkter | Verifierad panel/vintage, inga jämförelser med trasiga tidsserier |
| **MAP-07** | Svaga signaler i landskapet | Var finns säkert dokumenterade observationer som kompletterar offentlig mätdata? | Aggregerat och tidsmärkt, ev. civildatakälla | Samtycke, bias/coverage, myndighetsverifiering skild från observation |
| **MAP-08** | Förutsättnings- och samverkansnätverk | Vilka *möjliga* indirekt möjliggörande resurser och relationer kan analyseras? | Län/kommun och nätverksrepresentation | Ingen fiktiv aktiv insats, kartrelationer explicit belagda |

Ingen av kartorna får behandlas som verifierat resultat enbart för att den finns i atlasplanen. [Atlasens metod](../ATLAS.md).

## Faktiskt dokumenterad integrationsstatus
| Komponent | Nu |
|---|---|
| GIS-gren, uppdragsram, atlasplan | **Strukturerad** |
| FF-Spatial-referenser, schemakompatibla krav och read-only-jobb | **Förberedda** |
| Källa/API-autentisering för Heby | **Inte utförd** |
| Versionerade faktiska Heby/regiongeometrier i denna gren | **Inga** |
| Verifierade kartor / driftsatt QGIS-projekt | **Inga** |
| FFOS-synk/dispatch | **Inte auktoriserat eller genomfört** |

## Väg till användbar karta
[Datakällor](../DATA_SOURCES.md) · [API-admission](../API_ADMISSION.md) · [Lagermodell](../LAYER_MODEL.md) · [Acceptans](../QA_ACCEPTANCE.md) · [Integritet och publicering](../PRIVACY_AND_RELEASE.md) · [Pilot](../PILOT_GUIDE.md).

Beredskap äger kunskapsfrågorna. FF-Spatial äger geodata och QGIS-kontrakt; FFOS kräver separat samordningsauktorisation. [Korsrepo-kontrakt](../CROSS_REPO_CONTRACT.md).

## Samordning
[Beredskap #12](https://github.com/Motherpher/Beredskap/issues/12) · [FF-Spatial #51](https://github.com/Motherpher/FF-Spatial/issues/51) · [FFOS #127](https://github.com/Motherpher/FFOS/issues/127) · [PR #11](https://github.com/Motherpher/Beredskap/pull/11). Ingen live-status för ärenden infererad.

Nästa steg enligt pilot och acceptans: behörig källåtkomst, validera årgång/rättigheter och geometri, därefter testa faktisk kartproduktion. Ingen ny API-körning, kartpublicering eller runtime-admission.
