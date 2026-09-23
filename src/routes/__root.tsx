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
import { reportLovableError } from "../lib/lovable-error-reporting";

const SITE = "https://deekshak.site";
/** Cache-bust when OG art changes (WhatsApp/LinkedIn cache aggressively). */
/** Cache-bust when OG art changes (WhatsApp/LinkedIn cache aggressively). */
const OG_IMAGE = `${SITE}/og-image.png?v=20260720`;

const TITLE =
  "Deekshak SS | AI Implementation Engineer | Remote Hire Portfolio";
const DESCRIPTION =
  "Remote AI implementation engineer. Multi-agent systems, RAG, voice agents, and production automation. Business OS is live. HVAC voice-agent films show the missed-call math and the live call. Open to remote AI implementation and automation roles.";

/** JSON-LD for hiring managers / Google (Person + WebSite). */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE}/#person`,
      name: "Deekshak SS",
      url: SITE,
      image: `${SITE}/deekshak.jpg`,
      jobTitle: "AI Implementation Engineer",
      description: DESCRIPTION,
      email: "mailto:deekshakdk11@gmail.com",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressCountry: "IN",
      },
      sameAs: [
        "https://github.com/Deekshak11",
        "https://www.linkedin.com/in/deekshak-dk/",
        "https://app.deekshak.site",
      ],
      knowsAbout: [
        "AI implementation",
        "Multi-agent systems",
        "RAG",
        "Production automation",
        "n8n",
        "Human-in-the-loop agents",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Deekshak SS Portfolio",
      description: DESCRIPTION,
      publisher: { "@id": `${SITE}/#person` },
      inLanguage: "en",
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE}/#profile`,
      url: SITE,
      name: TITLE,
      description: DESCRIPTION,
      mainEntity: { "@id": `${SITE}/#person` },
      about: { "@id": `${SITE}/#person` },
    },
  ],
};

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          404 - not found
        </p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-foreground">
          This page doesn't exist.
        </h1>
        <div className="mt-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-border-strong bg-surface px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-surface-2"
          >
            Return home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted-foreground">
          Something broke
        </p>
        <h1 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
          This page didn't load.
        </h1>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition hover:opacity-90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-border-strong px-5 py-2.5 text-sm font-medium text-foreground transition hover:bg-surface"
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
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0a0f1c" },
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "author", content: "Deekshak SS" },
      {
        name: "robots",
        content:
          "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      {
        name: "googlebot",
        content: "index, follow, max-image-preview:large",
      },
      // Hire intent keywords (not builder/competitor bait)
      {
        name: "keywords",
        content:
          "AI implementation engineer, remote AI engineer hire, multi-agent systems portfolio, production automation engineer, RAG engineer, AI automation hiring, Deekshak SS, Bengaluru remote AI",
      },
      { name: "application-name", content: "Deekshak SS Portfolio" },
      // Open Graph (WhatsApp / LinkedIn / iMessage)
      { property: "og:site_name", content: "Deekshak SS" },
      { property: "og:locale", content: "en_US" },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: `${SITE}/` },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:secure_url", content: OG_IMAGE },
      { property: "og:image:type", content: "image/png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content:
          "Deekshak SS — AI Implementation Engineer. Live multi-agent product and remote hire portfolio.",
      },
      { property: "profile:first_name", content: "Deekshak" },
      { property: "profile:last_name", content: "SS" },
      { property: "profile:username", content: "deekshak" },
      // Twitter / X
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      {
        name: "twitter:image:alt",
        content:
          "Deekshak SS — AI Implementation Engineer portfolio with live demos",
      },
    ],
    links: [
      { rel: "canonical", href: `${SITE}/` },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.svg", type: "image/svg+xml" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon", sizes: "any" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "image_src", href: OG_IMAGE },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Instrument+Serif:ital@0;1&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      {
        rel: "preload",
        href: "/deekshak.jpg",
        as: "image",
      },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(jsonLd),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head>
        <HeadContent />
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
      <Outlet />
    </QueryClientProvider>
  );
}
