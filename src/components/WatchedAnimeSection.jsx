import { useEffect, useMemo, useState } from "react";
import { Spinner } from "@fluentui/react-components";
import { useTranslation } from "react-i18next";
import { loadWatchedAnimeItems, shuffleAnimeItems } from "../api/watchedAnimeManifest";
import CoverListDialog from "./media/CoverListDialog";
import CoverMarqueeCarousel from "./media/CoverMarqueeCarousel";

function WatchedAnimeSection() {
  const { t, i18n } = useTranslation();
  const [items, setItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    loadWatchedAnimeItems()
      .then((loadedItems) => {
        if (isMounted) {
          setItems(loadedItems);
        }
      })
      .catch((error) => {
        console.warn("Watched anime data could not be loaded.", error);
        if (isMounted) {
          setItems([]);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoading(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const mediaItems = useMemo(
    () => items.map((item) => ({
      key: item.key,
      title: item.title?.native || item.note || "Untitled",
      subtitle:
        i18n.language === "en-US"
          ? item.title?.english || item.title?.localized || item.title?.native || item.note || ""
          : item.title?.localized || item.title?.english || item.title?.native || item.note || "",
      cover: item.cover,
      url: item.url || (item.tmdbType && item.tmdbId ? `https://www.themoviedb.org/${item.tmdbType}/${item.tmdbId}` : ""),
      meta: item.meta
    })),
    [i18n.language, items]
  );
  const shuffledItems = useMemo(() => shuffleAnimeItems(mediaItems), [mediaItems]);

  return (
    <section className="section">
      <h2 className="section-title">{t("sections.watchedAnime")}</h2>

      <div className="section-content media-section-content">
        {isLoading && <Spinner size="small" label={t("anime.loading")} />}
        {!isLoading && items.length === 0 && <p className="media-state-text" role="status">{t("anime.empty")}</p>}
        {!isLoading && shuffledItems.length > 0 && <CoverMarqueeCarousel items={shuffledItems} />}
      </div>

      <div className="media-section-actions">
        <CoverListDialog
          items={mediaItems}
          title={t("sections.watchedAnime")}
          labels={{
            viewAll: t("anime.viewAll"),
            close: t("anime.close"),
            previous: t("anime.previous"),
            next: t("anime.next"),
            page: t("anime.page")
          }}
        />
      </div>
    </section>
  );
}

export default WatchedAnimeSection;
