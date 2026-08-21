import type { Locale } from "@/i18n/config";

export type BookingRequestDictionary = {
  title: string;
  subtitle: string;
  steps: [string, string];
  guestSection: string;
  arrivalSection: string;
  staySection: string;
  additionalSection: string;
  summarySection: string;
  fullName: string;
  phone: string;
  email: string;
  arrivalFrom: string;
  arrivalFromPlaceholder: string;
  expectedArrivalTime: string;
  preferredContact: string;
  selectedRoom: string;
  checkIn: string;
  checkOut: string;
  nights: string;
  guests: string;
  pricePerNight: string;
  estimatedTotal: string;
  transferNeeded: string;
  transferNotice: string;
  yes: string;
  no: string;
  additionalInformation: string;
  additionalInformationPlaceholder: string;
  breakfastIncluded: string;
  otherMeals: string;
  tripleTitle: string;
  tripleText: string;
  tripleRate: string;
  consent: string;
  continue: string;
  back: string;
  send: string;
  sending: string;
  close: string;
  requiredError: string;
  phoneError: string;
  emailError: string;
  dateError: string;
  capacityError: string;
  consentError: string;
  submitError: string;
  configurationError: string;
  successTitle: string;
  successText: string;
  optional: string;
  selectDates: string;
};

const en: BookingRequestDictionary = {
  title: "Booking request",
  subtitle: "Share the essential details for your stay. This is an availability request, not a confirmed reservation.",
  steps: ["Guest & Arrival", "Stay & Requests"],
  guestSection: "Guest Information", arrivalSection: "Arrival Information", staySection: "Stay Details", additionalSection: "Additional Requests", summarySection: "Booking Summary",
  fullName: "Full Name", phone: "Phone Number", email: "Email",
  arrivalFrom: "Where are you arriving from? (country / city)", arrivalFromPlaceholder: "Turkey / Istanbul",
  expectedArrivalTime: "Expected arrival time", preferredContact: "Preferred contact method", selectedRoom: "Selected room", checkIn: "Check-in", checkOut: "Check-out",
  nights: "Nights", guests: "Guests", pricePerNight: "Price / night", estimatedTotal: "Total",
  transferNeeded: "Airport transfer needed?", transferNotice: "This is a request only and will be confirmed separately by the hotel.", yes: "Yes", no: "No",
  additionalInformation: "Additional information or requests",
  additionalInformationPlaceholder: "For example: flight number, airport transfer, late arrival, extra bed, children, special requests or any other information...",
  breakfastIncluded: "Breakfast included in room rate.", otherMeals: "Lunch and dinner are available separately at the hotel restaurant.",
  tripleTitle: "Triple occupancy is available on request.", tripleText: "The hotel will prepare a suitable larger double room with an additional bed.", tripleRate: "Rate: 1,250,000 UZS / night",
  consent: "I agree to the use of the information provided to process my booking request and contact me.",
  continue: "Continue", back: "Back", send: "Send booking request", sending: "Sending...", close: "Close booking request",
  requiredError: "Please complete all required fields.", phoneError: "Enter a valid international phone number.", emailError: "Enter a valid email address.",
  dateError: "Check-out must be after check-in, and the arrival and check-in dates cannot be in the past.", capacityError: "Please adjust the number of guests for the selected accommodation.", consentError: "Please provide consent before sending your request.",
  submitError: "The request could not be sent. Please try again or contact the hotel directly.", configurationError: "Message delivery is not configured yet. Please contact the hotel directly.",
  successTitle: "Your request has been sent", successText: "The hotel administrator will check availability and contact you.", optional: "Optional", selectDates: "Select your stay dates",
};

const ru: BookingRequestDictionary = {
  title: "Запрос на бронирование",
  subtitle: "Укажите основные детали проживания. Это запрос наличия, а не подтверждённое бронирование.",
  steps: ["Гость и прибытие", "Проживание и пожелания"],
  guestSection: "Данные гостя", arrivalSection: "Информация о прибытии", staySection: "Детали проживания", additionalSection: "Дополнительные пожелания", summarySection: "Краткая информация",
  fullName: "Полное имя", phone: "Номер телефона", email: "Email",
  arrivalFrom: "Откуда вы приезжаете? (страна / город)", arrivalFromPlaceholder: "Турция / Стамбул",
  expectedArrivalTime: "Ожидаемое время прибытия", preferredContact: "Предпочтительный способ связи", selectedRoom: "Выбранный номер", checkIn: "Заезд", checkOut: "Выезд",
  nights: "Ночи", guests: "Гости", pricePerNight: "Цена / ночь", estimatedTotal: "Итого",
  transferNeeded: "Нужен трансфер?", transferNotice: "Это только запрос; отель подтвердит его отдельно.", yes: "Да", no: "Нет",
  additionalInformation: "Дополнительная информация или пожелания",
  additionalInformationPlaceholder: "Например: номер рейса, нужен ли трансфер, поздний заезд, дополнительная кровать, дети, особые пожелания и другая информация...",
  breakfastIncluded: "Завтрак включён в стоимость номера.", otherMeals: "Обед и ужин доступны отдельно в ресторане отеля.",
  tripleTitle: "Трёхместное размещение доступно по запросу.", tripleText: "Отель подготовит подходящий просторный двухместный номер с дополнительной кроватью.", tripleRate: "Стоимость: 1 250 000 UZS / ночь",
  consent: "Я согласен на использование предоставленных данных для обработки запроса на бронирование и связи со мной.",
  continue: "Продолжить", back: "Назад", send: "Отправить запрос", sending: "Отправка...", close: "Закрыть форму",
  requiredError: "Заполните все обязательные поля.", phoneError: "Введите корректный международный номер телефона.", emailError: "Введите корректный адрес электронной почты.",
  dateError: "Дата выезда должна быть позже заезда, а даты прибытия и заезда не могут быть в прошлом.", capacityError: "Измените количество гостей для выбранного размещения.", consentError: "Необходимо дать согласие перед отправкой.",
  submitError: "Не удалось отправить запрос. Повторите попытку или свяжитесь с отелем.", configurationError: "Отправка сообщений ещё не настроена. Свяжитесь с отелем напрямую.",
  successTitle: "Ваш запрос отправлен", successText: "Администратор отеля проверит наличие и свяжется с вами.", optional: "Необязательно", selectDates: "Выберите даты проживания",
};

