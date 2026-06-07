/// <reference path="../.astro/types.d.ts" />

type Locale = "en" | "es";

declare namespace App {
  interface Locals {
    locale: Locale;
  }
}
