import { Footer, PageHero } from "../site-components";
import { githubHref } from "../github-config";
import { sitePath } from "../site-path";
import { ContactForm } from "./contact-form";

export default function ContactPage() {
  return (
    <>
      <PageHero
        active="Kontakt"
        eyebrow="Spojení"
        title="Napiš. Ideálně i s logem."
        intro="Dotaz k zapojení, chyba ve firmwaru nebo nápad na další test? Čím přesnější popis, tím rychleji se dostaneme k podstatě."
      />
      <main className="page-content contact-layout">
        <section className="contact-aside">
          <p className="eyebrow"><span /> Co přiložit</p>
          <h2>Tři věci, které šetří čas.</h2>
          <ol>
            <li><span>01</span><div><b>Přesný typ desky</b><p>C3, S3, T-Beam a revize hardwaru.</p></div></li>
            <li><span>02</span><div><b>Relevantní výpis</b><p>Pár řádků před chybou i po ní.</p></div></li>
            <li><span>03</span><div><b>Co už jsi zkusil</b><p>Abychom nezačínali znovu od nuly.</p></div></li>
          </ol>
          <a className="text-link" href={sitePath(githubHref("issues"))}>GitHub issues ↗</a>
        </section>
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
