import { useSyncExternalStore } from "react";
/** Addresses look like #/learn/python/p-print, so the site works from any folder without server rules. */
const now = () => location.hash.replace(/^#\/?/, "");
export const useRoute = () => useSyncExternalStore((f) => (addEventListener("hashchange", f), () => removeEventListener("hashchange", f)), now).split("/");
export const go = (to: string) => void (location.hash = "#/" + to);
