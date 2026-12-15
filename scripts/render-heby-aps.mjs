import fs from "node:fs";
import path from "node:path";
import {fileURLToPath} from "node:url";
function render(input,loc){
const h=JSON.parse(input["sources/registry/HARP_MASTER_INDEX.json"]),d=JSON.parse(input["data/DATA_REQUIREMENTS.json"]),m=JSON.parse(input["roadmap/MILESTONES.json"]),a=input["kunskap/ARGUMENT_OCH_MOTPROVNING.md"].split("\n").filter(l=>/^\| ARG-\d+ \|/.test(l));if(!input["governance/CHANGE_ORDER_006_KNOWLEDGE_PLATFORM_AND_GIS.md"].includes("inte ett institutionellt forskningsprojekt"))throw Error("Identity authority changed");if(!input["article/README.md"].includes("v1.1-disposition och synopsis färdiga"))throw Error("Article status requires reconciliation");if(h.unique_sources!==h.shards.reduce((n,x)=>n+x.count,0))throw Error("Source index mismatch");const dist=Object.entries(d.items.reduce((z,r)=>(z[r.initial_evidence_level]=(z[r.initial_evidence_level]||0)+1,z),{}));const part=Object.entries(d.items.reduce((z,r)=>(z[r.part]=(z[r.part]||0)+1,z),{}));const raw=d.items.filter(x=>x.raw_data_received).length;const esc=v=>String(v??"").replace(/\|/g,"\\|").replace(/\n/g," ");
const md=`# Heby under ytan — APS arbetsdashboard

[← Beredskap](../README.md) · [Beredskaps huvudöversikt](../DASHBOARD.md) · [Fördjupningen](HEBY_UNDER_YTAN.md) · [Artiklar](../article/README.md) · [Källbibliotek](../kallor/README.md)

**Perspektiv på översvämningen 2023 · Kunskapsutveckling och fördjupning · REPOSITORY_NATIVE**

Presentation uppdaterad ${loc.as_of}. Källregistrens senaste daterade underlag ${h.generated_at}. Inte en ny empirisk undersökning, live-status eller formell forskningsorganisation. [Gällande direktiv](../${loc.authority}).

![Källstyrd Heby-översikt](generated/heby-overview.svg)

## Läget i arbetet

| Källor registrerade | HARP RefA klarerade | Databehov | Prövbara argument |
|---:|---:|---:|---:|
| **${h.unique_sources}** | **${h.RefA_cleared}** | **${d.items.length}** | **${a.length}** |

| Produktspår | Dokumenterat läge | Öppna |
|---|---|---|
| Del 1 – Vilken kunskap rann förbi? | Underlagsinsamling och argumentprövning | [Del 1](HEBY_UNDER_YTAN.md) · [Källprotokoll](../research/DEEP_RESEARCH_DEL1_PROMPT.md) |
| Del 2 – Hur ser vi det som bara rinner på? | Civilsamhällets förutsättningar och beredskapsnytta; underlag | [Del 2](CIVILSAMHALLET.md) |
| Artikel 1 – Ett elverks tragedi | Synopsis/storyboard v1.1; faktiskt manus och sakgranskning återstår | [Artikel 1](../article/ARTIKEL_01_SYNOPSIS_STORYBOARD.md) |
| Artikel 2 – Vem tar hand om dem som tar hand om krisen? | Synopsis/storyboard v1.1; faktiskt manus och sakgranskning återstår | [Artikel 2](../article/ARTIKEL_02_SYNOPSIS_STORYBOARD.md) |
| Multinivåatlas | ${loc.spatial.planned_maps} planerade kartprodukter, ${loc.spatial.verified_maps} verifierade i dokumenterad snapshot | [QGIS-dashboard](https://github.com/${loc.repository}/blob/${loc.spatial.branch}/spatial/13-metadata-dashboard/README.md) |
| Kunskapsrapport | Disposition och underlag; inte färdig rapport | [Rapportstruktur](../reports/HEBY_UNDER_YTAN_STRUCTURE.md) |

## 1. Käll- och dataförmåga

${h.raw_records} råa källrecords → ${h.unique_sources} unika käll-ID:n; ${h.aliases_deduplicated} alias deduplicerade enligt masterindex. ${h.RefA_cleared} RefA-klarerade. Automatisk kandidattaggning är inte belägg.

| Evidensnivå i behovsregistret | Poster |
|---|---:|
${dist.map(([k,v])=>`| ${k} – ${d.levels[k]||""} | ${v} |`).join("\n")}

| Del | Databehov |
|---|---:|
${part.map(([k,v])=>`| ${k} | ${v} |`).join("\n")}

${raw} dataposter markerade raw_data_received i behovsregistret; inte ett påstående om alla befintliga data. [Datakatalog](DATA_OCH_BELAGG.md) · [Källmaster](../sources/registry/HARP_MASTER_INDEX.json) · [Registerprotokoll](../governance/HARP_REGISTER_PROTOCOL.md).

### Databehov – väg till belägg
| ID | Del | Önskat underlag | Evidensnivå / status |
|---|---|---|---|
${d.items.map(r=>`| ${r.id} | ${esc(r.part)} | ${esc(r.desired)} | ${r.initial_evidence_level} / ${r.status} |`).join("\n")}

Inga exakta skyddsvärda objektuppgifter eller privata adresser tillförs. Källvägar, luckor och åtkomst finns i [befintligt behovsregister](../data/DATA_REQUIREMENTS.json). Ingen ny källinhämtning genom dashboarden.

## 2. Argument och motprövning
${a.length} prövbara argument; inte ${a.length} slutsatser. [Argumentbank](ARGUMENT_OCH_MOTPROVNING.md).

| ID | Del | Möjligt argument | Status |
|---|---|---|---|
${a.join("\n")}

## 3. Arbetsnavigation och milstolpar
| Milstolpe | Kunskapsresultat | Registerstatus |
|---|---|---|
${m.milestones.map(r=>`| [${r.id} · ${r.title}](${r.github_issue_url}) | ${esc(r.deliverable)} | ${r.status} |`).join("\n")}

Status från milstolpsregistret ${m.generated_at}; inte en ny avläsning av ärendenas live-status. Befintliga WP00–23 ändras inte. [Roadmap](../roadmap/MASTER_ROADMAP.md).

## 4. Redaktionell arbetsyta
Artiklarna är samhällsessäer inom kunskapsutveckling. [Redaktionell brief](../article/README.md) · [Källor som driver berättelsen](../article/KALLOR_I_BERATTELSEN.md). Nästa sakliga steg är att pröva centrala påståenden mot original, motargument och relevant sakkunskap, inte att färdigförklara text eller lägga en godtycklig källkvot.

## 5. GIS och relation till Ideburen
Beredskap äger kunskapsfrågorna; FF-Spatial äger geodata och QGIS-kontrakt; FFOS eventuell separat auktoriserad samordning. [Kartprogram](KARTOR_OCH_GEOGRAFI.md) · [QGIS-branch](https://github.com/${loc.repository}/tree/${loc.spatial.branch}/spatial). Ingen operativ API-/QGIS-körning belagd i branchens källstatus; ${loc.spatial.verified_maps} verifierade kartor. [Integrations- och publiceringsgränser](../${loc.authority}).

Ideburen är en möjlig kompletterande kunskapskälla, inte nytt ägarskap över Heby eller automatisk användning av nationell engagemangsdata som lokal krisempiri. Inga nya empiriska slutsatser eller offentliga kartprodukter här.

**Nästa arbetsval:** fortsätt med originalbelägg för Del 1 och Del 2, kontrollera respektive artikelpåståenden och kartdatans årgång/åtkomst. Följ faktisk källstatus, inte en färdigställandeprocent. [Generering](HEBY_DASHBOARD_GENERATION.md) · [APS-lokator](heby-aps-locator.json).
`;
return {md,counts:{sources:h.unique_sources,refa:h.RefA_cleared,data:d.items.length,args:a.length,milestones:m.milestones.length,raw}};
}
function graphic(c,l){
 const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
 const txt=(x,y,t,size=18,w=400,fill="#000000")=>`<text x="${x}" y="${y}" font-size="${size}" font-weight="${w}" fill="${fill}">${esc(t)}</text>`;
 const rect=(x,y,w,h,fill,stroke="none",rx=10)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
 let b=rect(0,0,800,746,"#F8F7F5")+rect(0,0,800,8,"#018C8B","none",0)+txt(28,38,"BEREDSKAP  /  KUNSKAPSUTVECKLING",13,700,"#8E3B00")+txt(28,78,"Heby under ytan",33,700)+txt(28,106,"Översvämningen 2023 • kunskapsläge, inte färdig empiri",17);
 const cards=[[c.sources,"Unika käll-ID:n"],[c.refa,"RefA-klarerade"],[c.data,"Databehov"],[c.args,"Prövbara argument"]];
 cards.forEach(([n,k],i)=>{const x=28+i%2*380,y=130+Math.floor(i/2)*94;b+=rect(x,y,364,82,i%2?"#F9E7D8":"#E5F4F1")+txt(x+16,y+35,n,31,700)+txt(x+16,y+60,k,17,700)});
 b+=txt(28,340,"TVÅ FÖRDJUPNINGAR",15,700,"#8E3B00");
 b+=rect(28,354,364,120,"#FFFFFF","#018C8B")+txt(44,380,"DEL 1  /  Vilken kunskap rann förbi?",16,700)+txt(44,407,"Naturgeografi · risk · historik",16)+txt(44,432,"Beslut och konsekvenskedja",16)+txt(44,457,"Underlagsinsamling",15,700);
 b+=rect(408,354,364,120,"#FFFFFF","#018C8B")+txt(424,380,"DEL 2  /  Civilsamhället",16,700)+txt(424,407,"Kapacitet · närhet · resurser",16)+txt(424,432,"Samverkan och återkoppling",16)+txt(424,457,"Underlagsinsamling",15,700);
 b+=rect(28,492,744,110,"#E5F4F1")+txt(44,520,"GIS / MULTINIVÅATLAS",16,700)+txt(44,556,`${l.spatial.planned_maps} planerade kartprodukter   /   ${l.spatial.verified_maps} verifierade`,25,700)+txt(44,582,"Ingen godkänd API-/QGIS-körning i källsnapshot.",15);
 b+=txt(28,636,"Nästa steg",20,700)+txt(28,663,"Pröva originalbelägg, artikelpåståenden och kartdatans årgång.",17)+txt(28,689,"Ingen rapport, karta eller hypotes är färdigförklarad.",16)+txt(28,726,"Källa: Heby APS · "+l.as_of+" · Arbetsgrafik, visuell attest kvarstår",12);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="746" viewBox="0 0 800 746" role="img" aria-labelledby="t d"><title id="t">Heby under ytan — kunskapsöversikt</title><desc id="d">Källantal, fördjupningar och GIS-status från befintlig daterad källstate.</desc><g font-family="Arial, Helvetica, sans-serif">${b}</g></svg>\n`;
}
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),".."),read=p=>fs.readFileSync(path.join(root,p),"utf8");const s=JSON.parse(read("kunskap/heby-aps-locator.json")),input=Object.fromEntries(["sources/registry/HARP_MASTER_INDEX.json","data/DATA_REQUIREMENTS.json","roadmap/MILESTONES.json","kunskap/ARGUMENT_OCH_MOTPROVNING.md","article/README.md","kunskap/HEBY_UNDER_YTAN.md","governance/CHANGE_ORDER_006_KNOWLEDGE_PLATFORM_AND_GIS.md"].map(p=>[p,read(p)])),o=render(input,s);const svg=graphic(o.counts,s), target="kunskap/generated/heby-overview.svg";if(process.argv.includes("--check")){if(read("kunskap/HEBY_DASHBOARD.md")!==o.md||read(target)!==svg)throw Error("Stale Heby dashboard")}else{fs.mkdirSync(path.join(root,"kunskap/generated"),{recursive:true});fs.writeFileSync(path.join(root,"kunskap/HEBY_DASHBOARD.md"),o.md);fs.writeFileSync(path.join(root,target),svg)}console.log(JSON.stringify(o.counts));
