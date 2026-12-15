import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
function render(atlas,readme,loc){const rows=atlas.split("\n").filter(l=>/^\| \*\*MAP-\d+/.test(l)),st=readme.split("\n").filter(l=>/^\| (GIS-gren|FF-Spatial-referenser|Källa\/API|Versionerade|Verifierade kartor|FFOS-synk)/.test(l));if(rows.length!==8||st.length!==6)throw Error("Status needs reconciliation");return `# Heby/Uppsala — APS GIS-dashboard

[← GIS-arbetsyta](../README.md) · [Heby under ytan](https://github.com/Motherpher/Beredskap/blob/main/kunskap/HEBY_DASHBOARD.md) · [Atlas](../ATLAS.md)

**${loc.as_of} · ${rows.length} planerade kartprodukter · status från befintlig branch.** Kartprogram och kontrakt etablerade; inga verifierade kartor eller godkänd API-/QGIS-körning i källstate. Detta är en arbetsnavigation, inte en publicerad atlas eller ny forskningsidentitet.

![Planerad kartportfölj och integrationsläge](generated/overview.svg)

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
function graphic(md,loc){
 const e=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
 const text=(x,y,t,size=18,w=400)=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="#000000">${e(t)}</text>`;
 const rect=(x,y,w,h,fill,stroke="none",rx=9)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
 const rows=[...md.matchAll(/^\| \*\*(MAP-\d+)\*\* \| ([^|]+) \|/gm)];if(rows.length!==8||!md.includes("inga verifierade kartor")||!md.includes("Ingen ny API-körning"))throw Error("GIS status requires reconciliation");
 let b=rect(0,0,800,754,"#F8F7F5")+rect(0,0,800,8,"#018C8B","none",0)+text(28,38,"HEBY / UPPSALA  ·  GIS-ARBETSYTA",14,700)+text(28,80,"Kartportfölj och beredskap",31,700)+text(28,109,"Planerade produkter – inte kartresultat",17);
 b+=rect(28,129,364,82,"#E5F4F1")+text(44,164,rows.length,32,700)+text(44,190,"Planerade kartprodukter",17,700)+rect(408,129,364,82,"#F9E7D8")+text(424,164,"0",32,700)+text(424,190,"Verifierade kartor i snapshot",17,700);
 const labels=["Heby i Uppsala län","Civilsamhällets landskap","Föreningarnas verkliga närhet","Samhällsförutsättningar","Vatten och riskens geografi","Före / under / efter","Svaga signaler","Förutsättnings- och nätverk"];
 rows.forEach((v,i)=>{const x=28+i%2*380,y=236+Math.floor(i/2)*62;b+=rect(x,y,364,52,"#FFFFFF","#018C8B")+text(x+12,y+20,v[1],13,700)+text(x+12,y+40,labels[i],16,700)});
 b+=text(28,517,"VÄG TILL VERIFIERAD KARTA",15,700);
 const steps=[["01","Behörig källa"],["02","Årgång & rätt"],["03","Geometri-QA"],["04","QGIS-test"]];
 steps.forEach((v,i)=>{const x=28+i*190;b+=rect(x,536,174,76,i===0?"#E5F4F1":"#FFFFFF","#018C8B")+text(x+12,561,v[0],14,700)+text(x+12,587,v[1],16,700);if(i<3)b+=`<path d="M${x+174} 574h16" stroke="#018C8B" stroke-width="2"/>`});
 b+=text(28,644,"Inga godkända API-/QGIS-körningar eller publicerade kartor.",17,700)+text(28,670,"Beredskap: kunskapsfrågor  ·  FF-Spatial: geodata och QGIS",16)+text(28,695,"FFOS: separat samordningsauktorisation",16)+text(28,735,"Källa: GIS-APS "+loc.as_of+" · Arbetsgrafik · Visuell attest kvarstår",12);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="754" viewBox="0 0 800 754" role="img" aria-labelledby="t d"><title id="t">Heby Uppsala – planerad kartportfölj</title><desc id="d">Åtta planerade kartprodukter och ingen verifierad karta. Konceptuell arbetsföljd, inte karta.</desc><g font-family="Arial, Helvetica, sans-serif">${b}</g></svg>\n`;
}
const d=path.dirname(fileURLToPath(import.meta.url)),r=p=>fs.readFileSync(path.join(d,p),"utf8"),o=render(r("../ATLAS.md"),r("../README.md"),JSON.parse(r("aps-locator.json")));const svg=graphic(o,JSON.parse(r("aps-locator.json")));if(process.argv.includes("--check")){if(r("README.md")!==o||r("generated/overview.svg")!==svg)throw Error("Stale GIS dashboard")}else{fs.mkdirSync(path.join(d,"generated"),{recursive:true});fs.writeFileSync(path.join(d,"README.md"),o);fs.writeFileSync(path.join(d,"generated/overview.svg"),svg);}console.log("GIS dashboard checked");
