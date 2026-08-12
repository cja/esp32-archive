import { Footer, PageHero, RepoButton } from "../site-components";

export default function MqttPage() {
  return (
    <>
      <PageHero
        active="MQTT"
        eyebrow="Telemetrie"
        title="MQTT jako nervová soustava projektu"
        intro="Lehký broker propojí nody, gateway, logger i dashboard. Každé zařízení má vlastní status, příkazy a potvrzení — bez pevného svázání jednotlivých částí."
      />
      <main className="page-content">
        <section className="topic-map">
          <div className="broker"><span className="status-dot" /><b>Mosquitto</b><small>192.168.50.82</small></div>
          <div className="topic-lines">
            <article><span>NODE →</span><code>esp32/nodes/c3-node-02/status</code><em>JSON</em></article>
            <article><span>APP →</span><code>esp32/nodes/c3-node-02/cmd</code><em>LED</em></article>
            <article><span>NODE →</span><code>esp32/nodes/c3-node-02/ack</code><em>OK</em></article>
            <article><span>GATE →</span><code>esp32/lora/link/status</code><em>RTT</em></article>
          </div>
        </section>
        <section className="split-copy">
          <div>
            <p className="eyebrow"><span /> Topic design</p>
            <h2>Témata jsou malé veřejné API.</h2>
          </div>
          <div>
            <p>
              Dobré názvy témat přežijí výměnu nodu, dashboardu i brokeru.
              Identita zařízení, typ zprávy a směr komunikace musí být jasné
              bez otevírání zdrojového kódu.
            </p>
            <p>
              Status zpráva obsahuje uptime, sílu Wi‑Fi, reconnecty, volnou
              paměť a stav rádia. Dashboard tak pozná nejen že zařízení mlčí,
              ale často i proč.
            </p>
          </div>
        </section>
        <div className="json-card">
          <div><span>LIVE PAYLOAD</span><i>c3-node-02 / status</i></div>
          <pre>{`{
  "online": true,
  "temperature": 22.7,
  "humidity": 58.1,
  "wifi_rssi": -64,
  "uptime_ms": 344921958,
  "mqtt_reconnects": 2
}`}</pre>
        </div>
        <RepoButton repoKey="mqttLibrary">
          PubSubClient na GitHubu
        </RepoButton>
      </main>
      <Footer />
    </>
  );
}
