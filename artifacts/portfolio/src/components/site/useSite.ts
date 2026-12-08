import { usePortfolio } from "@/contexts/PortfolioContext";
import { siteCopy } from "@/lib/site-copy";

export function useSite() {
  const portfolio = usePortfolio();
  const ar = portfolio.language === "ar";
  return { ...portfolio, ar, t: siteCopy[portfolio.language] };
}
