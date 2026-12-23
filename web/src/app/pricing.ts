export type Price = {
  priceMx: string;
  priceUsd: string;
  oldPriceMx: string;
  from?: boolean;
  monthly?: boolean;
  badge?: "popular" | "bestValue";
};

// Precios de lanzamiento (con descuento) y precio regular tachado
export const webPrices: Price[] = [
  { priceMx: "$1,999 MXN", priceUsd: "$115 USD", oldPriceMx: "$2,800 MXN" },
  { priceMx: "$3,499 MXN", priceUsd: "$199 USD", oldPriceMx: "$4,900 MXN", badge: "popular" },
  { priceMx: "$6,999 MXN", priceUsd: "$399 USD", oldPriceMx: "$9,900 MXN", from: true },
];

export const videoPrices: Price[] = [
  { priceMx: "$600 MXN", priceUsd: "$35 USD", oldPriceMx: "$850 MXN" },
  { priceMx: "$2,000 MXN", priceUsd: "$115 USD", oldPriceMx: "$2,800 MXN", monthly: true, badge: "popular" },
  { priceMx: "$3,600 MXN", priceUsd: "$205 USD", oldPriceMx: "$5,100 MXN", monthly: true, badge: "bestValue" },
];

export const discountPercent = (price: string, oldPrice: string) => {
  const toNumber = (value: string) => Number(value.replace(/[^0-9]/g, ""));
  return Math.round((1 - toNumber(price) / toNumber(oldPrice)) * 100);
};

export const CONTACT_EMAIL = "supportromalabs@gmail.com";
export const WHATSAPP_USER = "manuelgbet";
export const whatsappUrl = (message: string) => `https://wa.me/${WHATSAPP_USER}?text=${encodeURIComponent(message)}`;
export const INSTAGRAM_URL = "https://www.instagram.com/romalabs_/";
export const TIKTOK_URL = "https://www.tiktok.com/@romalabss";
