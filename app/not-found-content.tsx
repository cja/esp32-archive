import { Footer, Header } from "./site-components";
import { sitePath } from "./site-path";

export function NotFoundContent() {
  return (
    <>
      <Header />
      <main className="error-page">
        <section className="error-copy">
          <p className="eyebrow"><span /> ROUTE // NOT_FOUND</p>
          <p className="error-code">404</p>
          <h1>SIGNÁL<br />NENALEZEN</h1>
          <p>
            Tato cesta zatím není připojená. U odkazů na GitHub to znamená,
            že repozitář čeká na svou finální adresu.
          </p>
          <div className="error-actions">
            <a className="button" href={sitePath("/")}>ZPĚT NA HOME</a>
            <a className="text-link" href={sitePath("/prispevky")}>PROJÍT INDEX →</a>
          </div>
        </section>
        <aside className="error-terminal" aria-label="Diagnostika odkazu">
          <div><i /> <i /> <i /><b>route_check.log</b></div>
          <p><span>REQUEST</span><strong>/github/repository</strong></p>
          <p><span>STATUS</span><strong className="warning">UNRESOLVED</strong></p>
          <p><span>FALLBACK</span><strong>/404</strong></p>
          <code>&gt; čekám na připojení repozitáře_</code>
        </aside>
      </main>
      <Footer />
    </>
  );
}
