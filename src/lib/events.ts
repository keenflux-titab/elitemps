/** Lets any part of the site open the discount popup. */
export const OPEN_PROMO_EVENT = "elite:open-promo";
export const openPromo = () => window.dispatchEvent(new Event(OPEN_PROMO_EVENT));
