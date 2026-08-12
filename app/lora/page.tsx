import { Footer, Metric, PageHero, RepoButton } from "../site-components";

export default function LoraPage() {
  return (
    <>
      <PageHero
        active="LoRa"
        eyebrow="868 MHz / SX1262"
        title="LoRa, když Wi‑Fi končí za dveřmi"
        intro="Pomalá, úsporná a překvapivě houževnatá linka. Tady řešíme reálný dosah, RSSI, SNR, RTT i šifrování paketů mezi T-Beamem a T3-S3."
      />
      <main className="page-content">
        <div className="metrics inner-metrics">
          <Metric icon="⌁" value="−119 dBm" label="nejzazší funkční spojení" tone="cyan" />
          <Metric icon="◴" value="1.68 s" label="běžné PING/PONG RTT" tone="lime" />
          <Metric icon="≋" value="868 MHz" label="EU ISM pásmo" tone="mint" />
        </div>
        <section className="split-copy">
          <div>
            <p className="eyebrow"><span /> Parametry linky</p>
            <h2>Dosah nezačíná výkonem.</h2>
          </div>
          <div>
            <p>
              Anténa, její umístění, bandwidth, spreading factor a coding rate
              rozhodují dřív než poslední decibely vysílacího výkonu. Testovaný
              základ běží na 868 MHz, BW 125 kHz, SF9, CR 4/7 a 17 dBm.
            </p>
            <p>
              Stav linky se neodhaduje podle jedné hodnoty RSSI. Sledujeme také
              SNR, stáří posledního paketu, RTT a LOST/RESTORED události.
            </p>
          </div>
        </section>
        <section className="tech-strip">
          <div><small>Frekvence</small><b>868.000 MHz</b></div>
          <div><small>Bandwidth</small><b>125 kHz</b></div>
          <div><small>Spreading factor</small><b>SF9</b></div>
          <div><small>Coding rate</small><b>4/7</b></div>
          <div><small>TX power</small><b>17 dBm</b></div>
        </section>
        <section className="security-panel">
          <div>
            <p className="eyebrow"><span /> Packet security</p>
            <h2>Paket se nejdřív ověří. Až potom něco udělá.</h2>
            <p>
              ChaCha20‑Poly1305 chrání obsah i integritu. Boot counter a packet
              counter brání přehrání starého rámce. Packet filter odmítne chybnou
              délku, neznámého odesílatele a nesmyslný typ dřív, než data dorazí
              do MQTT nebo aplikační logiky.
            </p>
          </div>
          <div className="packet">
            <span>LC</span><span>VER</span><span>SENDER</span><span>COUNTER</span><span>••••••••</span><span>TAG 16B</span>
          </div>
        </section>
        <RepoButton repoKey="loraLibrary">RadioLib na GitHubu</RepoButton>
      </main>
      <Footer />
    </>
  );
}
