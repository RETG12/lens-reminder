import "i18next";
import type { LocaleSchema } from "./src/shared/locales/locale-schema";

declare module "i18next" {
  interface CustomTypeOptions {
    resources: LocaleSchema;
  }
}