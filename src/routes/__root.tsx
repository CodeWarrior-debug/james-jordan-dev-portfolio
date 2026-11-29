import { HeadContent, Outlet, Scripts, createRootRoute } from "@tanstack/react-router";
import "../index.css";
import "../App.css";

const base = import.meta.env.BASE_URL;
const version = "?v8=qAJ44G5Bm7";
const analyticsId = "UA-135618960-2";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "msapplication-TileColor", content: "#603cba" },
      { name: "theme-color", content: "#6c63ff" },
      { property: "og:title", content: "James Jordan Portfolio" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://developerfolio.js.org/" },
      {
        property: "og:image",
        content: "https://developerfolio.js.org/static/media/developerActivity.59389695.svg",
      },
    ],
    links: [
      { rel: "icon", type: "image/png", sizes: "32x32", href: `${base}favicon-32x32.png${version}` },
      { rel: "icon", type: "image/png", sizes: "16x16", href: `${base}bitmoji-16x16.png${version}` },
      { rel: "mask-icon", href: `${base}safari-pinned-tab.svg${version}`, color: "#885bd5" },
      { rel: "shortcut icon", href: `${base}favicon.ico${version}` },
      { rel: "apple-touch-icon", sizes: "180x180", href: `${base}apple-touch-icon.png${version}` },
      { rel: "manifest", href: `${base}manifest.json` },
      { rel: "stylesheet", href: "https://cdn.jsdelivr.net/gh/FortAwesome/Font-Awesome@5.13.0/css/all.min.css" },
    ],
    scripts: [
      { src: `https://www.googletagmanager.com/gtag/js?id=${analyticsId}`, async: true },
      {
        children: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag("js",new Date());gtag("config","${analyticsId}");`,
      },
    ],
  }),
  component: RootDocument,
});

function RootDocument() {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        {/* Sections start hidden for their entrance animation. Without JavaScript, show them. */}
        <noscript>
          <style>{".reveal{opacity:1!important}"}</style>
        </noscript>
      </head>
      <body>
        <Outlet />
        <Scripts />
      </body>
    </html>
  );
}
