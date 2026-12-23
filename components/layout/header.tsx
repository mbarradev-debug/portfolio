import { AppLink } from "@/components/app-link";
import { LanguageSwitcher } from "@/components/layout/language-switcher";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { getContent } from "@/content";

export async function Header() {
  const { site, home } = await getContent();
  const { nav, themeToLight, themeToDark } = home.header;
  return (
    <header className="header wide">
      <nav aria-label={site.mainNavLabel}>
        {nav.map((item) => (
          <AppLink key={item.href} href={item.href}>
            {item.label}
          </AppLink>
        ))}
      </nav>
      <LanguageSwitcher current={site.lang} label={site.languageSwitcher.label} />
      <ThemeToggle toLight={themeToLight} toDark={themeToDark} />
    </header>
  );
}
