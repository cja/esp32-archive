import type { ReactNode } from "react";
import type { Post } from "./site-data";
import { githubHref, githubLinks, type GithubLinkKey } from "./github-config";
import { sitePath } from "./site-path";

const navigation = [
  ["HOME", "/"],
  ["ESP32-C3", "/prispevky/esp32-c3"],
  ["ESP32-S3", "/prispevky/esp32-s3"],
  ["T-BEAM", "/prispevky/t-beam"],
  ["PŘÍSPĚVKY", "/prispevky"],
] as const;

export function Header({ active }: { active?: string }) {
  const current =
    active === "Domů"
      ? "HOME"
      : ["Příspěvky", "Arduino IDE", "LoRa", "MQTT"].includes(active ?? "")
        ? "PŘÍSPĚVKY"
        : active;
  return (
    <header className="site-header">
      <a className="brand" href={sitePath("/")} aria-label="ESP32 Archive – domů">
        <span>&gt;_</span> ESP32_ARCHIVE
      </a>
      <nav aria-label="Hlavní navigace">
        {navigation.map(([label, href]) => (
          <a className={current === label ? "active" : ""} href={sitePath(href)} key={label}>
            {label}
          </a>
        ))}
      </nav>
      <details className="mobile-menu">
        <summary aria-label="Otevřít navigaci">
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <span aria-hidden="true" />
          <b>MENU</b>
        </summary>
        <nav aria-label="Mobilní navigace">
          {navigation.map(([label, href]) => (
            <a className={current === label ? "active" : ""} href={sitePath(href)} key={label}>
              {label}
            </a>
          ))}
        </nav>
      </details>
      <div className="online"><span className="status-dot" /> ONLINE // 2026.07</div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <a className="brand" href={sitePath("/")}><span>&gt;_</span> ESP32_ARCHIVE</a>
      <p>Otevřený technický archiv ESP32, LoRa a MQTT projektů.</p>
      <div>
        <a href={sitePath("/prispevky")}>INDEX</a>
        <a href={sitePath("/mqtt")}>MQTT</a>
        <a href={githubLinks.footer} target="_blank" rel="noreferrer">GitHub ↗</a>
        <span>© 2026</span>
      </div>
    </footer>
  );
}

export function RepoButton({ repoKey, children }: { repoKey: GithubLinkKey; children: ReactNode }) {
  const href = sitePath(githubHref(repoKey));
  const external = href.startsWith("http");
  return (
    <a className="button button-repo" href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      <span className="github-mark" aria-hidden="true">●</span> {children} <i>↗</i>
    </a>
  );
}

export function Metric({ icon, value, label, tone }: {
  icon: string; value: string; label: string; tone: string;
}) {
  return (
    <article className={`metric ${tone}`}>
      <span className="metric-icon" aria-hidden="true">{icon}</span>
      <div><b>{value}</b><small>{label}</small></div>
    </article>
  );
}

export function PostCard({ post }: { post: Post }) {
  const repoHref = sitePath(githubHref(post.repoKey));
  return (
    <article className="post-card">
      <a className="post-image" href={sitePath(`/prispevky/${post.slug}`)}>
        <img src={sitePath(post.image)} alt="" />
        <span>{post.metric}</span>
      </a>
      <div className="post-body">
        <p>{post.category}</p>
        <h3><a href={sitePath(`/prispevky/${post.slug}`)}>{post.title}</a></h3>
        <div className="post-footer">
          <a href={sitePath(`/prispevky/${post.slug}`)}>Číst článek <span>→</span></a>
          <a href={repoHref} aria-label={`GitHub: ${post.title}`}>GitHub ↗</a>
        </div>
      </div>
    </article>
  );
}

export function PageHero({ eyebrow, title, intro, active }: {
  eyebrow: string; title: string; intro: string; active: string;
}) {
  return (
    <>
      <Header active={active} />
      <section className="page-hero terminal-page-hero">
        <p className="eyebrow"><span /> {eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </section>
    </>
  );
}
