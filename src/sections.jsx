import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { icons as I, useSite, pic, external, storage, Tile } from "./shared";
import { projects, contact } from "./content";

export function About({ character }) {
  const { t, href } = useSite();
  return (
    <section className="page about split">
      <div className="portrait">{character}</div>
      <div className="bio">
        <h1 className="heading">
          {t("Привет, я", "Hi, I’m")}
          <br />
          {t("Максим", "Maxim")}
          <span>.</span>
        </h1>
        <p>
          {t(
            "Я веб-дизайнер. Делаю сайты для тех, кому нужно показать свои работы, рассказать об услугах или собрать заказы.",
            "I’m a web designer. I build sites for people who want to showcase their work, explain a service or take orders.",
          )}
        </p>
        <p>
          {t(
            "Мне нравится, когда сайт можно попробовать в деле. В «Фокусе» посетитель собирает макет для печати, а в APEX считает стоимость ремонта.",
            "I love giving people something to try. On Focus, you can lay out a design for print. On APEX, you can price a car repair.",
          )}
        </p>
        <div className="actions">
          <Button asChild>
            <a href={href("projects")}>
              {t("Смотреть работы", "View projects")}
              <I.ArrowUpRight data-icon="inline-end" />
            </a>
          </Button>
          <Button variant="link" asChild>
            <a href={href("services")}>
              {t("Услуги", "Services")}
              <I.ArrowRight data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}

export function Services() {
  const { t, href } = useSite();
  const list = projects(t);
  const services = [
    [
      t("Лендинг", "Landing page"),
      t(
        "Соберу на одной странице предложение, примеры работ и форму заявки. Если цена зависит от выбранных услуг, добавлю калькулятор.",
        "I bring the offer, work samples and enquiry form together on one page. If the price depends on the services selected, I can add an estimator.",
      ),
      0,
    ],
    [
      t("Сайт для бизнеса", "Business website"),
      t(
        "Разделю услуги по категориям, покажу цены и команду. Спроектирую путь от выбора услуги до записи на удобное время.",
        "I organise services by category, introduce the team and show pricing. I design the steps from picking a service to choosing an appointment time.",
      ),
      1,
    ],
    [
      t("Каталог товаров", "Product catalogue"),
      t(
        "Продумаю фильтры, карточки и корзину. Покупатель сможет собрать набор из разных товаров и оформить заявку.",
        "I design the filters, product pages and cart so shoppers can build a custom set and send an order request.",
      ),
      4,
    ],
    [
      t("Портфолио", "Portfolio"),
      t(
        "Подберу формат галереи под твои работы. Добавлю крупный просмотр изображений и навигацию по категориям.",
        "I tailor the gallery to your work, with full-size images and categories that make the collection easy to explore.",
      ),
      3,
    ],
    [
      t("Интерактивный интерфейс", "Interactive tool"),
      t(
        "Спроектирую редактор или конструктор, в котором можно менять параметры и сразу видеть результат.",
        "I design custom editors and configurators that let people change options and instantly preview the result.",
      ),
      2,
    ],
  ];
  return (
    <section className="page services split">
      <div className="intro">
        <h1 className="heading">{t("Услуги", "Services")}</h1>
        <p>
          {t(
            "Для оценки стоимости и сроков расскажи о задаче и покажи пару сайтов, которые тебе нравятся.",
            "For a price and timeline, tell me what you need and share a couple of websites you like.",
          )}
        </p>
        <Button asChild>
          <a href={href("contact")}>
            {t("Обсудить проект", "Discuss a project")}
            <I.ArrowUpRight data-icon="inline-end" />
          </a>
        </Button>
      </div>
      <div className="offers">
        {services.map(([title, text, i], n) => (
          <details key={n} name="services" open={n === 0}>
            <summary>
              {title}
              <I.Plus />
            </summary>
            <div>
              <p>{text}</p>
              <a className="sample" href={href("projects/" + list[i].id)}>
                <img alt="" src={pic(list[i].id)} />
                {list[i].name} <I.ArrowUpRight />
              </a>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Contact() {
  const { t } = useSite();
  const [state, setState] = useState(0);
  const timer = useRef();
  useEffect(() => () => clearTimeout(timer.current), []);
  async function copy() {
    try {
      if (navigator.clipboard)
        await navigator.clipboard.writeText(contact.email);
      else throw new Error();
      setState(1);
    } catch {
      const temp = document.createElement("textarea");
      temp.value = contact.email;
      temp.style.cssText = "position:fixed;opacity:0";
      document.body.append(temp);
      temp.select();
      try {
        setState(document.execCommand("copy") ? 1 : 2);
      } catch {
        setState(2);
      }
      temp.remove();
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setState(0), 2600);
  }
  const links = [
    ["Telegram", "@Klema120", contact.telegram, I.TelegramLogo],
    [
      t("Почта", "Email"),
      contact.email,
      "mailto:" + contact.email,
      I.EnvelopeSimple,
    ],
    ["GitHub", "Klema120", contact.github, I.GithubLogo],
    ["Threads", "@maximklema", contact.threads, I.ThreadsLogo],
  ];
  return (
    <section className="page contact split">
      <div className="intro">
        <h1 className="heading">
          {t("На связи", "Say hello")}
          <span>.</span>
        </h1>
        <p>
          {t(
            "Есть идея для сайта? Пришли короткое описание и ссылки на примеры. Удобнее всего написать в Telegram или на почту.",
            "Have a site in mind? Send a short brief and a few references. Telegram and email are the easiest ways to reach me.",
          )}
        </p>
        <div className="contact-art" aria-hidden="true">
          <Tile id={5} />
          <Tile id={2} />
        </div>
      </div>
      <div className="channels">
        {links.map(([title, label, url, Icon], i) => (
          <div className="channel" key={i}>
            <a href={url} {...(i === 1 ? {} : external)}>
              <Icon />
              <div>
                <strong>{title}</strong>
                <span>{label}</span>
              </div>
              <I.ArrowUpRight />
            </a>
            {i === 1 && (
              <Button
                variant="round"
                size="icon"
                aria-label={t("Скопировать почту", "Copy email")}
                onClick={copy}
                title={t("Скопировать почту", "Copy email")}
              >
                {state === 1 ? <I.Check /> : <I.Copy />}
              </Button>
            )}
          </div>
        ))}
        <p className="feedback" aria-live="polite">
          {state === 1
            ? t("Адрес скопирован", "Email copied")
            : state === 2
              ? t("Скопируй адрес вручную", "Please copy the address manually")
              : ""}
        </p>
      </div>
    </section>
  );
}

function shuffle() {
  const cards = [0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5];
  for (let i = 11; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [cards[i], cards[j]] = [cards[j], cards[i]];
  }
  return cards;
}

export function Game() {
  const { t } = useSite();
  const [deck, setDeck] = useState(shuffle),
    [first, setFirst] = useState(null),
    [second, setSecond] = useState(null);
  const [found, setFound] = useState([]),
    [moves, setMoves] = useState(0);
  const [best, setBest] = useState(() => Number(storage.get("best", 0)));
  const won = found.length === 6;
  const faces = t(
    ["дом", "папка", "смайл", "слои", "геймпад", "самолётик"],
    ["house", "folder", "smile", "layers", "controller", "plane"],
  );
  function restart() {
    setDeck(shuffle());
    setFirst(null);
    setSecond(null);
    setMoves(0);
    setFound([]);
  }
  useEffect(() => {
    if (second === null) return;
    const timer = setTimeout(() => {
      setFirst(null);
      setSecond(null);
    }, 850);
    return () => clearTimeout(timer);
  }, [second]);
  function pick(i) {
    if (found.includes(deck[i]) || first === i || second !== null) return;
    if (first === null) {
      setFirst(i);
      return;
    }
    setMoves(moves + 1);
    if (deck[first] === deck[i]) {
      setFound([...found, deck[i]]);
      setFirst(null);
      if (found.length === 5 && (!best || moves + 1 < best)) {
        storage.set("best", moves + 1);
        setBest(moves + 1);
      }
    } else setSecond(i);
  }
  return (
    <section className="page play split">
      <div className="intro">
        <h1 className="heading">
          {won ? t("Готово!", "You did it!") : t("Найди пару", "Find a pair")}
        </h1>
        <p>
          {won
            ? t("Все шесть пар на месте.", "All six pairs matched.")
            : t(
                "Открывай по две карточки и запоминай, где спрятаны иконки. Собери шесть пар за минимум ходов.",
                "Flip two cards and remember where the icons are. Find all six pairs in as few moves as you can.",
              )}
        </p>
        <div className="score" aria-live="polite">
          <span>
            {t("Ходы", "Moves")} <b>{moves}</b>
          </span>
          <span>
            {t("Пары", "Pairs")} <b>{found.length}/6</b>
          </span>
          {best > 0 && (
            <span>
              {t("Рекорд", "Best")} <b>{best}</b>
            </span>
          )}
        </div>
        <Button onClick={restart}>
          <I.ArrowCounterClockwise data-icon="inline-start" />
          {won ? t("Ещё раз", "Play again") : t("Начать заново", "Restart")}
        </Button>
      </div>
      <div className="deck">
        {deck.map((id, i) => {
          const solved = found.includes(id),
            visible = solved || i === first || i === second;
          return (
            <button
              key={i}
              aria-label={
                t("Карточка ", "Card ") +
                (i + 1) +
                (visible ? ", " + faces[id] : "") +
                (solved ? t(", пара найдена", ", matched") : "")
              }
              aria-pressed={visible}
              aria-disabled={solved}
              onClick={() => pick(i)}
            >
              <span className="flip">
                <span className="back">
                  <I.Asterisk />
                </span>
                <Tile id={id} />
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
