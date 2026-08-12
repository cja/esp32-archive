import { Footer, PageHero } from "../site-components";
import { posts } from "../site-data";
import { PostFilter } from "./post-filter";

export default function PostsPage() {
  return (
    <>
      <PageHero
        active="Příspěvky"
        eyebrow="Build log"
        title="Příspěvky z dílny"
        intro="Zapojení, firmware, slepé uličky i naměřené výsledky. Pět zařízení, jedna síť a průběžně rostoucí dokumentace."
      />
      <main className="page-content">
        <PostFilter posts={posts} />
      </main>
      <Footer />
    </>
  );
}
