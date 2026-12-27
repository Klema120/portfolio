import { Showcase } from "./showcase";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogClose,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { icons as I, useSite, pic, external, storage } from "./shared";
import { projects, contact } from "./content";

export function Projects() {
  const { t, id, href } = useSite();
  const list = projects(t);
  const [layout, setLayout] = useState(() => storage.get("layout", "reel"));
  const index = list.findIndex((p) => p.id === id);
  if (index !== -1)
    return <Project p={list[index]} next={list[(index + 1) % list.length]} />;
  const views = (
    <ToggleGroup
      type="single"
      className="view-buttons"
      value={layout}
      aria-label={t("Вид проектов", "Project layout")}
      onValueChange={(v) => {
        if (v) {
          setLayout(v);
          storage.set("layout", v);
        }
      }}
    >
      <ToggleGroupItem value="reel" aria-label={t("Карусель", "Carousel")}>
        <I.CardsThree />
      </ToggleGroupItem>
      <ToggleGroupItem value="grid" aria-label={t("Сетка", "Grid")}>
        <I.GridFour />
      </ToggleGroupItem>
      <ToggleGroupItem value="list" aria-label={t("Список", "List")}>
        <I.Rows />
      </ToggleGroupItem>
    </ToggleGroup>
  );
  if (layout === "reel")
    return <Showcase list={list} views={views} Project={Project} />;
  return (
    <section className="page project-index">
      <div className="index-top">
        <h1 className="heading">
          {t("Проекты", "Projects")}
          <sup>{list.length}</sup>
        </h1>
        {views}
      </div>
      <div className={"work-items " + layout} key={layout}>
        {list.map((p, i) => (
          <a key={p.id} href={href("projects/" + p.id)} className="work">
            <figure>
              <img
                src={pic(p.id)}
                width={1500}
                height={940}
                loading={i > 1 ? "lazy" : "eager"}
                alt={t("Главная страница сайта ", "Home page of ") + p.name}
              />
            </figure>
            <div className="caption">
              <div>
                <h2>{p.name}</h2>
                <p>{p.type}</p>
              </div>
              <I.ArrowUpRight />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

export function Project({ p, next, initial = 0, close }) {
  const { t, href } = useSite();
  const [n, setN] = useState(initial),
    [open, setOpen] = useState(!!close),
    [zoom, setZoom] = useState(false);
  const start = useRef(null);
  const jump = (i) => {
    setZoom(false);
    setN((i + 4) % 4);
  };
  useEffect(() => {
    function key(e) {
      if (
        e.altKey ||
        e.ctrlKey ||
        e.metaKey ||
        e.target.closest("[data-slot=toggle-group]") ||
        zoom ||
        e.defaultPrevented
      )
        return;
      if (e.key === "ArrowRight") jump(n + 1);
      if (e.key === "ArrowLeft") jump(n - 1);
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [n, zoom]);
  const swipe = {
    onTouchStart: (e) => {
      start.current = e.touches.length === 1 ? e.touches[0] : null;
    },
    onTouchEnd: (e) => {
      if (!start.current || zoom) return;
      const dx = e.changedTouches[0].clientX - start.current.clientX;
      const dy = e.changedTouches[0].clientY - start.current.clientY;
      if (Math.abs(dx) > Math.max(46, Math.abs(dy) * 1.5))
        jump(n + (dx < 0 ? 1 : -1));
      start.current = null;
    },
  };
  const image = (
    <img
      className="frame"
      key={n}
      src={pic(p.id, n + 1)}
      alt={p.name + " · " + p.views[n]}
    />
  );
  const arrows = (
    <div className="arrows">
      <Button
        variant="round"
        size="icon"
        aria-label={t("Предыдущий кадр", "Previous screenshot")}
        onClick={() => jump(n - 1)}
      >
        <I.ArrowLeft />
      </Button>
      <span aria-live="polite">{n + 1} / 4</span>
      <Button
        variant="round"
        size="icon"
        aria-label={t("Следующий кадр", "Next screenshot")}
        onClick={() => jump(n + 1)}
      >
        <I.ArrowRight />
      </Button>
    </div>
  );
  const dialog = (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) close?.();
        setOpen(v);
        setZoom(false);
      }}
    >
      {!close && (
        <DialogTrigger asChild>
          <button
            className="cover-open"
            {...swipe}
            aria-label={t("Открыть на весь экран", "View full screen")}
          >
            {image}
            <span>
              <I.ArrowsOut />
            </span>
          </button>
        </DialogTrigger>
      )}
      <DialogContent showCloseButton={false}>
        <div className="modal-top">
          <DialogTitle>{p.name}</DialogTitle>
          <div className="modal-actions">
            <Button
              variant="round"
              size="icon"
              aria-label={
                zoom
                  ? t("Уместить в окне", "Fit to screen")
                  : t("Увеличить", "Zoom in")
              }
              onClick={() => setZoom(!zoom)}
            >
              {zoom ? <I.ArrowsIn /> : <I.MagnifyingGlassPlus />}
            </Button>
            <DialogClose asChild>
              <Button
                variant="round"
                size="icon"
                aria-label={t("Закрыть", "Close")}
              >
                <I.X />
              </Button>
            </DialogClose>
          </div>
        </div>
        <div
          key={n + String(zoom)}
          className={
            "viewport" + (zoom ? " zoom" : "") + (n === 3 ? " vertical" : "")
          }
          {...swipe}
        >
          <button
            className="zoom-content"
            aria-label={
              zoom
                ? t("Уменьшить", "Zoom out")
                : t("Рассмотреть детали", "See details")
            }
            onClick={() => setZoom(!zoom)}
          >
            {image}
          </button>
        </div>
        <div className="modal-bottom">
          <DialogDescription>
            {close ? (
              <a className="more-info" href={href("projects/" + p.id)}>
                {t("О проекте", "Project details")}
                <I.ArrowUpRight />
              </a>
            ) : (
              p.views[n]
            )}
          </DialogDescription>
          {arrows}
        </div>
      </DialogContent>
    </Dialog>
  );
  if (close) return dialog;
  return (
    <article className="page project">
      <div className="trail">
        <a href={href("projects")}>
          <I.ArrowLeft />
          {t("Все проекты", "All projects")}
        </a>
        <a href={href("projects/" + next.id)}>
          {t("Следующий проект", "Next project")}
          <I.ArrowRight />
        </a>
      </div>
      <div className="case">
        <div className="gallery">
          {dialog}
          <div className="under">
            <ToggleGroup
              type="single"
              value={String(n)}
              onValueChange={(v) => {
                if (v !== "") jump(Number(v));
              }}
              className="thumbs"
              aria-label={t("Скриншоты", "Screenshots")}
            >
              {p.views.map((title, i) => (
                <ToggleGroupItem
                  key={i}
                  value={String(i)}
                  aria-label={title}
                  title={title}
                >
                  <img src={pic(p.id, i + 1)} alt="" />
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
            {arrows}
          </div>
        </div>
        <div className="case-text">
          <p className="category">{p.type}</p>
          <h1>{p.name}</h1>
          <p>{p.description}</p>
          <div className="actions">
            <Button asChild>
              <a
                {...external}
                href={"https://klema120.github.io/" + p.repo + "/"}
              >
                {t("Открыть сайт", "Visit site")}{" "}
                <I.ArrowUpRight data-icon="inline-end" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a {...external} href={contact.github + "/" + p.repo}>
                <I.GithubLogo data-icon="inline-start" />
                GitHub
              </a>
            </Button>
          </div>
        </div>
      </div>
    </article>
  );
}
