import { useEffect, useMemo, useState } from "react";
import {
  Button,
  Dialog,
  DialogActions,
  DialogBody,
  DialogContent,
  DialogSurface,
  DialogTitle,
  DialogTrigger
} from "@fluentui/react-components";
import { Dismiss20Regular } from "@fluentui/react-icons";
import CoverCard from "./CoverCard";

const DESKTOP_PAGE_SIZE = 12;
const MOBILE_PAGE_SIZE = 4;

function CoverListDialog({ items, title, labels }) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(DESKTOP_PAGE_SIZE);
  const pageCount = Math.max(1, Math.ceil(items.length / pageSize));

  useEffect(() => {
    const updatePageSize = () => {
      setPageSize(window.matchMedia("(max-width: 768px)").matches ? MOBILE_PAGE_SIZE : DESKTOP_PAGE_SIZE);
    };
    updatePageSize();
    window.addEventListener("resize", updatePageSize);
    return () => window.removeEventListener("resize", updatePageSize);
  }, []);

  useEffect(() => {
    setPage((value) => Math.min(value, pageCount));
  }, [pageCount]);

  const visibleItems = useMemo(() => {
    const start = (page - 1) * pageSize;
    return items.slice(start, start + pageSize);
  }, [items, page, pageSize]);

  return (
    <Dialog onOpenChange={(_, data) => { if (data.open) setPage(1); }}>
      <DialogTrigger disableButtonEnhancement>
        <Button size="large" disabled={items.length === 0}>
          {labels.viewAll}
        </Button>
      </DialogTrigger>
      <DialogSurface className="cover-list-dialog">
        <DialogBody>
          <DialogTitle
            action={
              <DialogTrigger action="close" disableButtonEnhancement>
                <Button appearance="subtle" icon={<Dismiss20Regular />} aria-label={labels.close} />
              </DialogTrigger>
            }
          >
            {title}
          </DialogTitle>
          <DialogContent className="cover-list-dialog-grid">
            {visibleItems.map((item) => <CoverCard key={item.key} item={item} />)}
          </DialogContent>
          <DialogActions className="cover-pagination">
            <Button onClick={() => setPage((value) => value - 1)} disabled={page <= 1}>
              {labels.previous}
            </Button>
            <span aria-live="polite">{labels.page} {page} / {pageCount}</span>
            <Button onClick={() => setPage((value) => value + 1)} disabled={page >= pageCount}>
              {labels.next}
            </Button>
          </DialogActions>
        </DialogBody>
      </DialogSurface>
    </Dialog>
  );
}

export default CoverListDialog;
