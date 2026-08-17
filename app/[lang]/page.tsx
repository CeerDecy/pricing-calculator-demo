import PricingCalculator from "@/components/pricing-calculator";
import { getDictionary } from "./dictionaries";

export default async function Home() {
  const dict = await getDictionary();
  return <PricingCalculator dict={dict} />;
}
