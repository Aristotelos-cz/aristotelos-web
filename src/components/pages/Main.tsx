/* eslint-disable @next/next/no-img-element */
// Vygenerováno z návrhu na plátně (Main.dc.html). Úpravy obsahu dělejte zde nebo později v Sanity.
import Link from 'next/link'

// bezUvodu: varianta úvodní stránky (/varianta-uvodu) má vlastní úvod, ostatní části jsou společné
export default function MainPage({ bezUvodu = false }: { bezUvodu?: boolean }) {
  return (
    <>
{!bezUvodu && (
<section style={{ backgroundColor: "#F5F8FA", backgroundImage: "linear-gradient(#E3EAF0 1px, transparent 1px), linear-gradient(90deg, #E3EAF0 1px, transparent 1px)", backgroundSize: "32px 32px", borderBottom: "1px solid #E3E8ED" }}>
<div className="hero-grid" style={{ maxWidth: "1200px", margin: "0 auto" }}>
<div className="hero-text" style={{ display: "flex", flexDirection: "column" }}>
<div className="hero-eyebrow" style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Plánování směn a docházka</span>
</div>
<h1 className="hero-h1" style={{ margin: "0", lineHeight: "1.05", letterSpacing: "-0.025em", fontWeight: "700", textWrap: "balance" }}>Plán směn za hodiny, ne za dny. <span style={{ color: "#006E99" }}>S jistotou zákoníku práce.</span>
</h1>
<p className="hero-lead" style={{ margin: "0", fontSize: "1.1rem", lineHeight: "1.5", color: "#33424F", maxWidth: "36em" }}>AristoTelos předpoví objem práce, spočítá potřebný počet pracovníků a sám naplánuje směny tak, aby seděl provoz, náklady i přání zaměstnanců. Docházka a podklady pro mzdy jsou ve stejném systému.</p>
<ul className="hero-body" style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "minmax(0, 1fr)", gap: "8px", fontSize: "15px", fontWeight: "500", color: "#33424F" }}>
<li style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<rect x="5.5" y="1.5" width="9" height="17" rx="2" style={{ fill: "none", stroke: "#006E99", strokeWidth: "1.6" }}>
</rect>
<path d="M8.5 15.5h3" style={{ fill: "none", stroke: "#006E99", strokeWidth: "1.6", strokeLinecap: "round" }}>
</path>
</svg>Mobilní aplikace pro iOS a Android</li>
<li style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>Plán podle zákoníku práce</li>
<li style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<circle cx="10" cy="10" r="7.5" style={{ fill: "none", stroke: "#006E99", strokeWidth: "1.6" }}>
</circle>
<path d="M10 5.5V10l3 2" style={{ fill: "none", stroke: "#006E99", strokeWidth: "1.6", strokeLinecap: "round" }}>
</path>
</svg>Docházka a podklady pro mzdy</li>
<li style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
<svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M7 5.5L2.5 10L7 14.5M13 5.5l4.5 4.5L13 14.5" style={{ fill: "none", stroke: "#006E99", strokeWidth: "1.8", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>Otevřené API a napojení na vaše systémy</li>
</ul>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
<a href="#demo" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 26px", borderRadius: "8px", background: "#0072A3", color: "#FFFFFF", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Domluvit ukázku</a>
<a href="#produkt" style={{ display: "inline-flex", alignItems: "center", minHeight: "52px", padding: "0 24px", borderRadius: "8px", background: "#FFFFFF", border: "1px solid #C5D0D9", color: "#0E1A24", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Jak AristoTelos funguje</a>
</div>
<p className="hero-trust" style={{ margin: "0", fontSize: "14.5px", color: "#4A5866" }}>Spoléhají na něj Albert, Benu, ČSOB, T-Mobile, Kooperativa a další.</p>
</div>
<figure style={{ margin: "0", position: "relative", paddingBottom: "44px" }}>
<div style={{ marginRight: "clamp(0px, 8vw, 104px)", background: "#FFFFFF", border: "1px solid #D5DEE6", borderRadius: "12px", overflow: "hidden", boxShadow: "0 28px 56px -28px rgba(14, 26, 36, 0.32)" }}>
<div aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "6px", height: "24px", padding: "0 12px", background: "#EEF2F5", borderBottom: "1px solid #DCE3E9" }}>
<span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C5D0D9" }}>
</span>
<span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C5D0D9" }}>
</span>
<span style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#C5D0D9" }}>
</span>
</div>
<img src="/screens/plan-smen-pozadavky.webp" alt="Plán směn v AristoTelu: měsíční plán týmu se směnami a pod každým zaměstnancem jeho požadavky na dovolenou a volno" width="1500" height="785" fetchPriority="high" style={{ display: "block", width: "100%", height: "auto" }} />
</div>
<div className="hero-phone" style={{ position: "absolute", right: "0", bottom: "0", width: "clamp(120px, 11.5vw, 158px)", border: "7px solid #0E1A24", borderRadius: "26px", background: "#FFFFFF", overflow: "hidden", boxShadow: "0 28px 56px -20px rgba(14, 26, 36, 0.5)" }}>
<img src="/screens/mobil-moje-smeny.webp" alt="Mobilní aplikace AristoTelos: přehled Moje směny s činnostmi a přestávkou" width="585" height="1266" fetchPriority="high" style={{ display: "block", width: "100%", height: "auto" }} />
</div>
</figure>
</div>
</section>
)}

