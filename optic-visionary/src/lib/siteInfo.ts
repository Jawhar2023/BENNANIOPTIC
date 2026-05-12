/** Public storefront / contact — single source of truth */
export const SITE_BRAND = "BENNANI OPTIC";

export const MAPS_URL = "https://maps.app.goo.gl/3BoLACdEhyQT79j46";

/** Real-world coordinates of BENNANI OPTIC, Ariana Soghra (Tunisia). */
export const STORE_COORDS = { lat: 36.8990456, lng: 10.1828627 } as const;

/**
 * Google Maps embed URL — coordinate-based so the marker is anchored on the
 * actual storefront (place_id-based embeds were silently falling back to a
 * world view). Includes the brand name as the search query so the pin label
 * reads "BENNANI OPTIC ARIANA SOGHRA" in the iframe.
 */
export const MAPS_EMBED_URL = `https://www.google.com/maps?q=${STORE_COORDS.lat},${STORE_COORDS.lng}(BENNANI+OPTIC+ARIANA+SOGHRA)&z=18&hl=fr&output=embed`;

/**
 * Hybrid satellite variant (used in the location showcase) — matches the
 * aerial view shown in store directions. `t=k` selects satellite tiles.
 */
export const MAPS_EMBED_URL_SATELLITE = `https://www.google.com/maps?q=${STORE_COORDS.lat},${STORE_COORDS.lng}(BENNANI+OPTIC+ARIANA+SOGHRA)&t=k&z=18&hl=fr&output=embed`;

export const GOOGLE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJeS8ZKWrL4hIRNTsdcGLk3wE";

export const FACEBOOK_URL =
  "https://www.facebook.com/p/Bennani-optic-100083160220995/";

export const INSTAGRAM_URL = "https://www.instagram.com/bennanioptic/";

/** Tunisia — display & tel / WhatsApp */
export const PHONE_E164 = "21651832242";
export const PHONE_DISPLAY = "+216 51 832 242";
export const PHONE_DISPLAY_COMPACT = "51 832 242";

export const EMAIL = "bennani.optic@gmail.com";

export const WHATSAPP_URL = `https://wa.me/${PHONE_E164}`;
