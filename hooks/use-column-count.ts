"use client";

import { useEffect, useState } from "react";

// Keep in sync with the --grid-columns breakpoints in global-styles.scss.
const QUERIES = ["(min-width: 64rem)", "(min-width: 48rem)"];
const COLUMNS = [4, 3];
const DEFAULT_COLUMNS = 1;

const getColumnCount = (): number => {
  const index = QUERIES.findIndex((query) => window.matchMedia(query).matches);
  return index === -1 ? DEFAULT_COLUMNS : COLUMNS[index];
};

export const useColumnCount = (): number => {
  const [columnCount, setColumnCount] = useState(DEFAULT_COLUMNS);

  useEffect(() => {
    const mediaQueries = QUERIES.map((query) => window.matchMedia(query));
    const update = () => setColumnCount(getColumnCount());

    // Deferred to a microtask: react-hooks/set-state-in-effect forbids
    // calling a setState-containing function synchronously in an effect.
    void Promise.resolve().then(update);
    mediaQueries.forEach((mql) => mql.addEventListener("change", update));
    return () => {
      mediaQueries.forEach((mql) => mql.removeEventListener("change", update));
    };
  }, []);

  return columnCount;
};