const uz: BookingRequestDictionary = {
  title: "Bron so‘rovi",
  subtitle: "Tashrifingiz uchun asosiy ma’lumotlarni kiriting. Bu mavjudlik so‘rovi, tasdiqlangan bron emas.",
  steps: ["Mehmon va kelish", "Tashrif va istaklar"],
  guestSection: "Mehmon ma’lumotlari", arrivalSection: "Kelish ma’lumotlari", staySection: "Tashrif tafsilotlari", additionalSection: "Qo‘shimcha istaklar", summarySection: "Bron ma’lumotlari",
  fullName: "To‘liq ism", phone: "Telefon raqami", email: "Elektron pochta",
  arrivalFrom: "Qayerdan kelasiz? (davlat / shahar)", arrivalFromPlaceholder: "Turkiya / Istanbul",
  expectedArrivalTime: "Kutilayotgan kelish vaqti", preferredContact: "Afzal aloqa usuli", selectedRoom: "Tanlangan xona", checkIn: "Kelish", checkOut: "Ketish",
  nights: "Kechalar", guests: "Mehmonlar", pricePerNight: "Bir kecha narxi", estimatedTotal: "Jami",
  transferNeeded: "Transfer kerakmi?", transferNotice: "Bu faqat so‘rov; mehmonxona uni alohida tasdiqlaydi.", yes: "Ha", no: "Yo‘q",
  additionalInformation: "Qo‘shimcha ma’lumot yoki istaklaringiz",
  additionalInformationPlaceholder: "Masalan: reys raqami, transfer kerakmi, kech kelish, qo‘shimcha yotoq, bolalar, maxsus istaklar va boshqa ma’lumotlar...",
  breakfastIncluded: "Nonushta xona narxiga kiritilgan.", otherMeals: "Tushlik va kechki ovqat mehmonxona restoranida alohida mavjud.",
  tripleTitle: "Uch kishilik joylashuv so‘rov asosida mavjud.", tripleText: "Mehmonxona mos kattaroq ikki kishilik xonaga qo‘shimcha yotoq tayyorlaydi.", tripleRate: "Narxi: 1 250 000 UZS / kecha",
  consent: "Bron so‘rovini ko‘rib chiqish va men bilan bog‘lanish uchun kiritilgan ma’lumotlardan foydalanishga roziman.",
  continue: "Davom etish", back: "Orqaga", send: "Bron so‘rovini yuborish", sending: "Yuborilmoqda...", close: "Bron shaklini yopish",
  requiredError: "Barcha majburiy maydonlarni to‘ldiring.", phoneError: "To‘g‘ri xalqaro telefon raqamini kiriting.", emailError: "To‘g‘ri elektron pochta manzilini kiriting.",
  dateError: "Ketish sanasi kelish sanasidan keyin, kelish va check-in sanalari esa bugundan oldin bo‘lmasligi kerak.", capacityError: "Tanlangan joylashuv uchun mehmonlar sonini o‘zgartiring.", consentError: "Yuborishdan oldin rozilikni tasdiqlang.",
  submitError: "So‘rov yuborilmadi. Qayta urinib ko‘ring yoki mehmonxona bilan bog‘laning.", configurationError: "Xabar yuborish hali sozlanmagan. Mehmonxona bilan bevosita bog‘laning.",
  successTitle: "So‘rovingiz yuborildi", successText: "Mehmonxona administratori mavjudlikni tekshirib, siz bilan bog‘lanadi.", optional: "Ixtiyoriy", selectDates: "Tashrif sanalarini tanlang",
};

export const bookingRequestDictionaries: Record<Locale, BookingRequestDictionary> = { uz, ru, en };
