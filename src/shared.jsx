import { createContext, useContext } from "react";
import { glyphs } from "./glyphs";
export const Site = createContext(null);
export const useSite = () => useContext(Site);
export const external = { target: "_blank", rel: "noreferrer noopener" };
export const storage = {
  get(key, otherwise) {
    try {
      return localStorage.getItem("mk-" + key) ?? otherwise;
    } catch {
      return otherwise;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem("mk-" + key, value);
    } catch {}
  },
};
export const pic = (id, n = 1) => "assets/projects/" + id + n + ".webp";
export const icons = Object.fromEntries(
  Object.entries(glyphs).map(([name, value]) => [
    name.replace(/(^|-)([a-z])/g, (_, p, c) => c.toUpperCase()),
    (props) => (
      <span
        {...props}
        className="glyph"
        aria-hidden="true"
        dangerouslySetInnerHTML={{ __html: value }}
      />
    ),
  ]),
);
export function Tile({ id }) {
  return <span aria-hidden="true" className={"tile i" + id} />;
}
