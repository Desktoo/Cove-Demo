import type { Metadata } from "next";
import { WarmAmbientBackdrop } from "@/components/motion/WarmAmbientBackdrop";
import { EventsCrmStudio } from "@/components/events/EventsCrmStudio";

export const metadata: Metadata = {
  title: "Admin",
  description: "Owner Events Studio for The Cove.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminEventsPage() {
  return (
    <div className="cove-grain relative flex min-h-screen flex-col overflow-x-clip">
      <WarmAmbientBackdrop />
      <main className="flex-1">
        <EventsCrmStudio />
      </main>
    </div>
  );
}
