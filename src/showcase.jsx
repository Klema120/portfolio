import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { icons as I, useSite, pic } from "./shared";

let remembered = 0;
export function Showcase({ list, views, Project }) {
  const { t, href, lang } = useSite();
  const [n, setN] = useState(remembered),
    [picture, setPicture] = useState(null);
  const drag = useRef(null),
    suppress = useRef(false),
    active = useRef(null);
  const p = list[n],
    count = list.length;
  const step = (dir) => setN((prev) => (prev + dir + count) % count);
  useEffect(() => {
    remembered = n;
    if (document.activeElement?.classList.contains("slide"))
      active.current?.focus({ preventScroll: true });
  }, [n]);
  useEffect(() => {
    if (picture !== null) return;
    let last = -500,
      amount = 0;
    function wheel(e) {
      if (e.ctrlKey || e.metaKey) return;
      if (e.cancelable) e.preventDefault();
      if (performance.now() - last < 460) return;
      amount += Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      if (Math.abs(amount) < 25 && e.deltaMode === 0) return;
      step(Math.sign(amount));
      amount = 0;
      last = performance.now();
    }
    function key(e) {
      if (
        e.target.closest("[data-slot=toggle-group]") ||
        e.ctrlKey ||
        e.metaKey ||
        e.altKey
      )
        return;
      if (["ArrowLeft", "ArrowUp", "ArrowDown", "ArrowRight"].includes(e.key)) {
        e.preventDefault();
        step(["ArrowRight", "ArrowDown"].includes(e.key) ? 1 : -1);
      }
    }
    window.addEventListener("keydown", key);
    window.addEventListener("wheel", wheel, { passive: false });
    return () => {
      window.removeEventListener("keydown", key);
      window.removeEventListener("wheel", wheel);
    };
  }, [picture, lang]);
  function start(e) {
    if (!e.isPrimary || e.button !== 0) return;
    suppress.current = false;
    drag.current = [e.clientX, e.clientY];
    e.target.setPointerCapture?.(e.pointerId);
  }
  function end(e) {
    if (!drag.current || !e.isPrimary) return;
    const x = e.clientX - drag.current[0],
      y = e.clientY - drag.current[1];
    drag.current = null;
    if (Math.max(Math.abs(x), Math.abs(y)) < 36) return;
    suppress.current = true;
    step(-Math.sign(Math.abs(x) > Math.abs(y) ? x : y));
  }
  const title = t("Проекты", "Projects");
  return (
    <section
      className="showcase"
      aria-label={title}
      aria-roledescription={t("Карусель", "Carousel")}
    >
      <div className="wash" aria-hidden="true">
        {list.map((item, k) => (
          <img key={item.id} alt="" data-current={k === n} src={pic(item.id)} />
        ))}
      </div>
      <div className="exhibit-head">
        <a className="return" href={href("home")}>
          <I.ArrowLeft />
          {t("Назад", "Back")}
        </a>
        <h1>{title}</h1>
        <div className="switches">
          <a
            className="other-lang"
            href={lang === "ru" ? "#/en/projects" : "#/ru/projects"}
            lang={t("en", "ru")}
          >
            {t("EN", "RU")}
          </a>
          {views}
        </div>
      </div>
      <div
        className="reel"
        onPointerDown={start}
        onPointerUp={end}
        onPointerCancel={() => (drag.current = null)}
      >
        {list.map((item, k) => {
          const half = Math.floor(count / 2),
            pos = ((k - n + count + half) % count) - half;
          return (
            <button
              key={item.id}
              ref={pos === 0 ? active : null}
              className="slide"
              data-pos={pos}
              aria-label={
                pos === 0 ? t("Увеличить ", "Enlarge ") + item.name : item.name
              }
              tabIndex={pos === 0 ? 0 : -1}
              aria-hidden={pos !== 0}
              onClick={(e) => {
                if (suppress.current && e.detail !== 0) {
                  suppress.current = false;
                  return;
                }
                if (pos !== 0) {
                  step(pos);
                  return;
                }
                setPicture(
                  matchMedia("(max-aspect-ratio:4/5)").matches ? 3 : 0,
                );
              }}
            >
              <picture>
                <source
                  media="(max-aspect-ratio:4/5)"
                  srcSet={pic(item.id, 4)}
                />
                <img src={pic(item.id)} draggable="false" alt={item.name} />
              </picture>
            </button>
          );
        })}
      </div>
      <div className="exhibit-foot">
        <div aria-live="polite" className="current-work">
          <small>
            {String(n + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          </small>
          <a key={p.id} href={href("projects/" + p.id)}>
            {p.name}
            <I.ArrowUpRight />
          </a>
        </div>
        <Button asChild>
          <a href={href("contact")}>
            {t("Связаться", "Get in touch")}
            <I.ArrowUpRight data-icon="inline-end" />
          </a>
        </Button>
        <div className="arrows">
          <Button
            variant="round"
            size="icon"
            aria-label={t("Предыдущий проект", "Previous project")}
            onClick={() => step(-1)}
          >
            <I.ArrowLeft />
          </Button>
          <Button
            variant="round"
            size="icon"
            aria-label={t("Следующий проект", "Next project")}
            onClick={() => step(1)}
          >
            <I.ArrowRight />
          </Button>
        </div>
      </div>
      {picture !== null && (
        <Project
          p={p}
          initial={picture}
          close={() => {
            setPicture(null);
            active.current?.focus({ preventScroll: true });
          }}
        />
      )}
    </section>
  );
}
