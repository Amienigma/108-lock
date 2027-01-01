import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import appCss from "../styles.css?url";
import { Analytics } from "@vercel/analytics/react";

const APP_NAME = "108 LOCK™";

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "108 Night is teal weather with a magenta pulse, analog grain, and one true object from the day — nothing added to win the picture.",
      },
      { name: "theme-color", content: "#07090a" },
    ],
    links: [
      { rel: "icon", href: "/favicon.ico?v=dallas-20261228", sizes: "16x16 32x32 48x48" },
      { rel: "icon", type: "image/png", sizes: "16x16", href: "/brand/icon-16.png" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/brand/icon-32.png" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/brand/icon-48.png" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=dallas-20261228" },
      { rel: "stylesheet", href: appCss },
      { rel: "manifest", href: "/__grok/manifest.webmanifest" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/__grok/icon-180.png?v=dallas-20261228" },
    ],
  }),
  component: () => (
    <html lang="en" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
        </AuthProvider>
        <Scripts />
        <Analytics />
      </body>
    </html>
  ),
});
