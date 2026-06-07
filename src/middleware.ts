import { defineMiddleware } from "astro:middleware";
import { getLocaleFromPath } from "./i18n/utils";

export const onRequest = defineMiddleware((context, next) => {
  context.locals.locale = getLocaleFromPath(context.url.pathname);
  return next();
});
