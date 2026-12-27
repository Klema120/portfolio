export function projects(t) {
  return [
    {
      id: "apex",
      name: "APEX Garage",
      repo: "apex-garage",
      type: t("Сайт автосервиса", "Auto repair shop"),
      description: t(
        "На первом экране сразу видно, с какими машинами работает сервис. В калькуляторе можно выбрать класс автомобиля и работы, посмотреть смету и перейти к записи.",
        "A full-width car portrait sets the tone. Drivers can choose their vehicle class, pick the services they need and review an estimate before booking.",
      ),
      views: [
        t("Калькулятор ТО", "Service estimate"),
        t("Примеры ремонта", "Repair stories"),
      ],
    },
    {
      id: "flore",
      name: "Floré",
      repo: "flore-salon",
      type: t("Салон красоты", "Beauty salon"),
      description: t(
        "Собрал услуги, цены и портфолио мастеров в одном месте. В каталоге можно сравнить процедуры по времени и стоимости, затем выбрать мастера и время визита.",
        "Treatment prices, duration and stylist portfolios in one place. Visitors can compare options in the catalogue and pick a specialist and time for their visit.",
      ),
      views: [
        t("Услуги и цены", "Services and pricing"),
        t("Мастера", "Stylists"),
      ],
    },
    {
      id: "focus",
      name: t("Фокус", "Focus"),
      repo: "focus-alatyr",
      type: t("Фотосалон и конструктор", "Print studio and design editor"),
      description: t(
        "Для фотосалона в Алатыре сделал каталог с поиском и редактор макетов. В нём можно добавить снимок и текст, а затем примерить дизайн на кружку.",
        "A searchable print catalogue and a design editor for a photo studio in Alatyr. Add a photo and type, then preview how the design will look on a mug.",
      ),
      views: [
        t("Каталог", "Catalogue"),
        t("Редактор макетов", "Design editor"),
      ],
    },
    {
      id: "info",
      name: "Nika",
      repo: "infographic-portfolio-demo",
      type: t("Портфолио дизайнера инфографики", "Infographic portfolio"),
      description: t(
        "Здесь главное место занимают карточки товаров для WB и Ozon. Работы можно отфильтровать по категории, найти по названию и открыть на весь экран.",
        "Product images for WB and Ozon take centre stage. Browse by category, find a product by name and open the artwork at full size.",
      ),
      views: [t("Галерея заказов", "Work gallery"), t("Контакты", "Contact")],
    },
    {
      id: "sweet",
      name: t("Сладкое чудо", "Sweet Miracle"),
      repo: "sweet-miracle-christmas",
      type: t("Новогодняя витрина", "Holiday gift shop"),
      description: t(
        "Витрина кондитерской начинается с подарочной коробки. Её можно открыть, собрать набор сладостей, выбрать упаковку и добавить личное поздравление.",
        "The confectionery shop opens with a gift box. Unwrap it, put together a selection of sweets, choose the packaging and add a personal greeting.",
      ),
      views: [
        t("Каталог сладостей", "Sweet selection"),
        t("Подарочный сертификат", "Gift certificate"),
      ],
    },
  ].map((p) => ({
    ...p,
    views: [
      t("Главная", "Home page"),
      ...p.views,
      t("Мобильная версия", "Mobile view"),
    ],
  }));
}
export const contact = {
  telegram: "https://t.me/Klema120",
  email: "maximklema@yandex.com",
  github: "https://github.com/Klema120",
  threads: "https://www.threads.com/@maximklema",
};
