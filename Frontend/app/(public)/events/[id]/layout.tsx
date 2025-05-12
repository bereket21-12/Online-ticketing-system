import { events } from "@/lib/dummy-data";

export async function generateStaticParams() {
  return events.map((event) => ({ id: event.id }));
}

export default function EventsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
