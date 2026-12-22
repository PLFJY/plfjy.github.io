import { useEffect, useMemo, useState } from "react";
import { Spinner } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { loadGamesItems, shuffleGamesItems } from "../api/gamesManifest";
import CoverListDialog from "./media/CoverListDialog";
import CoverMarqueeCarousel from "./media/CoverMarqueeCarousel";

function GamesSection() {
  const { t } = useTranslation();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    loadGamesItems()
      .then((loadedItems) => isMounted && setItems(loadedItems))
      .catch((error) => {
        console.warn("Games data could not be loaded.", error);
        if (isMounted) setItems([]);
      })
      .finally(() => isMounted && setIsLoading(false));
    return () => { isMounted = false; };
  }, []);

  const mediaItems = useMemo(
    () => items.map((item) => ({
      key: item.key,
      title: item.title.name || item.note || "Untitled",
      subtitle: item.title.localized || item.note || "",
      cover: item.cover,
      url: item.url,
      meta: item.meta
    })),
    [items]
  );
  const shuffledItems = useMemo(() => shuffleGamesItems(mediaItems), [mediaItems]);

  return (
    <section className="section">
      <h2 className="section-title">{t("sections.games")}</h2>
      <div className="section-content media-section-content">
        {isLoading && <Spinner size="small" label={t("games.loading")} />}
        {!isLoading && items.length === 0 && <p className="media-state-text" role="status">{t("games.empty")}</p>}
        {!isLoading && shuffledItems.length > 0 && <CoverMarqueeCarousel items={shuffledItems} />}
      </div>
      <div className="media-section-actions">
        <CoverListDialog
          items={mediaItems}
          title={t("sections.games")}
          labels={{
            viewAll: t("games.viewAll"),
            close: t("games.close"),
            previous: t("games.previous"),
            next: t("games.next"),
            page: t("games.page")
          }}
        />
      </div>
    </section>
  );
}

export default GamesSection;
