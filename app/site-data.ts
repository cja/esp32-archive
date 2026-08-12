import type { GithubLinkKey } from "./github-config";

export type Post = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  image: string;
  metric: string;
  repoKey: GithubLinkKey;
};

export const posts: Post[] = [
  {
    slug: "esp32-c3",
    category: "ESP32-C3 · senzorový uzel",
    title: "Malý uzel, který měří a neruší",
    excerpt: "Teplota, vlhkost, Wi‑Fi telemetrie a MQTT status v kompaktním firmwaru připraveném pro další senzory.",
    image: "/images/card-c3-v2.png",
    metric: "0.1–0.2 W",
    repoKey: "c3",
  },
  {
    slug: "esp32-s3",
    category: "ESP32-S3 · gateway",
    title: "Výkonnější brána pro celou síť",
    excerpt: "S3 sbírá data z uzlů, hlídá jejich stav a staví mezi lokální sítí, LoRa rádiem a MQTT brokerem pevný most.",
    image: "/images/card-s3-v2.png",
    metric: "až 10 uzlů",
    repoKey: "s3",
  },
  {
    slug: "t-beam",
    category: "T-Beam · LoRa + GPS",
    title: "T-Beam jako terénní LoRa gateway",
    excerpt: "SX1262, OLED, GPS, měření RSSI/SNR a obousměrný PING/PONG. Funkční základ pro terénní testy i šifrovaný provoz.",
    image: "/images/card-tbeam-v2.png",
    metric: "−119 dBm",
    repoKey: "tBeam",
  },
  {
    slug: "t3-s3",
    category: "T3-S3 · MQTT ↔ LoRa bridge",
    title: "T3-S3 jako pevný LoRa most",
    excerpt: "Účelová brána se SX1262, frontou paketů a obousměrným převodem mezi lokální sítí a šifrovanou LoRa linkou.",
    image: "/images/card-t3s3-v2.png",
    metric: "TX fronta 8",
    repoKey: "t3S3",
  },
  {
    slug: "epd47",
    category: "EPD47 · e-paper dashboard",
    title: "T5 E-Paper jako tichý přehled sítě",
    excerpt: "Úsporný 4,7palcový zobrazovací klient s dotykem, PSRAM framebufferem a třemi stránkami pro gateway a senzorové nody.",
    image: "/images/card-epd47-v2.png",
    metric: "960 × 540",
    repoKey: "epd47",
  },
];
