import { sanityClient } from "../sanity/client";
import { PORTFOLIO_QUERY } from "../sanity/queries";
import type { SanityPortfolio } from "../types/sanity";

export async function fetchPortfolio(
  signal?: AbortSignal,
): Promise<SanityPortfolio> {
  return sanityClient.fetch<SanityPortfolio>(PORTFOLIO_QUERY, {}, { signal });
}
