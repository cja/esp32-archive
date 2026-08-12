import { Header, RepoButton } from "../site-components";
import { sitePath } from "../site-path";
import { posts } from "../site-data";

const details = {
  "esp32-c3": {
    lead: "ESP32-C3 SuperMini je malý, levný a úsporný Wi‑Fi uzel. V naší síti měří senzory, zveřejňuje vlastní diagnostiku a předává data výkonnější ESP32-S3 gateway.",
    specs: [["CPU", "RISC-V · 160 MHz"], ["Paměť", "400 KB SRAM"], ["Flash", "typicky 4 MB"], ["Bezdrátově", "Wi‑Fi + BLE 5"]],
    roleTitle: "Malý koncový uzel, ne hlavní brána",
    role: "C3 je koncový uzel navržený pro jednu jasnou práci: přečíst senzor, zkontrolovat vlastní stav a odeslat malý balík dat. Menší rozsah funkcí znamená jednodušší firmware, rychlejší start a méně míst, kde se může něco pokazit.",
    flow: ["Senzor / GPIO", "ESP32-C3 node", "HTTP · MQTT později", "ESP32-S3 gateway"],
    table: [["Procesor", "32bit RISC-V", "1 jádro · až 160 MHz"], ["Paměť", "400 KB SRAM", "bez PSRAM"], ["Úložiště", "SPI flash", "typicky 4 MB"], ["Síť", "802.11 b/g/n", "pouze 2,4 GHz"], ["Bluetooth", "Bluetooth LE 5", "bez Bluetooth Classic"], ["USB", "USB-C", "nativní USB Serial/JTAG"], ["Arduino profil", "ESP32C3 Dev Module", "Flash DIO · USB CDC zapnout"], ["Naměřená spotřeba", "0,1–0,2 W", "běžící senzorový node"]],
    pros: ["velmi malý rozměr", "nízká spotřeba", "Wi‑Fi i BLE v jednom čipu", "dost výkonu pro senzory a lehké API", "snadný vývoj v Arduino IDE"],
    cons: ["méně RAM a GPIO než ESP32-S3", "bez PSRAM", "jen jednojádrový procesor", "není ideální pro dashboard nebo gateway", "klony se mohou lišit zapojením pinů"],
    setup: [["Board", "ESP32C3 Dev Module"], ["CPU Frequency", "160 MHz"], ["Flash Size", "4 MB"], ["Flash Mode", "DIO"], ["Partition", "Default 4MB with SPIFFS"], ["USB CDC On Boot", "Enabled"]],
    interfaceTitle: "Minimum, které jde snadno diagnostikovat",
    interfaceText: "První verze používá jednoduché HTTP endpointy. Později může stejný datový model publikovat přes MQTT, aniž by se změnila identita zařízení.",
    interfaces: [["GET", "/status", "identita, IP, RSSI, uptime a volná paměť"], ["GET / SET", "/led", "kontrola vestavěné LED a základní odezvy nodu"]],
    notes: [["Invertovaná LED", "Vestavěná LED bývá aktivní v logické nule: LOW ji rozsvítí a HIGH zhasne."], ["Když upload čeká", "Při Connecting… drž BOOT, spusť upload a pusť jej ve chvíli, kdy přenos začne."], ["Každý node má identitu", "DEVICE_ID, DEVICE_NAME a LOCATION musí být pro každý kus jedinečné."]],
  },
  "esp32-s3": {
    lead: "ESP32-S3 N16R8 je výkonnější střed lokální sítě. Sbírá stav senzorových nodů, obsluhuje dashboard a nechává dost paměti pro další rozhraní i diagnostiku.",
    specs: [["CPU", "2× Xtensa · 240 MHz"], ["Flash", "16 MB"], ["PSRAM", "8 MB OPI"], ["Role", "Wi‑Fi gateway"]],
    roleTitle: "Výkonnější brána pro celou lokální síť",
    role: "Zatímco C3 pracuje u jednotlivých senzorů, S3 soustředí data na jednom místě. Má dost výkonu a paměti pro webový dashboard, REST API, lokální sběr stavů a pozdější napojení na MQTT, LoRa nebo e-paper.",
    flow: ["ESP32-C3 nody", "Wi‑Fi", "ESP32-S3 gateway", "Dashboard · API"],
    table: [["Modul", "ESP32-S3-WROOM-1", "varianta N16R8"], ["Procesor", "dual-core Xtensa LX7", "až 240 MHz"], ["Flash", "16 MB", "ověřeno: 16 777 216 B"], ["PSRAM", "8 MB OPI", "ověřeno přibližně 8,38 MB"], ["Síť", "Wi‑Fi 2,4 GHz", "802.11 b/g/n"], ["Bluetooth", "Bluetooth LE 5", "bez Bluetooth Classic"], ["USB", "USB-C", "Hardware CDC + JTAG"], ["Kapacita projektu", "až 10 nodů", "aktuální limit gateway"]],
    pros: ["výrazně více výkonu než C3", "16 MB flash pro větší firmware", "8 MB PSRAM pro dashboard a buffery", "dva procesorové core", "vhodná jako hlavní řídicí jednotka"],
    cons: ["vyšší spotřeba než jednoduchý C3 node", "větší deska", "PSRAM vyžaduje správné nastavení", "pro bateriové čidlo je zbytečně výkonná", "USB CDC se mezi deskami může chovat odlišně"],
    setup: [["Board", "ESP32S3 Dev Module"], ["CPU Frequency", "240 MHz (WiFi)"], ["Flash Size", "16MB (128Mb)"], ["Flash Mode", "QIO"], ["PSRAM", "OPI PSRAM"], ["USB CDC On Boot", "Disabled"]],
    interfaceTitle: "Jedno místo pro data i diagnostiku",
    interfaceText: "Gateway sbírá stav nodů přes Wi‑Fi a nabízí společný webový přehled. REST a MQTT jsou další vrstvy nad stejnou identitou zařízení; jejich podrobný návrh zatím necháváme samostatným tématem.",
    interfaces: [["INPUT", "Wi‑Fi nodes", "stavové JSON odpovědi z C3 nodů"], ["OUTPUT", "Web dashboard", "souhrnný přehled dostupnosti a metrik"], ["LATER", "MQTT · LoRa", "připravený směr dalšího propojení"]],
    notes: [["N16R8 je důležité", "N16 znamená 16 MB flash a R8 osm megabajtů PSRAM; obojí bylo ověřeno testem."], ["Když PSRAM ukáže nulu", "Zkontroluj profil ESP32S3 Dev Module, Flash Size 16 MB a hlavně OPI PSRAM."], ["USB CDC", "U tohoto kusu se stabilněji osvědčilo Disabled; při potížích se Serial Monitorem lze zkusit Enabled."]],
  },
  "t-beam": {
    lead: "LilyGO T‑Beam Supreme propojuje lokální MQTT síť s rádiem LoRa. V jednom zařízení spojuje ESP32-S3, SX1262, GNSS, OLED, napájecí správu a provozní senzory.",
    specs: [["Rádio", "SX1262 · 868 MHz"], ["CPU", "2× 240 MHz"], ["Paměť", "8 MB PSRAM"], ["Ochrana", "ChaCha20-Poly1305"]],
    roleTitle: "Terénní brána mezi LoRa a lokální sítí",
    role: "T‑Beam funguje s vlastním Arduino firmwarem jako samostatný MQTT klient a LoRa gateway. Přijímá i vysílá rádiové pakety, sleduje kvalitu linky a zveřejňuje svůj stav v dashboardu. Meshtastic ani SoftRF nejsou součástí výsledného firmware.",
    flow: ["T3-S3 / LoRa node", "SX1262 · LoRa", "T‑Beam gateway", "Wi‑Fi · MQTT"],
    table: [["Základ", "ESP32-S3 rev. 2", "2 jádra · 240 MHz"], ["Paměť", "8 MB flash + 8 MB", "QSPI PSRAM"], ["Rádio", "SX1262", "868 MHz · 17 dBm"], ["LoRa profil", "SF9 · BW 125 kHz", "CR 4/7 · sync 0x12"], ["Displej", "SH1106 OLED", "128 × 64 · I²C 0x3C"], ["Napájení", "AXP2101 PMU", "baterie, VBUS a ALDO4"], ["Poloha", "GNSS + PCF8563 RTC", "UART 9600 · PPS"], ["Senzory", "BME280 + QMC6310U", "prostředí a magnetometr"]],
    pros: ["LoRa, GNSS a napájení na jedné desce", "obousměrný SX1262 provoz", "OLED diagnostika přímo v terénu", "8 MB PSRAM pro větší firmware", "šifrovaný protokol a MQTT telemetrie"],
    cons: ["výrazně složitější konfigurace pinů", "dvě oddělené I²C sběrnice", "vyšší spotřeba než prostý LoRa node", "onboard teplota je ovlivněna zahříváním", "LoRa vyžaduje správnou 868MHz anténu"],
    setup: [["Board", "ESP32S3 Dev Module"], ["CPU Frequency", "240 MHz"], ["Flash Size", "8 MB"], ["Flash Mode", "DIO · 80 MHz"], ["PSRAM", "QSPI PSRAM"], ["USB CDC On Boot", "Enabled"]],
    interfaceTitle: "Rádio dovnitř, telemetrie ven",
    interfaceText: "LoRa přijímač běží neblokujícím způsobem přes DIO1 a po vysílání se vrací do RX. MQTT zatím přenáší status, příkazy a poslední LoRa payload; podrobný bridge zůstává tématem další verze.",
    interfaces: [["LORA", "868 MHz", "SX1262 TX/RX, RSSI, SNR a frekvenční odchylka"], ["MQTT", "/status · /cmd · /ack", "retained stav a základní vzdálené příkazy"], ["LOCAL", "OLED + BOOT", "pět diagnostických stránek a lokální ovládání"]],
    notes: [["Dvě I²C sběrnice", "Senzory a OLED běží na GPIO 17/18; PMU a RTC na GPIO 42/41."], ["GPS piny", "Ověřená konfigurace je ESP RX 9 a TX 8. Původní obrácení pinů blokovalo validní NMEA data."], ["PSRAM a anténa", "Použij QSPI PSRAM a před LoRa vysíláním vždy připoj vhodnou 868MHz anténu."]],
  },
  "t3-s3": {
    lead: "LilyGO T3‑S3 je pevná síťová brána, která dělá jednu věc: spolehlivě převádí vybrané lokální statusy do kompaktních LoRa paketů a rádiová data vrací zpět do sítě.",
    specs: [["Rádio", "SX1262 · 868 MHz"], ["CPU", "ESP32-S3 · 240 MHz"], ["Fronta", "8 TX paketů"], ["Ochrana", "ChaCha20-Poly1305"]],
    roleTitle: "Účelový most bez zbytečných služeb",
    role: "T3‑S3 neprovozuje vlastní dashboard, REST API ani skenování sítě. Díky tomu zůstává firmware soustředěný na Wi‑Fi, výběr zpráv, řízení rádia a obnovu spojení. V síti tvoří stálý protějšek terénního T‑Beamu.",
    flow: ["Lokální zařízení", "Výběr a komprese", "T3-S3 · SX1262", "T‑Beam / LoRa"],
    table: [["Základ", "LilyGO T3-S3", "ESP32-S3 + SX1262"], ["Rádio", "868 MHz", "17 dBm · TCXO 1,6 V"], ["LoRa profil", "SF9 · BW 125 kHz", "CR 4/7 · preamble 8"], ["SPI piny", "SCK 5 · MISO 3 · MOSI 6", "CS 7 · RST 8"], ["Řízení rádia", "DIO1 33 · BUSY 34", "neblokující RX"], ["TX fronta", "8 položek", "vysílání mimo síťový callback"], ["Heartbeat", "PING každých 30 s", "PONG stejnou datovou cestou"], ["Velikost rámce", "do 240 B", "kompaktní JSON před šifrováním"]],
    pros: ["jasně vymezená role v síti", "neblokující příjem i reconnect", "fronta odděluje síť a rádio", "stejný LoRa profil jako T‑Beam", "malý a snadno diagnostikovatelný firmware"],
    cons: ["bez vlastního webového rozhraní", "omezená velikost LoRa rámce", "fronta zatím pojme jen osm paketů", "ACK a retry čekají na další verzi", "vyžaduje správnou 868MHz anténu"],
    setup: [["Board", "ESP32S3 Dev Module"], ["CPU Frequency", "240 MHz"], ["Flash Size", "podle modulu"], ["PSRAM", "podle modulu"], ["USB CDC On Boot", "Enabled dle USB"], ["LoRa knihovna", "RadioLib"]],
    interfaceTitle: "Dvě odlišné sítě, jeden krátký rámec",
    interfaceText: "Brána z velkého lokálního statusu vybírá jen hodnoty potřebné na vzdálené straně. Obráceným směrem připojí k přijatému payloadu RSSI, SNR a frekvenční odchylku. Podrobné členění MQTT topiců necháváme v projektové dokumentaci.",
    interfaces: [["IN", "lokální statusy", "výběr identity, stavu a několika metrik"], ["RADIO", "LoRa JSON ≤ 240 B", "šifrovaný paket ve frontě TX"], ["RETURN", "LoRa + diagnostika", "payload doplněný o RSSI, SNR a odchylku"]],
    notes: [["Anténa před napájením", "Před rádiovým provozem připoj vhodnou 868MHz anténu; vysílání bez zátěže může poškodit RF část."], ["Ochrana proti smyčce", "Vlastní status a status LoRa protějšku se neposílají znovu přes rádio."], ["Callback jen třídí", "Síťový callback paket zmenší a zařadí. Samotné pomalejší LoRa vysílání probíhá až v hlavní smyčce."]],
  },
  "epd47": {
    lead: "LilyGo T5 EPD47 je úsporný zobrazovací klient pro stav celé sítě. Data neměří ani neřídí; přehled z gatewaye převádí do klidného e‑paper dashboardu s dotykovým ovládáním.",
    specs: [["Panel", "4,7″ E-Paper"], ["Rozlišení", "540 × 960 px"], ["Paměť", "16 MB + 8 MB"], ["Dotyk", "GT911"]],
    roleTitle: "Displej, který nepřebírá logiku sítě",
    role: "EPD47 odděluje prezentaci od sběru dat. ESP32-S3 gateway zůstává zdrojem pravdy a e‑paper si pouze načte připravený JSON. Výsledkem je čitelný přehled, který může většinu času zobrazovat poslední stav bez trvalého překreslování.",
    flow: ["C3 senzorové nody", "ESP32-S3 gateway", "REST · JSON", "EPD47 dashboard"],
    table: [["Modul", "ESP32-S3-WROOM-1", "varianta N16R8"], ["Flash / PSRAM", "16 MB / 8 MB", "OPI PSRAM pro framebuffer"], ["Panel", "4,7″ E-Paper", "fyzicky 540 × 960 px"], ["GUI orientace", "landscape", "logika přibližně 960 × 540"], ["Dotyk", "Goodix GT911", "I²C · adresy 0x14 / 0x5D"], ["Periferie", "RTC + microSD", "připravené na desce"], ["Framebuffer", "4bit grayscale", "EPD_WIDTH × EPD_HEIGHT / 2"], ["Datový model", "max. 8 nodů", "gateway, seznam a detail"]],
    pros: ["obraz zůstává viditelný bez trvalého refresh", "velká čitelná plocha", "dotyk bez dalších tlačítek", "8 MB PSRAM pro stabilní framebuffer", "prezentace je oddělená od logiky gatewaye"],
    cons: ["full refresh je pomalý", "partial redraw zatím není hotový", "touch mapování závisí na orientaci", "data jsou nyní pouze mockovaná", "e-paper není vhodný pro rychlé animace"],
    setup: [["Board", "ESP32S3 Dev Module"], ["Flash Size", "16 MB"], ["Flash Mode", "QIO · 80 MHz"], ["PSRAM", "OPI PSRAM"], ["USB Mode", "Hardware CDC + JTAG"], ["Upload Speed", "115200"]],
    interfaceTitle: "Tři stránky nad jedním datovým modelem",
    interfaceText: "Dashboard má přehled gatewaye, seznam nodů a detail vybraného zařízení. Aktuálně používá mock data; připravený REST klient později naplní stejnou strukturu JSONem z ESP32-S3 gatewaye.",
    interfaces: [["PAGE 0", "Gateway", "stav, IP, Wi‑Fi, počet nodů a čas aktualizace"], ["PAGE 1", "Nodes", "seznam zařízení, umístění, RSSI a dostupnost"], ["PAGE 2", "Node detail", "senzory, baterie, heap, role a stav výstupů"]],
    notes: [["Kreslit přes framebuffer", "Text i grafické primitivy se kreslí do PSRAM bufferu a teprve potom se celý obraz odešle na panel."], ["Landscape i pro touch", "Funkční mapování používá SWAP_XY 1, MIRROR_X 0 a MIRROR_Y 1. Jiná orientace rozhodí aktivní oblasti."], ["Nejdřív partial redraw", "Před připojením reálných dat je rozumné zrychlit malé změny; jinak každý dotyk čeká na celý refresh panelu."]],
  },
} as const;

