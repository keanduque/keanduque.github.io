import { createImageUrlBuilder } from "@sanity/image-url";
import { sanityClient } from "./client";
import type { SanityImage } from "../types/sanity";

const builder = createImageUrlBuilder(sanityClient);

export function urlFor(image: SanityImage) {
  return builder.image(image);
}

export function getPortfolioImage(
  image: SanityImage | null,
  imagePath: string | null,
): string {
  if (image?.asset?._ref) {
    return urlFor(image).width(1000).quality(85).auto("format").url();
  }

  if (imagePath) {
    if (/^https?:\/\//i.test(imagePath)) {
      return imagePath;
    }

    return `${import.meta.env.BASE_URL}portfolio/${imagePath}`;
  }

  return "";
}
