# ESP32 Archive

Technický web pro ESP32-C3, ESP32-S3, T-Beam, T3-S3, EPD47, LoRa a MQTT.

## Lokální spuštění

Projekt1 používá Node.js, nikoliv Python, takže není potřeba `venv`.

Požadavky:

- Linux
- Node.js 22.13 nebo novější
- npm

Ve složce projektu spusť:

```bash
npm ci
npm run dev
```

Terminál vypíše lokální adresu, obvykle `http://localhost:5173`.

Server ukončíš pomocí `Ctrl+C`.

## Kontrola před publikováním

```bash
npm test
```

Příkaz sestaví web a spustí základní kontrolu výsledku.

## GitHub odkazy

Všechny adresy repozitářů jsou na jednom místě:

```text
app/github-config.ts
```

Dokud není konkrétní repozitář doplněný, jeho odkaz vede na místní stránku `/404`.
Odkaz na hlavní doménu GitHubu v patičce je samostatná výjimka.

## Důležité složky

- `app/` – stránky, komponenty, styly a konfigurace
- `public/images/` – obrázky webu
- `tests/` – základní kontrola sestavení
- `scripts/` – pomocné build skripty

## GitHub Pages

Projekt obsahuje statický export i workflow `.github/workflows/pages.yml`.
Název repozitáře a potřebný `basePath` workflow zjistí automaticky.

Lokální kontrola statického exportu bez GitHub prefixu:

```bash
npm run build:pages
python3 -m http.server 8080 --directory out
```

Export pak otevři na `http://localhost:8080/`. GitHub workflow při ostrém buildu
doplní prefix repozitáře automaticky.

Na GitHubu v `Settings → Pages` nastav jako zdroj **GitHub Actions**. Každý push
do větve `main` potom sestaví a publikuje web automaticky.
