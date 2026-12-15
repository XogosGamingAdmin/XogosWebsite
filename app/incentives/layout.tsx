import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  path: "/incentives",
  title: "Active Incentive Programs",
  description:
    "Students earn iPlay coins for community service and physical activity, then put those rewards toward scholarships. Real activities, real rewards.",
});

export default function IncentivesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
