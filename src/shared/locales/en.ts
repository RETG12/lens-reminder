import { LocaleSchema } from './locale-schema';

const en: LocaleSchema = {
  routes: {
    main: 'Main',
    history: 'History',
    lenses: 'Lenses',
    settings: 'Settings',
    startUseLenses: 'Wear lenses',
    addLenses: 'Add lenses',
  },
  entities: {
    error: 'Error deleting:',
    ok: 'Ok',
  },
  settingsPage: {
    notifications: 'Notifications',
    notificationsParams: 'Here you can configure notification settings.',
    deletingData: 'Data deletion',
    deletingDataParams:
      'You can delete all app data. This action is irreversible.',
    deleteAllData: 'Delete all data',
    developer: 'For questions and suggestions:',
    donation: 'Support the developer:',
    handleDelete: 'Delete all data?',
    confirm: 'Confirm',
    cancel: 'Cancel',
  },
  periodsItem: {
    deleteRecord: 'Delete record?',
    confirm: 'Confirm',
    cancel: 'Cancel',
    noPeriods: 'You have no lens usage history yet',
    day: '{{count}} day',
    day_other: '{{count}} days',
  },
  lensesItem: {
    deleteRecord: 'Delete record?',
    confirm: 'Confirm',
    cancel: 'Cancel',
    dayWearing: 'Days of wearing:',
  },
  addLensesPage: {
    title: 'Add lenses',
    subtitle: 'Fill in the lens data to track their usage period',
    labelName: 'Lens name',
    requiredName: 'This field is required',
    maxLengthName: 'Maximum 50 characters',
    minLengthName: 'The name must contain at least 2 characters',
    placeholderName: 'Lens name',
    labelDays: 'Number of wearing days',
    requiredDays: 'This field is required',
    patternDays: 'The field must contain only numbers',
    maxLengthDays: 'Maximum 2 characters',
    placeholderDays: 'Days',
    saveButton: 'Save',
  },
  mainPage: {
    finishButton: 'End period',
  },
  startUseLensesPage: {
    title: 'Start wearing lenses',
    subtitle: 'Select the date and lenses to start tracking their usage period',
    label: 'Start date',
    confirmText: 'Select',
    cancelText: 'Cancel',
    titlePicker: 'Select date',
    placeholder: 'Select lenses',
    startButton: 'Wear',
  },
  lensesWearingPanel: {
    daysPassed: 'days of wearing',
    remainingDays: 'remaining',
  },
  noPeriodsPanel: {
    title: 'Lenses are not in use',
    subtitle: 'Add new lenses to start tracking their usage period',
    startButton: 'Start',
  },
  noLenses: {
    title: 'No lenses yet',
    subtitle: 'Add new lenses to start tracking their usage period',
    addButton: 'Add lenses',
  },
  errorPage: {
    text: 'An error occurred:',
    refreshButton: 'Refresh',
  },
};

export default en;
