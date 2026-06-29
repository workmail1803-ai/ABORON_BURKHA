import { prisma } from "@/lib/db";
import { CheckoutView } from "@/components/site/CheckoutView";

export const dynamic = "force-dynamic";
export const metadata = { title: "Checkout" };

export default async function CheckoutPage() {
  const gateways = await prisma.gatewaySetting.findMany();
  const enabledGateways = Object.fromEntries(
    gateways.map((g) => [g.gateway, g.enabled]),
  );

  return <CheckoutView enabledGateways={enabledGateways} />;
}