<section aria-labelledby="loga-nadpis" style={{ padding: "72px 0", background: "#FFFFFF", borderBottom: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "6px", textAlign: "center" }}>
<h2 id="loga-nadpis" style={{ margin: "0", fontSize: "1.4rem", fontWeight: "600", letterSpacing: "-0.01em" }}>Plánujeme směny pro více než 20 000 pracovníků</h2>
<p style={{ margin: "0", color: "#4A5866", fontSize: "15.5px" }}>Banky, pojišťovny, obchodní řetězce, lékárny, energetika i státní správa</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(128px, 100%), 1fr))", gap: "10px" }}>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/albert.png" alt="Albert" style={{ maxHeight: "38px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/benu.svg" alt="Benu Lékárny" style={{ maxHeight: "30px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/csob.svg" alt="ČSOB" style={{ maxHeight: "40px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/t-mobile.svg" alt="T-Mobile" style={{ maxHeight: "40px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/kooperativa.svg" alt="Kooperativa" style={{ maxHeight: "42px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/innogy.svg" alt="innogy" style={{ maxHeight: "46px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/axa-assistance.svg" alt="AXA Assistance" style={{ maxHeight: "38px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/conectart.svg" alt="Conectart" style={{ maxHeight: "34px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/generali-ceska-pojistovna.svg" alt="Generali Česká pojišťovna" style={{ maxHeight: "30px", maxWidth: "120px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/air-bank.svg" alt="Air Bank" style={{ maxHeight: "34px", maxWidth: "104px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/allianz.svg" alt="Allianz" style={{ maxHeight: "26px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/allianz-partners.png" alt="Allianz Partners" style={{ maxHeight: "26px", maxWidth: "120px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/redion.svg" alt="Redion (dříve Europ Assistance)" style={{ maxHeight: "24px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/uniqa.svg" alt="UNIQA" style={{ maxHeight: "26px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/csob-stavebni-sporitelna.png" alt="ČSOB Stavební spořitelna" style={{ maxHeight: "40px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/prazska-energetika.svg" alt="Pražská energetika" style={{ maxHeight: "40px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/eon.svg" alt="E.ON" style={{ maxHeight: "26px", maxWidth: "92px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/flyok.png" alt="FlyOK" style={{ maxHeight: "40px", maxWidth: "104px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/alza.svg" alt="Alza.cz" style={{ maxHeight: "34px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/interhome.svg" alt="Interhome" style={{ maxHeight: "26px", maxWidth: "120px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/sconto.svg" alt="Sconto Nábytek" style={{ maxHeight: "42px", maxWidth: "104px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/kiwi.svg" alt="Kiwi.com" style={{ maxHeight: "38px", maxWidth: "112px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/rohlik.svg" alt="Rohlik.cz" style={{ maxHeight: "38px", maxWidth: "96px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/probacni-a-mediacni-sluzba.svg" alt="Probační a mediační služba" style={{ maxHeight: "28px", maxWidth: "128px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
<div style={{ height: "72px", display: "flex", alignItems: "center", justifyContent: "center", padding: "10px" }}>
<img src="/logos/ministerstvo-spravedlnosti.svg" alt="Ministerstvo spravedlnosti" style={{ maxHeight: "30px", maxWidth: "128px", filter: "grayscale(1)", opacity: "0.72" }} loading="lazy" />
</div>
</div>
</div>
</section>

<section id="problem" style={{ padding: "104px 0", background: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: "clamp(24px, 4.8vh, 56px)", alignItems: "center" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Problém</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Plánování směn v Excelu stojí vedoucí dny práce</h2>
<p style={{ margin: "0", fontSize: "1.1rem", color: "#33424F", maxWidth: "32em" }}>Ruční plán zabere dny, a přesto neohlídá zákoník práce, vyrovnávací období ani přání pracovníků. Ve špičce pak pracovníci chybí a v klidných hodinách přebývají.</p>
</div>
<div style={{ background: "#F5F8FA", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(18px, 3vh, 32px)", display: "flex", flexDirection: "column", gap: "24px" }}>
<span style={{ fontWeight: "600", fontSize: "15px" }}>Kolik trvá měsíční plán směn</span>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "15px" }}>
<span>V Excelu</span>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontWeight: "600" }}>2–3 dny</span>
</div>
<div aria-hidden="true" style={{ height: "14px", borderRadius: "4px", background: "#9AA8B4", width: "100%" }}>
</div>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
<div style={{ display: "flex", justifyContent: "space-between", gap: "12px", fontSize: "15px" }}>
<span style={{ fontWeight: "600" }}>S AristoTelem</span>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontWeight: "600", color: "#006E99" }}>2–3 hodiny</span>
</div>
<div aria-hidden="true" style={{ height: "14px", borderRadius: "4px", background: "#006699", width: "13%" }}>
</div>
</div>
<p style={{ margin: "0", fontSize: "13.5px", color: "#4A5866" }}>Distribuční centra obchodního řetězce, asi 800 zaměstnanců, dvousměnný provoz s rotací.</p>
</div>
</div>
</section>

<section id="produkt" style={{ padding: "104px 0", background: "#F5F8FA", borderTop: "1px solid #E3E8ED", borderBottom: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Jak to funguje</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Od předpovědi po mzdy v jednom systému</h2>
<p style={{ margin: "0", fontSize: "1.1rem", color: "#33424F" }}>Šest kroků, které dnes plánovači dělají ručně, AristoTelos zvládne sám. Vedoucí jen kontrolují a schvalují.</p>
</div>
<ol style={{ listStyle: "none", margin: "0", padding: "0", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: "20px" }}>
<li style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "14px", fontWeight: "600", color: "#006E99" }}>01</span>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Předpověď objemu práce</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Z historických dat po 15, 30 nebo 60 minutách, se sezónností i promoakcemi.</p>
</li>
<li style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "14px", fontWeight: "600", color: "#006E99" }}>02</span>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Plánování kapacit</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Kolik pracovníků a s jakými znalostmi potřebujete v každém intervalu, aby seděla úroveň obsluhy.</p>
</li>
<li style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "14px", fontWeight: "600", color: "#006E99" }}>03</span>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Přání zaměstnanců</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Dovolené, volna a preferované směny zadávají pracovníci sami v mobilu. Nároky hlídá systém.</p>
</li>
<li style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "14px", fontWeight: "600", color: "#006E99" }}>04</span>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Automatický plán směn</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Matematický model vybere z miliard kombinací nejlepší plán a vždy splní zákoník práce i vaše pravidla.</p>
</li>
<li style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "14px", fontWeight: "600", color: "#006E99" }}>05</span>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Řízení provozu a docházka</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Výměny a volné směny, náhlé absence a porovnání plánu se skutečností v reálném čase.</p>
</li>
<li style={{ background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "12px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "12px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "14px", fontWeight: "600", color: "#006E99" }}>06</span>
<h3 style={{ margin: "0", fontSize: "1.2rem", fontWeight: "600" }}>Podklady pro mzdy a reporty</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Odpracovaný čas, příplatky a výkonnostní ukazatele odejdou automaticky do mzdového systému.</p>
</li>
</ol>
<Link href="/funkce" style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Od předpovědi po mzdy podrobně →</Link>
</div>
</section>

<section aria-labelledby="cisla-nadpis" style={{ padding: "96px 0", background: "#0E1A24", color: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<h2 id="cisla-nadpis" style={{ margin: "0", fontSize: "clamp(1.6rem, min(2.8vw, 4.6vh), 2.4rem)", lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "700", maxWidth: "22em" }}>Výsledky, které se dají spočítat</h2>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(240px, 100%), 1fr))", gap: "32px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid rgba(255, 255, 255, 0.18)", paddingTop: "20px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "clamp(2.4rem, 4vw, 3.2rem)", fontWeight: "600", lineHeight: "1", color: "#FF8A2B" }}>2–3 h</span>
<span style={{ color: "#C3CED7", fontSize: "15.5px" }}>místo 2–3 dnů na měsíční plán směn v distribučních centrech obchodního řetězce</span>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid rgba(255, 255, 255, 0.18)", paddingTop: "20px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "clamp(2.4rem, 4vw, 3.2rem)", fontWeight: "600", lineHeight: "1", color: "#FF8A2B" }}>17 000</span>
<span style={{ color: "#C3CED7", fontSize: "15.5px" }}>zaměstnanců a 350 prodejen Albertu v jednom systému pro směny i docházku</span>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid rgba(255, 255, 255, 0.18)", paddingTop: "20px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "clamp(2.4rem, 4vw, 3.2rem)", fontWeight: "600", lineHeight: "1", color: "#FF8A2B" }}>100 %</span>
<span style={{ color: "#C3CED7", fontSize: "15.5px" }}>garance dodržení zákoníku práce, včetně každé novely</span>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "10px", borderTop: "1px solid rgba(255, 255, 255, 0.18)", paddingTop: "20px" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "clamp(2.4rem, 4vw, 3.2rem)", fontWeight: "600", lineHeight: "1", color: "#FF8A2B" }}>2009</span>
<span style={{ color: "#C3CED7", fontSize: "15.5px" }}>od tohoto roku AristoTelos sami vyvíjíme v Praze</span>
</div>
</div>
<Link href="/kalkulacka-uspor" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "8px", background: "#FFFFFF", color: "#0E1A24", fontWeight: "600", fontSize: "16px", textDecoration: "none" }}>Spočítejte si úsporu pro svůj provoz</Link>
</div>
</section>

<section id="odvetvi" style={{ padding: "104px 0", background: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "720px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Řešení</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Pro váš typ provozu</h2>
</div>
<div className="reseni-mrizka" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(340px, 100%), 1fr))", gap: "20px" }}>
<Link href="/reseni/kontaktni-centra" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "clamp(16px, 2.6vh, 28px)", border: "1px solid #DCE3E9", borderRadius: "12px", color: "#0E1A24", textDecoration: "none", background: "#FFFFFF" }}>
<h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Kontaktní centra</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Předpověď hovorů, počet operátorů na požadovanou úroveň obsluhy a napojení na Genesys, Cisco nebo Daktelu.</p>
<span style={{ marginTop: "auto", fontSize: "14px", color: "#4A5866" }}>Používají ČSOB, Kooperativa, Conectart</span>
<span style={{ fontWeight: "600", color: "#006E99", fontSize: "15px" }}>Více o řešení →</span>
</Link>
<Link href="/reseni/obchodni-retezce-a-lekarny" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "clamp(16px, 2.6vh, 28px)", border: "1px solid #DCE3E9", borderRadius: "12px", color: "#0E1A24", textDecoration: "none", background: "#FFFFFF" }}>
<h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Obchodní řetězce a lékárny</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Plán podle návštěvnosti a prodejů, výpomoc mezi prodejnami a docházka ve stejném systému.</p>
<span style={{ marginTop: "auto", fontSize: "14px", color: "#4A5866" }}>Používají Albert, Benu, Sconto</span>
<span style={{ fontWeight: "600", color: "#006E99", fontSize: "15px" }}>Více o řešení →</span>
</Link>
<Link href="/reseni/distribucni-centra" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "clamp(16px, 2.6vh, 28px)", border: "1px solid #DCE3E9", borderRadius: "12px", color: "#0E1A24", textDecoration: "none", background: "#FFFFFF" }}>
<h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Distribuční centra</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Rotace směn, vyrovnávací období a spravedlivé rozdělení nočních směn a víkendů.</p>
<span style={{ marginTop: "auto", fontSize: "14px", color: "#4A5866" }}>Používá Albert</span>
<span style={{ fontWeight: "600", color: "#006E99", fontSize: "15px" }}>Více o řešení →</span>
</Link>
<Link href="/reseni/banky-a-pojistovny" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "clamp(16px, 2.6vh, 28px)", border: "1px solid #DCE3E9", borderRadius: "12px", color: "#0E1A24", textDecoration: "none", background: "#FFFFFF" }}>
<h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Banky a pojišťovny</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Certifikace ISO/IEC 27001, jednotné přihlášení a provoz i ve vaší vlastní infrastruktuře.</p>
<span style={{ marginTop: "auto", fontSize: "14px", color: "#4A5866" }}>Používají ČSOB, Kooperativa, Generali Česká pojišťovna</span>
<span style={{ fontWeight: "600", color: "#006E99", fontSize: "15px" }}>Více o řešení →</span>
</Link>
<Link href="/reseni/energetika-a-telekomunikace" style={{ display: "flex", flexDirection: "column", gap: "12px", padding: "clamp(16px, 2.6vh, 28px)", border: "1px solid #DCE3E9", borderRadius: "12px", color: "#0E1A24", textDecoration: "none", background: "#FFFFFF" }}>
<h3 style={{ margin: "0", fontSize: "1.25rem", fontWeight: "600" }}>Energetika a telekomunikace</h3>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Kontaktní centra, zákaznické kanceláře i značkové prodejny v jednom plánu.</p>
<span style={{ marginTop: "auto", fontSize: "14px", color: "#4A5866" }}>Používají innogy, E.ON, T-Mobile, Pražská energetika</span>
<span style={{ fontWeight: "600", color: "#006E99", fontSize: "15px" }}>Více o řešení →</span>
</Link>
</div>
</div>
</section>

<section id="aplikace" style={{ padding: "104px 0", background: "#F5F8FA", borderTop: "1px solid #E3E8ED", borderBottom: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(28px, 5.4vh, 64px)", alignItems: "center" }}>
<figure style={{ margin: "0", display: "flex", flexDirection: "column", alignItems: "center", gap: "12px" }}>
<div style={{ width: "300px", maxWidth: "100%", flex: "none", border: "9px solid #0E1A24", borderRadius: "36px", background: "#FFFFFF", overflow: "hidden", boxShadow: "0 28px 56px -28px rgba(14, 26, 36, 0.45)" }}>
<img src="/screens/mobil-ukoly.webp" alt="Mobilní aplikace AristoTelos: úkoly a upozornění s potvrzením plánu směn" width="585" height="1266" loading="lazy" style={{ display: "block", width: "100%", height: "auto" }} />
</div>
<figcaption style={{ fontSize: "13px", color: "#4A5866" }}>Potvrzení plánu směn přímo v aplikaci</figcaption>
</figure>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Mobilní aplikace pro iOS a Android</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Celý plán směn v kapse každého zaměstnance</h2>
<p style={{ margin: "0", fontSize: "1.1rem", color: "#33424F" }}>V mobilní aplikaci mají zaměstnanci všechno, co dřív řešili telefonem, e-mailem nebo u nástěnky. Vedoucí schvalují jedním klepnutím a spravedlivé rozdělení víkendů a nočních směn hlídá systém.</p>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px" }}>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Vidí své směny a změny v nich hned v mobilu</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Zadávají přání, dovolené a volna na celý rok dopředu</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Vyměňují si směny a berou volné směny bez telefonování</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Potvrzují plán, změny i docházku, jak vyžaduje zákon</span>
</li>
</ul>
<div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
<a href="https://apps.apple.com/cz/app/aristotelos/id1549846465" style={{ display: "inline-flex", flexDirection: "column", justifyContent: "center", minHeight: "52px", padding: "6px 20px", borderRadius: "10px", background: "#0E1A24", color: "#FFFFFF", textDecoration: "none", lineHeight: "1.2" }}>
<span style={{ fontSize: "11.5px", color: "#C3CED7" }}>Stáhnout v</span>
<span style={{ fontSize: "16px", fontWeight: "600" }}>App Store</span>
</a>
<a href="#" style={{ display: "inline-flex", flexDirection: "column", justifyContent: "center", minHeight: "52px", padding: "6px 20px", borderRadius: "10px", background: "#0E1A24", color: "#FFFFFF", textDecoration: "none", lineHeight: "1.2" }}>
<span style={{ fontSize: "11.5px", color: "#C3CED7" }}>Stáhnout na</span>
<span style={{ fontSize: "16px", fontWeight: "600" }}>Google Play</span>
</a>
</div>
<Link href="/mobilni-aplikace" style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Více o mobilní aplikaci →</Link>
</div>
</div>
</section>

<section id="integrace" style={{ padding: "104px 0", background: "#FFFFFF", borderBottom: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px", maxWidth: "760px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Integrace a API</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Napojí se na systémy, které už používáte</h2>
<p style={{ margin: "0", fontSize: "1.1rem", color: "#33424F" }}>AristoTelos má propracované API pro import i export dat. Napojení zajistíme my, nebo si ho vaše IT udělá samo. Kde se API nehodí, stačí výměna souborů CSV nebo XLS.</p>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(320px, 100%), 1fr))", gap: "20px", alignItems: "stretch" }}>
<div style={{ border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "18px", background: "#F5F8FA" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", color: "#4A5866", letterSpacing: "0.06em", textTransform: "uppercase" }}>Do AristoTela →</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "clamp(6px, 1.2vh, 14px)" }}>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Personální systém</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>organizační struktura a zaměstnanci</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Active Directory a LDAP</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>role, oprávnění a jednotné přihlášení</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Prodeje, návštěvnost, hovory</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>historie pro předpověď; Genesys, Cisco, Daktela, Sprinkl</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Docházkové systémy</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>příchody, odchody a stavy zaměstnanců online</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Výkonnostní data</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>podklady pro KPI a variabilní složku mzdy</span>
</li>
</ul>
</div>
<div style={{ borderRadius: "14px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", justifyContent: "center", gap: "16px", background: "#0E1A24", color: "#FFFFFF" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", color: "#FF8A2B", letterSpacing: "0.06em", textTransform: "uppercase" }}>AristoTelos API</span>
<span style={{ fontSize: "1.5rem", fontWeight: "700", lineHeight: "1.2" }}>Jedno místo pro směny, docházku a data o provozu</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "10px", fontSize: "15px", color: "#C3CED7" }}>
<li>Import a export přes API a webové služby</li>
<li>Přímé napojení na databázi nebo výměna souborů</li>
<li>Výsledky všech reportů dostupné přes API</li>
<li>Automatický import v nastavených intervalech</li>
</ul>
</div>
<div style={{ border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "18px", background: "#F5F8FA" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", color: "#4A5866", letterSpacing: "0.06em", textTransform: "uppercase" }}>→ Z AristoTela</span>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "clamp(6px, 1.2vh, 14px)" }}>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Mzdový systém</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>odpracovaný čas, příplatky a odměny, např. do SAP</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Datový sklad a BI</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>reporting v nástrojích, které už používáte</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>ERP a provozní systémy</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>rozdělování práce podle naplánovaných směn</span>
</li>
<li style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
<span style={{ fontWeight: "600" }}>Interní systémy</span>
<span className="flow-popis-domu" style={{ fontSize: "13.5px", lineHeight: "1.35", color: "#4A5866" }}>cokoli dalšího přes API, na míru vašim procesům</span>
</li>
</ul>
</div>
</div>
<div className="praxe-domu" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
<span style={{ fontWeight: "600" }}>Napojení z praxe</span>
<div style={{ display: "flex", flexWrap: "wrap", gap: "8px", fontSize: "14.5px" }}>
<span style={{ padding: "7px 12px", border: "1px solid #CBD5DE", borderRadius: "999px" }}>
<strong>Albert</strong> → mzdové podklady do SAP</span>
<span style={{ padding: "7px 12px", border: "1px solid #CBD5DE", borderRadius: "999px" }}>
<strong>Benu</strong> ↔ interní systémy</span>
<span style={{ padding: "7px 12px", border: "1px solid #CBD5DE", borderRadius: "999px" }}>
<strong>T-Mobile</strong> ↔ Sprinkl a SAP</span>
<span style={{ padding: "7px 12px", border: "1px solid #CBD5DE", borderRadius: "999px" }}>
<strong>ČSOB</strong> ↔ Genesys</span>
<span style={{ padding: "7px 12px", border: "1px solid #CBD5DE", borderRadius: "999px" }}>
<strong>innogy, Kooperativa</strong> ↔ Cisco</span>
<span style={{ padding: "7px 12px", border: "1px solid #CBD5DE", borderRadius: "999px" }}>
<strong>AXA Assistance</strong> ↔ Sprinkl</span>
<span style={{ padding: "7px 12px", border: "1px solid #CBD5DE", borderRadius: "999px" }}>
<strong>Sconto</strong> ← docházka Astea</span>
</div>
<Link href="/integrace-a-api" style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Více o integracích a API →</Link>
</div>
</div>
</section>

<section id="bezpecnost" style={{ padding: "104px 0", background: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: "clamp(24px, 4.8vh, 56px)", alignItems: "start" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Bezpečnost</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Bezpečnost, kterou prověří i vaše IT</h2>
<ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "14px", fontSize: "16.5px" }}>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Každoroční penetrační testy nezávislou firmou podle metodiky OWASP a průběžné testování</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Přihlášení přes Active Directory, Microsoft nebo Google</span>
</li>
<li style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
<svg aria-hidden="true" width="22" height="22" viewBox="0 0 20 20" style={{ flex: "none", marginTop: "2px" }}>
<path d="M4 10.5l4 4 8-9" style={{ fill: "none", stroke: "#006E99", strokeWidth: "2.2", strokeLinecap: "round", strokeLinejoin: "round" }}>
</path>
</svg>
<span>Provoz jako služba, nebo ve vaší vlastní infrastruktuře</span>
</li>
</ul>
<Link href="/bezpecnost" style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Více o bezpečnosti →</Link>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ border: "1px solid #DCE3E9", borderRadius: "14px", padding: "clamp(16px, 2.6vh, 28px)", display: "flex", flexDirection: "column", gap: "10px", background: "#F5F8FA" }}>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", color: "#4A5866", letterSpacing: "0.06em", textTransform: "uppercase" }}>Certifikace</span>
<span style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "clamp(1.6rem, 2.6vw, 2.1rem)", fontWeight: "600", lineHeight: "1.1" }}>ISO/IEC 27001:2022</span>
<p style={{ margin: "0", fontSize: "15.5px", color: "#4A5866" }}>Systém řízení bezpečnosti informací pro návrh, vývoj, instalaci a provoz AristoTela. Platnost do června 2028.</p>
</div>
</div>
</div>
</section>

<section id="reference" style={{ padding: "104px 0", background: "#F5F8FA", borderTop: "1px solid #E3E8ED", borderBottom: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "clamp(20px, 4.2vh, 48px)" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Reference</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }}>Co říkají zákazníci</h2>
</div>
<div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(460px, 100%), 1fr))", gap: "20px" }}>
<figure style={{ margin: "0", background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "36px", display: "flex", flexDirection: "column", gap: "24px" }}>
<blockquote style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.5", fontWeight: "500", textWrap: "pretty" }}>„AristoTelos nám umožňuje plně automatizovat sběr požadavků na nepřítomnosti operátorů a podle zadaných pravidel následně automaticky naplánovat směny s garancí dodržení zákoníku práce.“</blockquote>
<figcaption style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
<span style={{ display: "flex", flexDirection: "column" }}>
<span style={{ fontWeight: "600" }}>Radek Malina</span>
<span style={{ fontSize: "14.5px", color: "#4A5866" }}>Team leader plánování provozu, ČSOB</span>
</span>
<img src="/logos/csob.svg" alt="ČSOB" style={{ height: "36px", width: "auto" }} loading="lazy" />
</figcaption>
</figure>
<figure style={{ margin: "0", background: "#FFFFFF", border: "1px solid #DCE3E9", borderRadius: "14px", padding: "36px", display: "flex", flexDirection: "column", gap: "24px" }}>
<blockquote style={{ margin: "0", fontSize: "1.25rem", lineHeight: "1.5", fontWeight: "500", textWrap: "pretty" }}>„Řešení je pro uživatele jednoduché, automaticky generované plány pokrývají potřeby provozu, řadoví zaměstnanci si chválí mobilní aplikaci.“</blockquote>
<figcaption style={{ marginTop: "auto", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
<span style={{ display: "flex", flexDirection: "column" }}>
<span style={{ fontWeight: "600" }}>Ivana Šťastníková</span>
<span style={{ fontSize: "14.5px", color: "#4A5866" }}>Operations Support Director, Albert</span>
</span>
<img src="/logos/albert.png" alt="Albert" style={{ height: "36px", width: "auto" }} loading="lazy" />
</figcaption>
</figure>
</div>
<Link href="/reference" style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Všechny reference a případové studie →</Link>
</div>
</section>

<section id="o-nas" style={{ padding: "104px 0", background: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(420px, 100%), 1fr))", gap: "clamp(24px, 4.8vh, 56px)", alignItems: "start" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<div style={{ display: "flex", alignItems: "center", gap: "12px", fontFamily: "'IBM Plex Mono', Menlo, monospace", fontSize: "13px", letterSpacing: "0.08em", textTransform: "uppercase", color: "#4A5866" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<span>Kdo za tím stojí</span>
</div>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Matematici posedlí optimalizací</h2>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "18px", fontSize: "1.1rem", color: "#33424F" }}>
<p style={{ margin: "0" }}>AristoTelos vyvíjíme sami od roku 2009. Za algoritmy stojí tým matematiků a fyziků z Univerzity Karlovy.</p>
<p style={{ margin: "0" }}>Plánování směn rozumíme do hloubky a školíme ho i pro firmy, které AristoTelos nepoužívají. Proto u nás neuslyšíte „to systém neumí“.</p>
<Link href="/o-nas" style={{ alignSelf: "flex-start", fontWeight: "600", fontSize: "16px", textDecoration: "none", display: "inline-flex", alignItems: "center", minHeight: "44px" }}>Více o nás →</Link>
</div>
</div>
</section>

<section aria-labelledby="faq-nadpis" style={{ padding: "104px 0", background: "#F5F8FA", borderTop: "1px solid #E3E8ED" }}>
<div style={{ maxWidth: "880px", margin: "0 auto", padding: "0 24px", display: "flex", flexDirection: "column", gap: "32px" }}>
<h2 id="faq-nadpis" style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.2vw, 5.2vh), 2.8rem)", lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "700" }}>Časté otázky</h2>
<div className="faq-mrizka" style={{ display: "flex", flexDirection: "column", borderTop: "1px solid #D5DEE6" }}>
<details open style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Pro koho je AristoTelos?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Pro firmy se směnným provozem, od malých týmů po desítky tisíc zaměstnanců: kontaktní centra, obchody, lékárny, sklady, banky, pojišťovny a energetiku.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Hlídá AristoTelos zákoník práce i po novele?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Ano, dodržení garantujeme na 100 %. Novelu nasadíme předem a pravidla se přepnou ke dni účinnosti.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Umí AristoTelos i docházku?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Ano. Pozitivní i negativní evidenci, zákonná potvrzení z mobilu a podklady pro mzdy.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Dá se napojit na naše systémy?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Ano, přes API nebo souborem. Napojujeme personální a mzdové systémy, SAP, Active Directory, docházkové systémy a platformy kontaktních center.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Funguje AristoTelos i mimo Česko?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Ano. Pracovní právo je nastavené pro Česko, Slovensko, Německo a Rakousko.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Jak dlouho trvá nasazení?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Probíhá ve třech etapách: analýza, nastavení s integracemi, testy se školením. Podle rozsahu trvá typicky 3 až 9 měsíců.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Kolik AristoTelos stojí?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>Cenu připravíme na míru podle počtu uživatelů a rozsahu nasazení. Napište si o ni.</p>
</details>
<details style={{ borderBottom: "1px solid #D5DEE6", padding: "clamp(8px, 1.4vh, 14px) 0" }}>
<summary style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "24px", minHeight: "44px", fontWeight: "600", fontSize: "1.12rem" }}>Kde jsou naše data?<span aria-hidden="true" style={{ fontFamily: "'IBM Plex Mono', Menlo, monospace", color: "#006E99", fontSize: "20px" }}>+</span>
</summary>
<p style={{ margin: "6px 0 8px", color: "#33424F", maxWidth: "44em" }}>V datovém centru Českých Radiokomunikací (ČRa) v Česku, s úrovní Tier III a provozem podle ISO/IEC 27001. Nebo ve vaší vlastní infrastruktuře.</p>
</details>
</div>
</div>
</section>

<section id="demo" style={{ padding: "104px 0", background: "#0E1A24", color: "#FFFFFF" }}>
<div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(440px, 100%), 1fr))", gap: "clamp(24px, 4.8vh, 56px)", alignItems: "start" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
<span aria-hidden="true" style={{ display: "flex", width: "44px", height: "4px" }}>
<span style={{ flex: "55", background: "#006699" }}>
</span>
<span style={{ flex: "45", background: "#FF6633" }}>
</span>
</span>
<h2 style={{ margin: "0", fontSize: "clamp(1.7rem, min(3.4vw, 5.4vh), 3rem)", lineHeight: "1.08", letterSpacing: "-0.02em", fontWeight: "700", textWrap: "balance" }}>Podívejte se, jak by AristoTelos plánoval váš provoz</h2>
<p style={{ margin: "0", fontSize: "1.12rem", color: "#C3CED7", maxWidth: "30em" }}>Na ukázce projdeme váš způsob plánování a ukážeme, co by se změnilo. Bez závazků.</p>
<p style={{ margin: "0", fontSize: "1rem", color: "#C3CED7" }}>Nebo zavolejte: <a href="tel:+420606337182" style={{ color: "#FFFFFF", fontWeight: "600" }}>+420 606 337 182</a>
</p>
</div>
<form style={{ background: "#FFFFFF", color: "#0E1A24", borderRadius: "16px", padding: "clamp(18px, 3vh, 32px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(220px, 100%), 1fr))", gap: "18px" }}>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<label htmlFor="f-jmeno" style={{ fontSize: "14px", fontWeight: "600" }}>Jméno a příjmení</label>
<input id="f-jmeno" type="text" autoComplete="name" style={{ minHeight: "44px", border: "1px solid #B8C4CE", borderRadius: "8px", padding: "0 12px", font: "inherit", fontSize: "15px" }} />
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<label htmlFor="f-firma" style={{ fontSize: "14px", fontWeight: "600" }}>Firma</label>
<input id="f-firma" type="text" autoComplete="organization" style={{ minHeight: "44px", border: "1px solid #B8C4CE", borderRadius: "8px", padding: "0 12px", font: "inherit", fontSize: "15px" }} />
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<label htmlFor="f-email" style={{ fontSize: "14px", fontWeight: "600" }}>Pracovní e-mail</label>
<input id="f-email" type="email" autoComplete="email" style={{ minHeight: "44px", border: "1px solid #B8C4CE", borderRadius: "8px", padding: "0 12px", font: "inherit", fontSize: "15px" }} />
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<label htmlFor="f-tel" style={{ fontSize: "14px", fontWeight: "600" }}>Telefon</label>
<input id="f-tel" type="tel" autoComplete="tel" style={{ minHeight: "44px", border: "1px solid #B8C4CE", borderRadius: "8px", padding: "0 12px", font: "inherit", fontSize: "15px" }} />
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<label htmlFor="f-odvetvi" style={{ fontSize: "14px", fontWeight: "600" }}>Odvětví</label>
<select id="f-odvetvi" style={{ minHeight: "44px", border: "1px solid #B8C4CE", borderRadius: "8px", padding: "0 10px", font: "inherit", fontSize: "15px", background: "#FFFFFF" }}>
<option value="">Vyberte</option>
<option>Kontaktní centrum</option>
<option>Obchod nebo lékárny</option>
<option>Distribuční centrum</option>
<option>Banka nebo pojišťovna</option>
<option>Energetika nebo telekomunikace</option>
<option>Jiné</option>
</select>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
<label htmlFor="f-pocet" style={{ fontSize: "14px", fontWeight: "600" }}>Pracovníků ve směnách</label>
<select id="f-pocet" style={{ minHeight: "44px", border: "1px solid #B8C4CE", borderRadius: "8px", padding: "0 10px", font: "inherit", fontSize: "15px", background: "#FFFFFF" }}>
<option value="">Vyberte</option>
<option>do 50</option>
<option>50–200</option>
<option>200–1 000</option>
<option>nad 1 000</option>
</select>
</div>
<div style={{ display: "flex", flexDirection: "column", gap: "6px", gridColumn: "1 / -1" }}>
<label htmlFor="f-zprava" style={{ fontSize: "14px", fontWeight: "600" }}>Zpráva <span style={{ fontWeight: "400", color: "#4A5866" }}>(nepovinné)</span>
</label>
<textarea id="f-zprava" rows={3} style={{ border: "1px solid #B8C4CE", borderRadius: "8px", padding: "10px 12px", font: "inherit", fontSize: "15px", resize: "vertical" }}>
</textarea>
</div>
<div style={{ gridColumn: "1 / -1", display: "flex", flexDirection: "column", gap: "12px" }}>
<button type="button" style={{ minHeight: "52px", border: "0", borderRadius: "8px", background: "#0072A3", color: "#FFFFFF", font: "inherit", fontWeight: "600", fontSize: "16px" }}>Odeslat žádost o ukázku</button>
<p style={{ margin: "0", fontSize: "13px", color: "#4A5866" }}>Odesláním souhlasíte se zpracováním údajů podle <Link href="/ochrana-osobnich-udaju">zásad ochrany osobních údajů</Link>.</p>
</div>
</form>
</div>
</section>
    </>
  )
}
