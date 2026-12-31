import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from "react-router";
import { detectLocale, htmlStrings } from "$functions/i18n.ts";
import "./index.scss";

export function Layout({ children }: { children: React.ReactNode }) {
  const locale = detectLocale(useLocation().pathname);
  const { lang, title, description } = htmlStrings[locale];

  return (
    <html lang={lang}>
      <head>
        <meta charSet="UTF-8"></meta>
        <link rel="manifest" href="manifest.json" />
        <link rel="preconnect" href="https://fonts.gstatic.com" />
        <link rel="stylesheet" href="https://use.typekit.net/bby6uhw.css" />
        <meta
          name="viewport"
          content="width=device-width, initial-scale=1.0"
        ></meta>
        <title>{title}</title>
        <meta name="description" content={description}></meta>
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function Root() {
  return <Outlet />;
}
