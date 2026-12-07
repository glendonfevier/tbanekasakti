// Edit the store contact details here. WhatsApp links are generated in wa.me format.
export const storeConfig = {
  name: "TB. Aneka Sakti",
  sinceYear: 2006,
  whatsappNumber: "089684898197", // Local Indonesian format is fine; leading 0 becomes 62 in links.
  address: "Jl. Raya Kelapa Gading Permai Blok H 1 No.14",
  addressDetails: "RT.1/RW.2, Kelapa Gading Timur, Kecamatan Kelapa Gading, Jakarta Utara, DKI Jakarta 14240, Indonesia",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=TB.Aneka%20Sakti%20Jl.%20Raya%20Kelapa%20Gading%20Permai%20Blok%20H%201%20No.14",
  googleRating: "5.0",
  googleReviewCount: 32,
  reviews: [
    { author: "Fahru Roji", text: "Pelayanannya baik sekali" },
    { author: "Iding 01", text: "Harganya bagus. Pelayanannya ramah" },
    { author: "Arif Saripudin", text: "Pelayanannya baik sekali harga pantas" },
  ],
  storefrontPhoto: "/tb-aneka-sakti.jpg",
};

export const whatsappDigits = storeConfig.whatsappNumber.replace(/\D/g, "").replace(/^0/, "62");

export function whatsappLink(message = "Halo Aneka Sakti, saya ingin bertanya tentang kebutuhan bangunan.") {
  return `https://wa.me/${whatsappDigits}?text=${encodeURIComponent(message)}`;
}
