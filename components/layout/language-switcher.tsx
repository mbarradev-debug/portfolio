"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, LOCALE_COOKIE_MAX_AGE, locales, switchLocale, type Locale } from "@/lib/i18n";

/** Remembers the choice; proxy.ts prefers this cookie over Accept-Language. */
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
}

/**
 * Links to the same page in the other language. Plain <a> on purpose: the
 * document reloads, so <html lang> and the metadata come from the server.
 */
export function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const pathname = usePathname();
  return (
    <div className="languages" role="group" aria-label={label}>
      {locales.map((locale) => (
        <a
          key={locale}
          href={switchLocale(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "true" : undefined}
          onClick={() => rememberLocale(locale)}
        >
          {locale.toUpperCase()}
        </a>
      ))}
    </div>
  );
}
