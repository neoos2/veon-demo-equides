// All facts below come from veon/client.json (company.contacts, products_services, socials).
// Descriptive details (golf, FAQ, events) come from the client's own homepage text, as cited in design/concept.md.

export const SALES = {
  label: "Відділ продажів",
  tel: "+380503385858",
  display: "050 338 58 58",
  displayFull: "+38 050 338 58 58",
};

export const TELEGRAM = "https://t.me/Equides_Club";
export const EMAIL = "info@equides.com.ua";
export const ADDRESS = "Новообухівська траса, с. Лісники, вул. Вишнева, 36";
export const ADDRESS_NOTE = "15 км від вул. Хрещатик";
export const HOURS = "9:00–21:00";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("Новообухівська траса, с. Лісники, вул. Вишнева, 36");

/** Department phones (client.json company.contacts.phones with notes). */
export const PHONES = [
  { label: "Готель Chalet Equides (цілодобово)", tel: "+380957585865", display: "+38 095 758 58 65" },
  { label: "Готель Riders", tel: "+380500286810", display: "+38 050 028 68 10" },
  { label: "Ресторан Chalet Equides", tel: "+380995385858", display: "+38 099 538 58 58" },
  { label: "Wellness-центр", tel: "+380950010350", display: "+38 095 001 03 50" },
  { label: "Гольф-центр", tel: "+380950977793", display: "+38 095 097 77 93" },
  { label: "Літній басейн", tel: "+380662103126", display: "+38 066 210 31 26" },
] as const;

export const phone = (label: string) => PHONES.find((p) => p.label.startsWith(label))!;

export const SOCIALS = [
  { name: "Instagram", url: "https://www.instagram.com/equides_club/" },
  { name: "Facebook", url: "https://www.facebook.com/equidesclub/" },
  { name: "YouTube", url: "https://www.youtube.com/channel/UC6Pngcng7t_4xBvpycPCDug" },
  { name: "Telegram", url: "https://t.me/Equides_Club" },
] as const;

export const PRICE_NOTE =
  "Ціни вказано «від» за добу: у готелях діє динамічний тариф, остаточну вартість на ваші дати назве відділ продажів.";
export const SERVICE_NOTE =
  "Ціни вказано «від»; остаточну вартість і вільний час підтверджує відділ продажів.";

export type Rate = { name: string; weekday: string; weekend?: string; extra?: string };

export const STAY = [
  {
    id: "chalet",
    tab: "Chalet Equides 5*",
    title: "Готель Chalet Equides 5*",
    lead: "Головний готель комплексу з рестораном Chalet Equides і цілодобовою рецепцією.",
    img: "room-chalet",
    imgAlt: "Номер Classic у готелі Chalet Equides: двоспальне ліжко, світла стіна з каменю",
    rates: [
      { name: "Classic з мансардним вікном", weekday: "3 570", weekend: "4 550" },
      { name: "Президентський люкс", weekday: "31 400", weekend: "34 300" },
    ] as Rate[],
  },
  {
    id: "riders",
    tab: "Riders 3*",
    title: "Готель Riders 3*",
    lead: "Тризірковий готель на території клубу — найдоступніший спосіб залишитися на ніч.",
    img: null,
    imgAlt: "",
    rates: [
      { name: "Номер «Стандарт»", weekday: "2 490", weekend: "2 890" },
      { name: "Номер «Люкс»", weekday: "3 100", weekend: "3 550" },
    ] as Rate[],
  },
  {
    id: "lake",
    tab: "Біля озера",
    title: "Будинки на березі озера",
    lead: "Бунгало, барнхаус і котедж «Руна» стоять біля джерельного озера, окремо від готелів.",
    img: "bungalow",
    imgAlt: "Бунгало з каміном: спальня з виходом на терасу і видом на озеро",
    rates: [
      { name: "Котедж «Руна»", weekday: "8 750", weekend: "9 750" },
      { name: "Бунгало з каміном / Бунгало Люкс", weekday: "9 890", weekend: "10 880" },
      { name: "Барнхаус", weekday: "10 740", weekend: "12 240" },
      { name: "Бунгало сімейне", weekday: "11 890", weekend: "12 880" },
    ] as Rate[],
  },
];

export const FAQ = [
  {
    q: "Чи є укриття?",
    a: "На території є обладнане підземне укриття з двома входами та виходами — для гостей і персоналу під час повітряної тривоги.",
  },
  {
    q: "Що буде, якщо зникне світло або вода?",
    a: "Роботу основних систем забезпечують резервні генератори, водопостачання — безперебійне.",
  },
  {
    q: "Де залишити авто?",
    a: "Комплекс має простору парковку для гостей.",
  },
  {
    q: "Чи можна з собакою чи кішкою?",
    a: "Так, Equides Club працює у форматі pet friendly. Попередьте менеджера заздалегідь, щоб вам підготували номер.",
  },
  {
    q: "Чи є зарядка для електромобіля?",
    a: "Так, на території є зарядна станція. Де саме — підкажуть адміністратори комплексу.",
  },
  {
    q: "О котрій заїзд і виїзд?",
    a: "Заїзд у готель о 14:00, виїзд до 12:00. Рецепція готелю Chalet Equides працює цілодобово, графік комплексу — 9:00–21:00.",
  },
];
