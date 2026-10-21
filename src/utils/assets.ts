/**
 * Kayan Store Production Asset Utilities
 * Ensures all application icons, banners, and screenshots resolve to stable,
 * production-safe Vite public URLs (/assets/images/...).
 */

export const KAYAN_PDF_ICON = '/assets/images/kayan_pdf_icon.jpg';
export const KAYAN_PDF_BANNER = '/assets/images/kayan_pdf_feature_banner.jpg';
export const KAYAN_STORE_LOGO = '/assets/images/kayan_store_logo.jpg';
export const KAYAN_STORE_HERO = '/assets/images/kayan_store_hero_tech.jpg';

export const KAYAN_PLATFORM_LOGO = '/assets/images/kayan_platform_logo.jpg';
export const KAYAN_NEWS_LOGO = '/assets/images/kayan_news_logo.jpg';
export const KAYAN_AI_LOGO = '/assets/images/kayan_ai_logo.jpg';

/**
 * Normalizes any asset URL (including legacy database records or Vite dev URLs)
 * into a production-safe public URL.
 */
export function getSafeAssetUrl(url: string | null | undefined, fallback: string = KAYAN_PDF_ICON): string {
  if (!url || typeof url !== 'string' || url.trim() === '') {
    return fallback;
  }

  const trimmed = url.trim();

  // Handle Kayan Platform logo
  if (trimmed.includes('kayan_platform_logo')) {
    return KAYAN_PLATFORM_LOGO;
  }

  // Handle Kayan News logo
  if (trimmed.includes('kayan_news_logo')) {
    return KAYAN_NEWS_LOGO;
  }

  // Handle Kayan AI logo
  if (trimmed.includes('kayan_ai_logo')) {
    return KAYAN_AI_LOGO;
  }

  // Handle Kayan PDF icon
  if (trimmed.includes('kayan_pdf_icon')) {
    return KAYAN_PDF_ICON;
  }

  // Handle Kayan PDF feature banner
  if (trimmed.includes('kayan_pdf_feature_banner')) {
    return KAYAN_PDF_BANNER;
  }

  // Handle Kayan Store logo
  if (trimmed.includes('kayan_store_logo')) {
    return KAYAN_STORE_LOGO;
  }

  // Handle Kayan Store hero tech
  if (trimmed.includes('kayan_store_hero_tech')) {
    return KAYAN_STORE_HERO;
  }

  // Strip legacy /src/assets/images/ prefix
  if (trimmed.startsWith('/src/assets/images/')) {
    return trimmed.replace('/src/assets/images/', '/assets/images/');
  }

  // Strip legacy /src/assets/ prefix
  if (trimmed.startsWith('/src/assets/')) {
    return trimmed.replace('/src/assets/', '/assets/');
  }

  return trimmed;
}

export const BANNER_APPS_STORE = '/assets/images/banner_apps_store.jpg';
export const BANNER_PRODUCTS = '/assets/images/banner_products.jpg';
export const BANNER_ACADEMY = '/assets/images/banner_academy.jpg';
export const BANNER_TECH_NEWS = '/assets/images/banner_tech_news.jpg';
export const BANNER_CV_BUILDER = '/assets/images/banner_cv_builder.jpg';
export const BANNER_AI_STUDIO = '/assets/images/banner_ai_studio.jpg';
export const KAYAN_HERO_COMMAND_CENTER = '/assets/images/kayan_platform_hero_animated.jpg';
export const KAYAN_HERO_CYBER_SHIELD = '/assets/images/kayan_cyber_shield_animated.jpg';
