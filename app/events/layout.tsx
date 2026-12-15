import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/events",
  title: "Events, Tournaments and Live Classes",
  description:
    "Tournaments, live classes, community days, and special events for Xogos students and families. See what's coming up and recent highlights.",
});

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
