import { useSyncExternalStore } from "react";

const desktopQuery = "(min-width: 992px)";

function subscribe(onChange) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getSnapshot() {
  return window.matchMedia(desktopQuery).matches;
}

export default function useDesktopLayout() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