export function ProjectArticle({ slug }: { slug: keyof typeof details }) {
  const post = posts.find((item) => item.slug === slug)!;
  const d = details[slug];
  const activeNav = { "esp32-c3": "ESP32-C3", "esp32-s3": "ESP32-S3", "t-beam": "T-BEAM", "t3-s3": "PŘÍSPĚVKY", "epd47": "PŘÍSPĚVKY" }[slug];
  return <><Header active={activeNav} /><main className="article-page">
    <a className="back-link" href={sitePath("/prispevky")}>← Všechny příspěvky</a>
    <div className="article-head"><div><p className="eyebrow"><span /> {post.category}</p><h1>{post.title}</h1><p>{d.lead}</p><RepoButton repoKey={post.repoKey}>Otevřít repozitář</RepoButton></div><img src={sitePath(post.image)} alt="Vývojová deska použitá v projektu" /></div>
    <div className="article-specs">{d.specs.map(([label, value]) => <div key={label}><small>{label}</small><b>{value}</b></div>)}</div>
    <div className="article-body">
      <section className="article-section"><p className="eyebrow"><span /> 01 · Role v systému</p><h2>{d.roleTitle}</h2><p>{d.role}</p><div className="device-flow">{d.flow.map((item, i) => <div key={item}><b>{item}</b>{i < d.flow.length - 1 && <span>→</span>}</div>)}</div></section>
      <section className="article-section"><p className="eyebrow"><span /> 02 · Hardware</p><h2>Základní specifikace</h2><div className="hardware-table">{d.table.map(([item, value, note]) => <div key={item}><b>{item}</b><span>{value}</span><small>{note}</small></div>)}</div></section>
      <section className="article-section"><p className="eyebrow"><span /> 03 · Rozhodnutí</p><h2>Pro a proti</h2><div className="pros-cons"><div><h3><span>+</span> Kde zařízení dává smysl</h3>{d.pros.map(x => <p key={x}>{x}</p>)}</div><div><h3><span>−</span> S čím počítat</h3>{d.cons.map(x => <p key={x}>{x}</p>)}</div></div></section>
      <section className="article-section"><p className="eyebrow"><span /> 04 · Arduino IDE</p><h2>Ověřené základní nastavení</h2><p>Začni obecným profilem desky a před prvním uploadem zkontroluj hlavně typ flash, PSRAM a chování USB. Právě tyto volby se mezi jednotlivými zařízeními liší.</p><div className="settings-grid">{d.setup.map(([key, value]) => <div key={key}><small>{key}</small><code>{value}</code></div>)}</div></section>
      <section className="article-section"><p className="eyebrow"><span /> 05 · Komunikace</p><h2>{d.interfaceTitle}</h2><p>{d.interfaceText}</p><div className="endpoint-list">{d.interfaces.map(([method, path, text]) => <div key={path}><code>{method}</code><b>{path}</b><span>{text}</span></div>)}</div></section>
      <section className="article-section"><p className="eyebrow"><span /> 06 · Praxe</p><h2>Poznámky, které ušetří hledání chyby</h2><div className="note-grid">{d.notes.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    </div>
  </main></>;
}
