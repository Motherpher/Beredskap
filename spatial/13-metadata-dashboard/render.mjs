import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
function render(atlas,readme,loc){const rows=atlas.split("\n").filter(l=>/^\| \*\*MAP-\d+/.test(l)),st=readme.split("\n").filter(l=>/^\| (GIS-gren|FF-Spatial-referenser|Källa\/API|Versionerade|Verifierade kartor|FFOS-synk)/.test(l));if(rows.length!==8||st.length!==6)throw Error("Status needs reconciliation");return `# Heby/Uppsala — APS GIS-dashboard

[← GIS-arbetsyta](../README.md) · [Heby under ytan](https://github.com/Motherpher/Beredskap/blob/main/kunskap/HEBY_DASHBOARD.md) · [Atlas](../ATLAS.md)

**${loc.as_of} · ${rows.length} planerade kartprodukter · status från befintlig branch.** Kartprogram och kontrakt etablerade; inga verifierade kartor eller godkänd API-/QGIS-körning i källstate. Detta är en arbetsnavigation, inte en publicerad atlas eller ny forskningsidentitet.

## Kartportfölj
| ID | Kartprodukt | Fråga | Geo-/tidsnivå | Acceptans |
|---|---|---|---|---|
${rows.join("\n")}

Ingen av kartorna får behandlas som verifierat resultat enbart för att den finns i atlasplanen. [Atlasens metod](../ATLAS.md).

## Faktiskt dokumenterad integrationsstatus
| Komponent | Nu |
|---|---|
${st.join("\n")}

## Väg till användbar karta
[Datakällor](../DATA_SOURCES.md) · [API-admission](../API_ADMISSION.md) · [Lagermodell](../LAYER_MODEL.md) · [Acceptans](../QA_ACCEPTANCE.md) · [Integritet och publicering](../PRIVACY_AND_RELEASE.md) · [Pilot](../PILOT_GUIDE.md).

Beredskap äger kunskapsfrågorna. FF-Spatial äger geodata och QGIS-kontrakt; FFOS kräver separat samordningsauktorisation. [Korsrepo-kontrakt](../CROSS_REPO_CONTRACT.md).

## Samordning
[Beredskap #12](https://github.com/Motherpher/Beredskap/issues/12) · [FF-Spatial #51](https://github.com/Motherpher/FF-Spatial/issues/51) · [FFOS #127](https://github.com/Motherpher/FFOS/issues/127) · [PR #11](https://github.com/Motherpher/Beredskap/pull/11). Ingen live-status för ärenden infererad.

Nästa steg enligt pilot och acceptans: behörig källåtkomst, validera årgång/rättigheter och geometri, därefter testa faktisk kartproduktion. Ingen ny API-körning, kartpublicering eller runtime-admission.
`}
const d=path.dirname(fileURLToPath(import.meta.url)),r=p=>fs.readFileSync(path.join(d,p),"utf8"),o=render(r("../ATLAS.md"),r("../README.md"),JSON.parse(r("aps-locator.json")));if(process.argv.includes("--check")){if(r("README.md")!==o)throw Error("Stale GIS dashboard")}else fs.writeFileSync(path.join(d,"README.md"),o);console.log("GIS dashboard checked");
