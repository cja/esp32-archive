import { Footer, Header, PostCard, RepoButton } from "./site-components";
import { sitePath } from "./site-path";
import { posts } from "./site-data";

const featureCards = [
  ["⌬", "DUAL-CORE ARCHITEKTURA", "Výkon pro gateway i dashboard. Rozdělené síťové a aplikační úlohy bez blokování hlavní smyčky."],
  ["⌁", "INTEGROVANÁ KONEKTIVITA", "Wi‑Fi, BLE a LoRa v jedné modulární síti. Každá vrstva má vlastní diagnostiku."],
  ["ϟ", "ULTRA-LOW POWER", "C3 uzel běžně 0.1–0.2 W. Deep sleep a řízení periferií prodlouží provoz na baterii."],
  ["◈", "HARDWAROVÁ BEZPEČNOST", "ChaCha20‑Poly1305, packet counter a filtr rámců ještě před aplikační logikou."],
];

const protocolCards = [
  ["// 01", "ARDUINO IDE", "Reprodukovatelný build, správný board profil a čisté závislosti.", "/arduino-ide", "arduino-cli compile --clean"],
  ["// 02", "LORA", "SX1262 na 868 MHz, měření RSSI/SNR, heartbeat a LOST/RESTORED.", "/lora", "SF9 · BW125 · CR 4/7"],
  ["// 03", "MQTT", "Status, příkazy a potvrzení přes lehký publish/subscribe protokol.", "/mqtt", "esp32/nodes/+/status"],
];

export default function Home() {
  return (
    <>
      <Header active="HOME" />
      <main>
        <section className="archive-hero">
          <img src={sitePath("/images/hero-hardware.png")} alt="" aria-hidden="true" />
          <div className="scanlines" />
          <div className="hero-terminal">
            <p className="system-label"><span className="status-dot" /> SYSTEM ONLINE // ESP32 DEVELOPER ECOSYSTEM</p>
            <h1>ESP32<br /><em>ARCHIVE</em></h1>
            <p>
              Otevřený technický archiv pro ESP32-C3, ESP32-S3, LoRa gatewaye a e-paper dashboard.
              Firmware, LoRa telemetrie, MQTT infrastruktura a naměřená data
              bez marketingové omáčky.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#hardware">⌬ PROZKOUMAT HARDWARE</a>
              <a className="button button-secondary" href={sitePath("/prispevky")}>TECHNICKÁ DOKUMENTACE →</a>
            </div>
            <div className="boot-strip">
              <div><small>CORE</small><b>DUAL-CORE 240MHz</b></div>
              <div><small>RADIO</small><b>2.4GHz + 868MHz</b></div>
              <div><small>LINK</small><b>−119 dBm</b></div>
              <div><small>PIPELINE</small><b>4-STAGE</b></div>
            </div>
          </div>
        </section>

        <section className="archive-section" id="hardware">
          <div className="archive-heading">
            <p>// HARDWARE_MATRIX</p>
            <h2>Vyber si svůj hardware</h2>
            <span>Pět zařízení, pět jasných úloh. Každá deska má vlastní stránku a praktickou znalostní bázi.</span>
          </div>
          <div className="hardware-grid">
            {posts.map((post, index) => (
              <a className="hardware-card" href={sitePath(`/prispevky/${post.slug}`)} key={post.slug}>
                <span className="hardware-tag">{index === 0 ? "RISC-V" : index === 1 ? "AI / BLE" : index === 2 ? "LORA + GPS" : index === 3 ? "LORA BRIDGE" : "E-PAPER"}</span>
                <div className="hardware-image"><img src={sitePath(post.image)} alt="" /></div>
                <div className="hardware-copy">
                  <small>NODE_0{index + 1}</small>
                  <h3>{index === 0 ? "ESP32-C3" : index === 1 ? "ESP32-S3" : index === 2 ? "T-BEAM" : index === 3 ? "T3-S3" : "EPD47"}</h3>
                  <p>{post.excerpt}</p>
                  <i>→</i>
                </div>
              </a>
            ))}
          </div>
        </section>

        <section className="archive-section network-section">
          <div className="archive-heading">
            <p>// NETWORK_TOPOLOGY</p>
            <h2>Jak je síť zapojená</h2>
            <span>Lokální MQTT infrastruktura, e-paper dashboard a mobilní LoRa základna nad společným napájením.</span>
          </div>
          <img
            className="network-map"
            src={sitePath("/images/network-topology-b.svg")}
            alt="Topologie ESP32 sítě: C3 senzor, S3 gateway, EPD47 dashboard, Raspberry Pi MQTT broker, T3-S3 LoRa bridge, T-Beam GPS a battery pack 8×18650"
          />
        </section>

        <section className="archive-section features-section">
          <div className="archive-heading">
            <p>// WHY_ESP32</p>
            <h2>Přednosti platformy</h2>
            <span>Proč je ESP32 de-facto standard pro embedded vývoj v našem projektu.</span>
          </div>
          <div className="feature-grid">
            {featureCards.map(([icon, title, text]) => (
              <article className="feature-card" key={title}>
                <b>{icon}</b><h3>{title}</h3><p>{text}</p>
              </article>
            ))}
          </div>
          <div className="stat-grid">
            <div><b>240<small>MHz</small></b><span>MAX CLOCK</span></div>
            <div><b>15<small>km</small></b><span>LORA RANGE*</span></div>
            <div><b>10<small>µA</small></b><span>DEEP SLEEP</span></div>
            <div><b>2.4<small>GHz</small></b><span>WIFI RADIO</span></div>
          </div>
        </section>

        <section className="archive-section">
          <div className="archive-heading">
            <p>// PROTOCOL_STACK</p>
            <h2>Protokoly // ESP32</h2>
            <span>Funkční znalostní báze od kompilace přes long-range rádio po publish/subscribe messaging.</span>
          </div>
          <div className="protocol-grid">
            {protocolCards.map(([index, title, text, href, code]) => (
              <a className="protocol-card" href={sitePath(href)} key={title}>
                <small>{index}</small><h3>{title}</h3><p>{text}</p><code>$ {code}</code>
              </a>
            ))}
          </div>
        </section>

        <section className="archive-section repo-section">
          <div className="archive-heading">
            <p>// REPOSITORY_INDEX</p>
            <h2>Hlavní repozitáře</h2>
            <span>Otevřený zdrojový kód. Clone, build, deploy.</span>
          </div>
          <div className="repo-grid">
            <article>
              <small>⌬ ESPRESSIF</small><h3>espressif / esp-idf</h3>
              <p>Oficiální IoT Development Framework a SDK pro rodinu ESP32.</p>
              <code>$ git clone espressif/esp-idf.git</code>
            </article>
            <article>
              <small>⌬ ESPRESSIF</small><h3>espressif / arduino-esp32</h3>
              <p>Arduino core pro ESP32 s podporou C3, S3 i T-Beam zařízení.</p>
              <code>$ git clone espressif/arduino-esp32.git</code>
            </article>
          </div>
          <RepoButton repoKey="projectIndex">OTEVŘÍT GITHUB INDEX</RepoButton>
        </section>
      </main>
      <Footer />
    </>
  );
}
