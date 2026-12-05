// Vygenerováno z návrhu na plátně (IntegraceApi.dc.html). Úpravy obsahu dělejte zde nebo později v Sanity.
// S bezUvodu vynechá svůj úvod: varianta stránky /varianta-integrace má místo něj IntegraceZivyUvod.
import Link from 'next/link'

export default function IntegraceApiPage({ bezUvodu = false }: { bezUvodu?: boolean }) {
  return (
    <>
{!bezUvodu && (
<section style={{ backgroundColor: "#F5F8FA", backgroundImage: "linear-gradient(#E3EAF0 1px, transparent 1px), linear-gradient(90deg, #E3EAF0 1px, transparent 1px)", backgroundSize: "32px 32px", borderBottom: "1px solid #E3E8ED" }}>
<div className="hero-wrap" style={{ maxWidth: "1200px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "clamp(24px, 4vh, 40px)" }}>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: "20px 56px", alignItems: "end" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div className="hero-eyebrow" style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Integrace a API</span>
</div>
<h1 className="hero-h1-stranka" style={{ margin: "0", lineHeight: "1.04", letterSpacing: "-0.025em", fontWeight: "700", textWrap: "balance" }}>Napojí se na systémy, které už používáte</h1>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<p className="hero-lead" style={{ margin: "0", fontSize: "1.1rem", lineHeight: "1.5", color: "#33424F", maxWidth: "40em" }}>AristoTelos má propracované API pro import i export dat. Vymění si data s personálním, mzdovým a docházkovým systémem, s telefonní platformou i datovým skladem. Napojení zajistíme my, nebo si ho vaše IT udělá samo.</p>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
<a href="#demo" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 26px", borderRadius: "8px", background: "#0072A3", color: "#FFFFFF", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Probrat napojení s IT</a>
<a href="#praxe" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 24px", borderRadius: "8px", background: "#FFFFFF", border: "1px solid #C5D0D9", color: "#0E1A24", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Napojení z praxe</a>
</div>
</div>
</div>
<div className="flow" style={{ display: "flex", alignItems: "stretch", gap: "20px" }}>
<div style={{ flex: "1 1 0", minWidth: "0", width: "100%", boxSizing: "border-box", background: "#FFFFFF", border: "1px solid #D5DEE6", borderRadius: "14px", padding: "16px 20px 8px", display: "flex", flexDirection: "column", gap: "4px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "12.5px", color: "#4A5866", letterSpacing: "0.06em", textTransform: "uppercase" }}>Do AristoTela</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Personální systém</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>organizační struktura a zaměstnanci</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Active Directory a LDAP</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>role, oprávnění, jednotné přihlášení</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Telefonní platformy</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>Genesys, Cisco, Daktela, Sprinkl</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Pokladny a obchodní systémy</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>návštěvnost a prodeje</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Docházkové systémy</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>příchody a odchody online</span>
</li>
</ul>
</div>
<span className="flow-arrow" aria-hidden="true" style={{ flex: "none", alignSelf: "center", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "28px", color: "#FF6633", lineHeight: "1" }}>
</span>
<div style={{ flex: "1 1 0", minWidth: "0", width: "100%", boxSizing: "border-box", background: "#0E1A24", color: "#FFFFFF", borderRadius: "14px", padding: "22px", display: "flex", flexDirection: "column", justifyContent: "center", gap: "12px", boxShadow: "0 28px 56px -28px rgba(14, 26, 36, 0.4)" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "12.5px", color: "#FF8A2B", letterSpacing: "0.06em", textTransform: "uppercase" }}>AristoTelos API</span>
<span style={{ fontSize: "1.25rem", fontWeight: "700", lineHeight: "1.2" }}>Plán směn, docházka a data o provozu na jednom místě</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "6px", fontSize: "13.5px", color: "#C3CED7" }}>
<li>Import a export přes API a webové služby</li>
<li>Přímé napojení na databázi</li>
<li>Výměna souborů CSV a XLS</li>
<li>Automaticky v nastavených intervalech</li>
</ul>
</div>
<span className="flow-arrow" aria-hidden="true" style={{ flex: "none", alignSelf: "center", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "28px", color: "#FF6633", lineHeight: "1" }}>
</span>
<div style={{ flex: "1 1 0", minWidth: "0", width: "100%", boxSizing: "border-box", background: "#FFFFFF", border: "1px solid #D5DEE6", borderRadius: "14px", padding: "16px 20px 8px", display: "flex", flexDirection: "column", gap: "4px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "12.5px", color: "#4A5866", letterSpacing: "0.06em", textTransform: "uppercase" }}>Z AristoTela</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0" }}>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Mzdový systém</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>odpracovaný čas, příplatky, odměny</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Datový sklad a BI</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>výsledky všech reportů</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>ERP a provozní systémy</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>práce podle naplánovaných směn</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "0", padding: "7px 0", borderTop: "1px solid #E3E8ED" }}>
<span style={{ fontWeight: "600", fontSize: "14.5px", lineHeight: "1.35" }}>Interní systémy</span>
<span className="flow-popis" style={{ fontSize: "12.5px", lineHeight: "1.35", color: "#4A5866" }}>cokoli dalšího přes API</span>
</li>
</ul>
</div>
</div>
</div>
</section>

)}
<section style={{ padding: "104px 0", background: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Tři způsoby napojení</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Vyberete ten, který se hodí vašemu IT</h2>
<p style={{ margin: "0", fontSize: "1.1rem", color: "#33424F" }}>Každý zákazník má jiné systémy a jiné možnosti IT. Proto AristoTelos umí data vyměňovat třemi způsoby a můžete je kombinovat.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "20px" }}>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(18px, 3vh, 32px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", color: "#FF6633", fontWeight: "600" }}>01</span>
<h3 style={{ margin: "0", fontSize: "1.3rem", fontWeight: "700", letterSpacing: "-0.01em" }}>API a webové služby</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Import i export dat přes API. Výsledky všech reportů jsou přes API dostupné i pro vaše další systémy.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(18px, 3vh, 32px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", color: "#FF6633", fontWeight: "600" }}>02</span>
<h3 style={{ margin: "0", fontSize: "1.3rem", fontWeight: "700", letterSpacing: "-0.01em" }}>Přímo do databáze</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Když je to pro vaše IT jednodušší, napojíme se přímo na databázi zdrojového systému.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(18px, 3vh, 32px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", color: "#FF6633", fontWeight: "600" }}>03</span>
<h3 style={{ margin: "0", fontSize: "1.3rem", fontWeight: "700", letterSpacing: "-0.01em" }}>Výměna souborů</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Soubory CSV nebo XLS se načítají automaticky v nastavených intervalech. U jednoho z klientů stačil Excel, bez zásahu do IT.</p>
</div>
</div>
</div>
</section>

<section style={{ padding: "104px 0", background: "#F5F8FA", borderTop: "1px solid #E3E8ED", borderBottom: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Co napojujeme</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Odkud AristoTelos data bere a kam je posílá</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(260px, 100%), 1fr))", gap: "20px" }}>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Personální systém</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Organizační struktura a zaměstnanci. Změny v personálním systému se do plánu propíšou samy.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Přihlášení a role</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Active Directory a LDAP, jednotné přihlášení přes Microsoft nebo Google (SAML, OpenID Connect). Role podle organizační struktury.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Telefonní platformy</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Genesys, Cisco, Daktela a Sprinkl. Historie hovorů pro předpověď a online stavy operátorů pro kontrolu plánu.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Pokladní, obchodní a skladové systémy</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Návštěvnost a prodeje po prodejnách nebo pracovní položky ze skladu jako podklad pro předpověď potřeby pracovníků.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Docházkové systémy</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Příchody, odchody a stavy zaměstnanců online, třeba ze systému Astea. AristoTelos je porovná s plánem.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Mzdy</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Odpracovaný čas, příplatky a odměny po uzavření měsíce, například do SAP nebo OKbase.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Datový sklad a BI</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Výsledky reportů pro reporting v nástrojích, které už používáte.</p>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px" }}>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Výkonnostní data</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Podklady pro KPI a variabilní složku mzdy podle odpracovaných hodin a výsledků.</p>
</div>
</div>
</div>
</section>

<section id="praxe" aria-labelledby="i-praxe" style={{ padding: "104px 0", background: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Napojení z praxe</span>
</div>
<h2 id="i-praxe" style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Co už u zákazníků běží</h2>
</div>
<div style={{ overflowX: "auto", WebkitOverflowScrolling: "touch" }}>
<table style={{ width: "100%", minWidth: "720px", borderCollapse: "collapse", fontSize: "15.5px" }}>
<caption style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>Napojení AristoTela u zákazníků</caption>
<thead>
<tr>
<th scope="col" style={{ padding: "0 16px 10px", borderBottom: "1px solid #C5D0D9", textAlign: "left", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "12px", fontWeight: "500", letterSpacing: "0.05em", textTransform: "uppercase", color: "#4A5866" }}>Zákazník</th>
<th scope="col" style={{ padding: "0 16px 10px", borderBottom: "1px solid #C5D0D9", textAlign: "left", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "12px", fontWeight: "500", letterSpacing: "0.05em", textTransform: "uppercase", color: "#4A5866" }}>Systém</th>
<th scope="col" style={{ padding: "0 16px 10px", borderBottom: "1px solid #C5D0D9", textAlign: "left", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "12px", fontWeight: "500", letterSpacing: "0.05em", textTransform: "uppercase", color: "#4A5866" }}>Směr</th>
<th scope="col" style={{ padding: "0 16px 10px", borderBottom: "1px solid #C5D0D9", textAlign: "left", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "12px", fontWeight: "500", letterSpacing: "0.05em", textTransform: "uppercase", color: "#4A5866" }}>Co se přenáší</th>
</tr>
</thead>
<tbody>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>Albert</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>SAP</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>z AristoTela →</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>mzdové podklady po uzavření měsíce</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>T-Mobile</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>Sprinkl</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>→ do AristoTela</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>data z ústředny pro předpověď</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>T-Mobile</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>SAP</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>z AristoTela →</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>docházka a podklady pro mzdy</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>ČSOB</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>Genesys</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>→ do AristoTela</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>data o hovorech</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>innogy</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>Cisco</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>→ do AristoTela</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>data o hovorech</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>Kooperativa</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>Cisco</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>→ do AristoTela</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>data o hovorech</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>AXA Assistance</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>Sprinkl</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>→ do AristoTela</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>data o hovorech</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>Benu Lékárny</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>interní systémy</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>↔ oběma směry</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>data pro plán lékáren</td>
</tr>
<tr>
<th scope="row" style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", textAlign: "left", fontWeight: "600" }}>Sconto Nábytek</th>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontWeight: "500" }}>Astea</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13.5px", color: "#006E99" }}>→ do AristoTela</td>
<td style={{ padding: "clamp(5px, 1vh, 14px) 16px", borderBottom: "1px solid #E3E8ED", verticalAlign: "top", color: "#4A5866" }}>docházka pro porovnání s plánem</td>
</tr>
</tbody>
</table>
</div>
</div>
</section>

<section style={{ padding: "104px 0", background: "#F5F8FA", borderTop: "1px solid #E3E8ED", borderBottom: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Kdo napojení udělá</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>My, nebo vaše IT. Jak vám to vyhovuje.</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "20px" }}>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(18px, 3vh, 32px)", display: "flex", flexDirection: "column", gap: "14px" }}>
<h3 style={{ margin: "0", fontSize: "1.4rem", fontWeight: "700", letterSpacing: "-0.01em" }}>Napojení zajistíme my</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Je součástí nasazení. Nastavíme ho ve druhé etapě spolu s pravidly plánování a otestujeme ho před spuštěním.</p>
<ul style={{ listStyle: "none", margin: "4px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
<li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "3px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Analýza vašich systémů a dat</span>
</li>
<li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "3px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Nastavení napojení</span>
</li>
<li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "3px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Testy před spuštěním</span>
</li>
</ul>
</div>
<div style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(18px, 3vh, 32px)", display: "flex", flexDirection: "column", gap: "14px" }}>
<h3 style={{ margin: "0", fontSize: "1.4rem", fontWeight: "700", letterSpacing: "-0.01em" }}>Napojení udělá vaše IT</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>API je připravené na to, aby si ho vaše IT napojilo samo, ve vlastním tempu.</p>
<ul style={{ listStyle: "none", margin: "4px 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15.5px" }}>
<li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "3px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Import i export přes API a webové služby</span>
</li>
<li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "3px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Výsledky všech reportů přes API</span>
</li>
<li style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "3px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>API pro plán směn a požadavky, agentury, objem práce, stavy zaměstnanců i hromadnou synchronizaci</span>
</li>
</ul>
<p style={{ margin: "0", padding: "clamp(5px, 1vh, 14px) 16px", background: "#F5F8FA", borderRadius: "10px", fontSize: "15px", color: "#33424F" }}>
<strong style={{ color: "#0E1A24" }}>Dokumentace API:</strong> dostanete ji jako zákazník.</p>
</div>
</div>
</div>
</section>

<section aria-labelledby="i-faq" style={{ padding: "104px 0", background: "#FFFFFF" }}>
<div style={{ maxWidth: "880px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "32px" }}>
<h2 id="i-faq" style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Časté otázky k napojení</h2>
<div className="faq-mrizka" style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #D5DEE6" }}>
<details open style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Má AristoTelos API?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Ano. Import i export dat přes API a webové služby. API pokrývá plán směn a požadavky, agentury a volné směny, reporty, objem práce a předpovědi, stavy zaměstnanců a hromadnou synchronizaci zaměstnanců a organizace. Dokumentaci API poskytujeme zákazníkům.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Nemáme volnou kapacitu IT. Jde to i bez ní?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Ano. Napojení zajistíme my, nebo stačí výměna souborů CSV a XLS. U jednoho z klientů stačila výměna přes Excel, bez zásahu do IT.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Jak často se data přenášejí?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Import běží automaticky v nastavených intervalech. Příchody a odchody z docházkových systémů mohou přicházet online.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Jak poznáme, že se import nepovedl?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Každý import AristoTelos zkontroluje a zapíše do logu. U každé úlohy vidíte stav, počty zpracovaných záznamů a chyby, které je potřeba opravit ve zdrojových datech.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Na jaké telefonní platformy se napojíte?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Máme napojení na Genesys, Cisco, Daktelu a Sprinkl. Další platformy napojíme přes API.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Umí AristoTelos synchronizaci s Office 365?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Ano. Plán směn umí synchronizovat s Office 365. Přihlášení funguje přes Microsoft Entra ID.</p>
</details>
</div>
</div>
</section>

<section id="demo" style={{ padding: "96px 0", background: "#0E1A24", color: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "640px" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<h2 style={{ margin: "0", fontSize: "clamp(1.65rem, min(3.2vw, 5vh), 2.7rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Projdeme napojení s vaším IT</h2>
<p style={{ margin: "0", fontSize: "1.1rem", color: "#C3CED7" }}>Ukážeme, jak by AristoTelos komunikoval s vašimi systémy, a navrhneme nejjednodušší cestu. Bez závazků.</p>
</div>
<Link href="/#demo" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 26px", borderRadius: "8px", background: "#FFFFFF", color: "#0E1A24", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Domluvit ukázku</Link>
</div>
</section>
    </>
  )
}
