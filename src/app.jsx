import {
  StrictMode,
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { createRoot } from "react-dom/client";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { Site, useSite, icons as I, pic, storage, Tile } from "./shared";
import { Projects } from "./projects";
import { Contact, Services, Game, About } from "./sections";

const routes = ["home", "projects", "about", "services", "game", "contact"];
const labels = [
  ["Главная", "Home"],
  ["Проекты", "Projects"],
  ["Обо мне", "About me"],
  ["Услуги", "Services"],
  ["Игра", "Game"],
  ["Контакты", "Contact"],
];
const colors = [
  ["#1749ff", "0deg", "Синий", "Blue"],
  ["#ff6eae", "100deg", "Розовый", "Pink"],
  ["#ff7b32", "168deg", "Оранжевый", "Orange"],
  ["#71c849", "255deg", "Зелёный", "Green"],
];
function Header() {
  const { page, lang, t, href, route } = useSite();
  return (
    <header id="header">
      <a
        className="brand"
        aria-label={t("mk, Максим, главная", "mk, Maxim, home")}
        href={href("home")}
      >
        mk
        <sup>
          <I.Asterisk />
        </sup>
      </a>
      <div className="tools">
        <nav className="langs" aria-label={t("Язык", "Language")}>
          <a
            href={"#/ru/" + route}
            lang="ru"
            aria-label="RU, Русский"
            aria-current={lang === "ru" || undefined}
          >
            RU
          </a>
          <span aria-hidden="true">/</span>
          <a
            href={"#/en/" + route}
            lang="en"
            aria-label="EN, English"
            aria-current={lang === "en" || undefined}
          >
            EN
          </a>
        </nav>
        <Button asChild>
          {page === "contact" ? (
            <a href={href("projects")}>
              {t("Проекты", "Projects")}
              <I.ArrowUpRight data-icon="inline-end" />
            </a>
          ) : (
            <a href={href("contact")}>
              {t("Связаться", "Get in touch")}
              <I.ArrowUpRight data-icon="inline-end" />
            </a>
          )}
        </Button>
      </div>
    </header>
  );
}
function Dock() {
  const { t, page, href } = useSite();
  return (
    <nav id="dock" aria-label={t("Разделы сайта", "Navigation")}>
      {routes.map((r, i) => (
        <a
          key={r}
          className="dock-btn"
          href={href(r)}
          aria-current={page === r ? "page" : undefined}
          aria-label={t(...labels[i])}
          onClick={() => {
            if (page === r) window.scrollTo(0, 0);
          }}
        >
          <Tile id={i} />
          <span className="tip" aria-hidden="true">
            {t(...labels[i])}
          </span>
        </a>
      ))}
    </nav>
  );
}
function Inscription() {
  const { t } = useSite();
  const ref = useRef(null);
  useLayoutEffect(() => {
    // Handwriting flourish following the tail of the caption.
    const pen = ref.current.getContext("2d");
    pen.clearRect(0, 0, 320, 228);
    pen.strokeStyle = getComputedStyle(ref.current).color;
    pen.lineCap = "round";
    pen.lineJoin = "round";
    pen.lineWidth = 8.5;
    pen.beginPath();
    pen.moveTo(290, 18);
    pen.bezierCurveTo(286, 112, 137, 162, 136, 107);
    pen.bezierCurveTo(135, 57, 253, 106, 144, 167);
    pen.quadraticCurveTo(95, 194, 20, 178);
    pen.lineTo(66, 153);
    pen.moveTo(21, 179);
    pen.lineTo(52, 219);
    pen.stroke();
  }, []);
  return (
    <span className="note">
      {t("веб-дизайнер", "web designer")}
      <canvas aria-hidden="true" width="320" height="228" ref={ref} />
    </span>
  );
}
export function Mascot({ color = 0 }) {
  const ref = useRef(null);
  useEffect(() => {
    let frame = 0;
    const root = ref.current,
      mq = matchMedia("(prefers-reduced-motion: reduce)");
    const follow = (ev) => {
      if (mq.matches) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const b = root.getBoundingClientRect();
        const x = ev ? ev.clientX - b.left - b.width / 2 : 0;
        const y = ev ? ev.clientY - b.top - b.height * 0.48 : 0;
        const radius = (b.width * 0.02) / Math.hypot(x, y, b.width * 0.21);
        root.style.setProperty("--dx", x * radius + "px");
        root.style.setProperty("--dy", y * radius + "px");
      });
    };
    const reset = () => follow(null);
    window.addEventListener("pointermove", follow, { passive: true });
    window.addEventListener("pointerdown", follow, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      window.removeEventListener("pointermove", follow);
      window.removeEventListener("pointerdown", follow);
      document.documentElement.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div
      ref={ref}
      className="mascot"
      style={{ "--hue": colors[color][1] }}
      aria-hidden="true"
    >
      <img
        fetchPriority="high"
        src="assets/blue.webp"
        width="1402"
        height="1122"
        alt=""
      />
      <span className="eye">
        <i />
      </span>
      <span className="eye right">
        <i />
      </span>
    </div>
  );
}
function Palette() {
  const { t, color, setColor } = useSite();
  const title = t("Цвет персонажа", "Character colour");
  const controls = (
    <ToggleGroup
      type="single"
      className="colors"
      value={String(color)}
      onValueChange={(v) => {
        if (v !== "") setColor(Number(v));
      }}
      aria-label={title}
    >
      {colors.map(([hex, , ru, en], index) => (
        <ToggleGroupItem
          key={hex}
          style={{ "--color": hex }}
          aria-label={t(ru, en)}
          title={t(ru, en)}
          value={String(index)}
        />
      ))}
    </ToggleGroup>
  );
  return (
    <>
      {controls}
      <Button
        className="pick"
        variant="round"
        size="icon"
        popoverTarget="palette"
        aria-label={title}
      >
        <I.Palette />
      </Button>
      <div popover="auto" id="palette">
        {controls}
      </div>
    </>
  );
}
function Home() {
  const { t, href, color } = useSite();
  return (
    <section className="hero">
      <h1 className="hero-title">{t("Максим", "Maxim")}</h1>
      <Mascot color={color} />
      <Inscription />
      <a className="shortcut" href={href("projects")}>
        <span className="stack" aria-hidden="true">
          {["flore", "focus", "apex"].map((id) => (
            <img key={id} alt="" src={pic(id)} />
          ))}
        </span>
        <span className="text-link">
          {t("Мои проекты", "My projects")} <I.ArrowUpRight />
        </span>
      </a>
      <Palette />
    </section>
  );
}
function App() {
  const [hash, setHash] = useState(location.hash);
  const [color, updateColor] = useState(() =>
    Math.max(0, Math.min(3, Number(storage.get("color", "0")) || 0)),
  );
  const setColor = (n) => {
    updateColor(n);
    storage.set("color", n);
  };
  const main = useRef(null);
  const first = useRef(location.hash);
  const parts = hash.split("/").slice(1);
  const lang = ["ru", "en"].includes(parts[0])
    ? parts.shift()
    : storage.get("locale", "ru") === "en"
      ? "en"
      : "ru";
  const t = (ru, en) => (lang === "en" ? en : ru);
  const page = routes.includes(parts[0]) ? parts[0] : "home",
    id = page === "projects" ? parts[1] : null;
  const route = page + (id ? "/" + id : "");
  const href = (r) => "#/" + lang + "/" + r;
  useEffect(() => {
    const changed = () => setHash(location.hash);
    window.addEventListener("hashchange", changed);
    return () => window.removeEventListener("hashchange", changed);
  }, []);
  useLayoutEffect(() => {
    document.body.dataset.page = page;
    document.documentElement.lang = lang;
    document.title =
      page === "home"
        ? t("Максим · Веб-дизайнер", "Maxim · Web designer")
        : t(...labels[routes.indexOf(page)]) + t(" · Максим", " · Maxim");
    storage.set("locale", lang);
    if (first.current !== hash) {
      if (first.current.split("/").slice(2).join("/") !== route)
        window.scrollTo(0, 0);
      if (document.activeElement?.closest("#dock, .langs") == null)
        main.current.focus({ preventScroll: true });
      first.current = hash;
    }
  }, [hash]);
  return (
    <Site.Provider value={{ lang, t, href, page, route, id, color, setColor }}>
      <Header />
      <main id="view" ref={main} tabIndex={-1}>
        {page === "home" ? (
          <Home />
        ) : (
          <div key={route} className="arrive">
            {
              {
                projects: <Projects />,
                game: <Game />,
                services: <Services />,
                about: <About character={<Mascot color={color} />} />,
                contact: <Contact />,
              }[page]
            }
          </div>
        )}
      </main>
      <Dock />
    </Site.Provider>
  );
}
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
