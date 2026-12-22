import { useEffect } from "react";

const DEFAULT_TITLE = "Big Bench App — Mappa e Passaporto";

export const useDocumentTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · Big Bench App` : DEFAULT_TITLE;
  }, [title]);
};
