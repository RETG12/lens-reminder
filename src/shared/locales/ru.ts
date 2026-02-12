const ru = {
  routes: {
    main: 'Главная',
    history: 'История',
    lenses: 'Линзы',
    settings: 'Настройки',
    startUseLenses: 'Носить линзы',
    addLenses: 'Добавление линз',
  },
  entities: {
    error: 'Ошибка при удалении:',
    ok: 'Ок',
  },
  settingsPage: {
    notifications: 'Уведомления',
    notificationsParams: 'Здесь вы можете настроить параметры уведомлений.',
    deletingData: 'Удаление данных',
    deletingDataParams:
      'Вы можете удалить все данные приложения. Это действие необратимо.',
    deleteAllData: 'Удалить все данные',
    developer: 'По вопросам и предложениям:',
    donation: 'Поддержать разработчика:',
    handleDelete: 'Удалить все данные?',
    confirm: 'Подтвердить',
    cancel: 'Отмена',
  },
  periodsItem: {
    deleteRecord: 'Удалить запись?',
    confirm: 'Подтвердить',
    cancel: 'Отмена',
    noPeriods: 'У вас еще нет истории использования линз',
    day: '{{count}} день',
    day_one: '{{count}} день',
    day_few: '{{count}} дня',
    day_many: '{{count}} дней',
  },
  lensesItem: {
    deleteRecord: 'Удалить запись?',
    confirm: 'Подтвердить',
    cancel: 'Отмена',
    dayWearing: 'Дней ношения:',
  },
  addLensesPage: {
    title: 'Добавить линзы',
    subtitle:
      'Заполните данные о линзах для отслеживания срока их использования',
    labelName: 'Название линз',
    requiredName: 'Это поле обязательно',
    maxLengthName: 'Максимум 50 символов',
    minLengthName: 'Название должно содержать минимум 2 символа',
    placeholderName: 'Название линз',
    labelDays: 'Количество дней ношения',
    requiredDays: 'Это поле обязательно',
    patternDays: 'Поле должно содержать только цифры',
    maxLengthDays: 'Максимум 2 символа',
    placeholderDays: 'Дни',
    saveButton: 'Сохранить',
  },
  mainPage: {
    finishButton: 'Закончить период',
  },
  startUseLensesPage: {
    title: 'Начало использования линз',
    subtitle:
      'Выберите дату и линзы, чтобы начать отслеживание срока их использования',
    label: 'Дата начала',
    confirmText: 'Выбрать',
    cancelText: 'Отмена',
    titlePicker: 'Выберите дату',
    placeholder: 'Выберите линзы',
    startButton: 'Носить',
  },
  lensesWearingPanel: {
    daysPassed: 'дней ношения',
    remainingDays: 'осталось',
  },
  noPeriodsPanel: {
    title: 'Линзы не используются',
    subtitle:
      'Добавьте новые линзы, чтобы начать отслеживание срока их использования',
    startButton: 'Начать',
  },
  errorPage: {
    text: 'Произошла ошибка:',
    refreshButton: 'Обновить',
  },
  noLenses: {
    title: 'Линзы не добавлены',
    subtitle:
      'Добавьте новые линзы, чтобы начать отслеживание срока их использования',
    addButton: 'Добавить линзы',
  },
};

export default ru;
