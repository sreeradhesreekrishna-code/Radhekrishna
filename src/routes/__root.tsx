import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { SEOStructuredData } from "../components/SEOStructuredData";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1, maximum-scale=5" },
      { title: "Radhe Krishna Tapovan | Cultural Store (Wholesale & Retail) & Temple Cafe, Thrissur" },
      {
        name: "description",
        content:
          "Explore Radhe Krishna Tapovan in Thrissur, Kerala — featuring our Cultural Store (Wholesale & Retail Pure Leather Bags, Healing Crystals, Rudraksha, Karingali Mala, Mural Paintings, Clay Art, Candles & Traditional Foods) and Temple Cafe.",
      },
      {
        name: "keywords",
        content:
          "Radhe Krishna Tapovan, Cultural Store Thrissur, Temple Cafe Thrissur, Pure Leather Shop Thrissur, Wholesale and Retail Crystals Kerala, Healing Crystals Thrissur, Rudraksha Karingali Mala, Customised Clay Art, Mural Paintings Kerala, Perfumed Natural Candles",
      },
      { name: "author", content: "Radhe Krishna Tapovan & Sri Krishna Abhirra" },
      { name: "robots", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "googlebot", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { name: "bingbot", content: "index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" },
      { property: "og:site_name", content: "Radhe Krishna Tapovan" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://radhekrishnatapovan.com/" },
      { property: "og:title", content: "Radhe Krishna Tapovan | Cultural Store (Wholesale & Retail) & Temple Cafe, Thrissur" },
      {
        property: "og:description",
        content:
          "Explore Radhe Krishna Tapovan in Thrissur, Kerala — featuring our Cultural Store (Wholesale & Retail Pure Leather Bags, Healing Crystals, Rudraksha, Karingali Mala, Mural Paintings, Clay Art, Candles & Traditional Foods) and Temple Cafe.",
      },
      { property: "og:image", content: "https://radhekrishnatapovan.com/cultural-store-og.jpg" },
      { property: "og:image:secure_url", content: "https://radhekrishnatapovan.com/cultural-store-og.jpg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1408" },
      { property: "og:image:height", content: "768" },
      { property: "og:image:alt", content: "Radhe Krishna Tapovan Cultural Store (Wholesale & Retail) & Temple Cafe in Thrissur" },
      { property: "og:locale", content: "en_US" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@radhekrishnatapovan" },
      { name: "twitter:creator", content: "@radhekrishnatapovan" },
      { name: "twitter:url", content: "https://radhekrishnatapovan.com/" },
      { name: "twitter:title", content: "Radhe Krishna Tapovan | Cultural Store (Wholesale & Retail) & Temple Cafe, Thrissur" },
      {
        name: "twitter:description",
        content:
          "Explore Radhe Krishna Tapovan in Thrissur, Kerala — featuring our Cultural Store (Wholesale & Retail Pure Leather Bags, Healing Crystals, Rudraksha, Karingali Mala, Mural Paintings, Clay Art, Candles & Traditional Foods) and Temple Cafe.",
      },
      { name: "twitter:image", content: "https://radhekrishnatapovan.com/cultural-store-og.jpg" },
      { name: "twitter:image:alt", content: "Radhe Krishna Tapovan Cultural Store & Temple Cafe, Thrissur" },
      { name: "theme-color", content: "#7A1717" },
      { name: "msapplication-TileColor", content: "#7A1717" },
      { name: "application-name", content: "Radhe Krishna Tapovan" },
      { name: "apple-mobile-web-app-title", content: "Radhe Krishna Tapovan" },
      { name: "format-detection", content: "telephone=yes" },
      { name: "geo.region", content: "IN-KL" },
      { name: "geo.placename", content: "Eastfort, Chembukkavu, Thrissur, Kerala, India 680001" },
      { name: "geo.position", content: "10.515718;76.226140" },
      { name: "ICBM", content: "10.515718, 76.226140" },
    ],
    links: [
      { rel: "canonical", href: "https://radhekrishnatapovan.com/" },
      { rel: "alternate", hrefLang: "x-default", href: "https://radhekrishnatapovan.com/" },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/Logo.jpeg", type: "image/jpeg" },
      { rel: "shortcut icon", href: "/Logo.jpeg", type: "image/jpeg" },
      { rel: "apple-touch-icon", href: "/Logo.jpeg" },
      { rel: "manifest", href: "/site.webmanifest" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Marcellus&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
        <SEOStructuredData />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
