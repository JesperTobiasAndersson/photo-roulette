import { usePathname } from "expo-router";
import Head from "expo-router/head";
import { Platform } from "react-native";
import { hasSwedishTwin, isSwedishPath, swedishHref } from "../lib/localized";
import { siteUrl } from "../lib/site";

type WebSeoProps = {
  title: string;
  description: string;
  path?: string;
  /** A custom image address. Most pages pass `share` instead. */
  image?: string;
  /** Which link-preview image to show: a file name in public/og (built by scripts/make-share-images.py). */
  share?: string;
  lang?: string;
  keywords?: string[];
  type?: "website" | "article";
  robots?: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
};

const DEFAULT_SITE_NAME = "Picklo";

/**
 * Title, description, social cards and canonical link. Rendered into the pre-built HTML of
 * every page (so search engines and link previews see them without running the app) and kept
 * up to date in the browser by expo-router's Head. The page language is set by LanguageProvider.
 * `path` is always the English address, also on the Swedish twin of a page.
 */
export function WebSeo({
  title,
  description,
  path = "/",
  image,
  share = "home",
  keywords,
  type = "website",
  robots = "index,follow",
  structuredData,
}: WebSeoProps) {
  const pathname = usePathname();
  if (Platform.OS !== "web") return null;

  // `path` is the page's English address. Pages with a Swedish twin (/sv/...) are canonical at
  // their own address and point search engines to the other language.
  const absolute = (target: string) => (target === "/" ? siteUrl("/").replace(/\/$/, "") : siteUrl(target));
  const twin = hasSwedishTwin(path);
  const canonicalUrl = absolute(twin && isSwedishPath(pathname) ? swedishHref(path) : path);
  // The wide preview image shown when the link is pasted in a chat, in the page's language.
  const swedish = twin && isSwedishPath(pathname);
  const preview = image ?? `/og/${swedish ? "sv/" : ""}${share}.jpg`;
  const imageUrl = preview.startsWith("http") ? preview : siteUrl(preview);

  return (
    <Head>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={robots} />
      <meta name="application-name" content={DEFAULT_SITE_NAME} />
      {keywords?.length ? <meta name="keywords" content={keywords.join(", ")} /> : null}
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={type} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:site_name" content={DEFAULT_SITE_NAME} />
      <meta property="og:image" content={imageUrl} />
      {image ? null : <meta property="og:image:width" content="1200" />}
      {image ? null : <meta property="og:image:height" content="630" />}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <link rel="canonical" href={canonicalUrl} />
      {twin ? <link rel="alternate" hrefLang="en" href={absolute(path)} /> : null}
      {twin ? <link rel="alternate" hrefLang="sv" href={absolute(swedishHref(path))} /> : null}
      {twin ? <link rel="alternate" hrefLang="x-default" href={absolute(path)} /> : null}
      {structuredData ? <script type="application/ld+json">{JSON.stringify(structuredData)}</script> : null}
    </Head>
  );
}
