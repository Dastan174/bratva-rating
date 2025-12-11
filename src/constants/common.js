export const actions = {
  // --- Атака ---
  goal: 1.0, // Гол
  assist: 0.7, // Ассист
  shotOn: 0.2, // Удар в створ
  shotOff: -0.1, // Удар мимо
  bigChanceMiss: -0.5, // Нереализованный 100% момент
  keyPass: 0.3, // Ключевой пас

  // --- Контроль мяча ---
  successfulDribble: 0.3, // Успешный дриблинг
  failedDribble: -0.2, // Проваленный дриблинг
  lostBall: -0.3, // Потеря мяча

  // --- Пасы ---
  accuratePass: 0.02, // Точный пас
  inaccuratePass: -0.02, // Неточный пас

  // --- Оборона ---
  tackleWon: 0.3, // Успешный отбор
  interception: 0.2, // Перехват
  blockShot: 0.2, // Блокировка удара
  errorLeadShot: -0.7, // Ошибка → удар соперника
  errorLeadGoal: -1.5, // Ошибка → гол

  // --- Прочее ---
  duelWon: 0.1, // Выигранная борьба
  duelLost: -0.1, // Проигранная борьба
};
