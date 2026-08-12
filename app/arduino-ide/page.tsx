import { Footer, PageHero, RepoButton } from "../site-components";

export default function ArduinoPage() {
  return (
    <>
      <PageHero
        active="Arduino IDE"
        eyebrow="Nástroje"
        title="Arduino IDE bez zbytečných pastí"
        intro="Rychlé nastavení pro ESP32-C3, ESP32-S3 a LilyGO desky. Správná deska, partition scheme, knihovny a Serial Monitor na jednom místě."
      />
      <main className="page-content guide-layout">
        <aside className="toc">
          <small>Na stránce</small>
          <a href="#instalace">01 / Instalace</a>
          <a href="#deska">02 / Výběr desky</a>
          <a href="#knihovny">03 / Knihovny</a>
          <a href="#serial">04 / Serial Monitor</a>
        </aside>
        <article className="guide">
          <section id="instalace">
            <p className="eyebrow"><span /> 01 / Start</p>
            <h2>Nejdřív čistý základ</h2>
            <p>
              Do správce desek přidej balíček <strong>esp32 by Espressif Systems</strong>.
              Pro běžný projekt stačí stabilní verze a nové kompilování bez starých
              zbytků v cache. U většího repozitáře se vyplatí držet verzi jádra
              uvedenou přímo v README.
            </p>
            <div className="code-panel"><span>Board manager</span><code>esp32 by Espressif Systems</code><button aria-label="Kopírovat příkaz">COPY</button></div>
          </section>
          <section id="deska">
            <p className="eyebrow"><span /> 02 / Hardware</p>
            <h2>Deska musí odpovídat čipu</h2>
            <div className="spec-table">
              <div><b>ESP32-C3 Super Mini</b><span>ESP32C3 Dev Module</span><em>USB CDC On Boot: Enabled</em></div>
              <div><b>ESP32-S3</b><span>ESP32S3 Dev Module</span><em>PSRAM: OPI PSRAM</em></div>
              <div><b>T-Beam Supreme</b><span>ESP32S3 Dev Module</span><em>Flash 8 MB / PSRAM 8 MB</em></div>
            </div>
          </section>
          <section id="knihovny">
            <p className="eyebrow"><span /> 03 / Závislosti</p>
            <h2>Knihovny drž pod kontrolou</h2>
            <p>
              RadioLib obslouží SX1262, PubSubClient MQTT a ArduinoJson udrží
              telemetrii čitelnou. Verze zapisuj do dokumentace projektu; drobný
              update knihovny umí změnit chování rádia i velikost výsledného firmwaru.
            </p>
            <RepoButton repoKey="arduinoCore">
              Arduino core pro ESP32
            </RepoButton>
          </section>
          <section id="serial">
            <p className="eyebrow"><span /> 04 / Diagnostika</p>
            <h2>Serial log je první dashboard</h2>
            <p>
              Začni na 115200 baud, loguj významné přechody stavu a čítače
              reconnectů. Dobrý log řekne, zda čekáš na Wi‑Fi, MQTT, GPS fix nebo
              paket z LoRa rádia — bez zbytečného hádání.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
