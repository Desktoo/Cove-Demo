import type { Metadata, Viewport } from "next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { ThemeProvider } from "@/components/providers/ThemeProvider";
import { OrderTrayProvider } from "@/components/providers/OrderTrayProvider";
import { EventsProvider } from "@/components/providers/EventsProvider";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { UpcomingEventTrigger } from "@/components/events/UpcomingEventTrigger";
import { EventOverlayModal } from "@/components/events/EventOverlayModal";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: {
    default: "the cove. — Cafe & Work-Friendly Lounge · Alwar",
    template: "%s · the cove.",
  },
  description:
    "Slow pours, pure-veg plates, laptop-friendly afternoons, and cozy evenings at The Cove (@_thecove._), Kala Kuan, Alwar.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef4f0" },
    { media: "(prefers-color-scheme: dark)", color: "#0c261b" },
  ],
};

/** Light mode (Botanical Mist tinted from #0C261B) is default; only enable dark mode if explicitly saved. */
const THEME_INIT_SCRIPT = `
(function() {
  try {
    if (localStorage.getItem('the-cove-theme-v3') === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="min-h-full flex flex-col bg-bg text-ink selection:bg-accent/25 selection:text-ink">
        <ThemeProvider>
          <SmoothScrollProvider>
            <OrderTrayProvider>
              <EventsProvider>
                {children}
                <UpcomingEventTrigger />
                <EventOverlayModal />
              </EventsProvider>
            </OrderTrayProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
