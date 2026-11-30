export const site = {
  name: "Golden-Vac Equipamentos",
  legalName: "Golden Vac Equipamentos e Serviços Ltda.",
  cnpj: "35.655.978/0001-76",
  url: "https://goldenvacequipamentos.com.br",
  city: "Goiânia - GO",
  slogan: "Construindo um país mais limpo e independente.",
  phones: [
    { label: "Carlos", number: "5562984897566", display: "(62) 98489-7566", whatsapp: true },
    { label: "Luciene", number: "5562994905217", display: "(62) 99490-5217", whatsapp: true },
    { label: "Kléber", number: "5562994383431", display: "(62) 99438-3431", whatsapp: true },
  ],
  whatsappDefault: 0,
  whatsappMessage: "Olá, Golden-Vac! Vim pelo site e gostaria de um orçamento.",
  mapsEmbedUrl: "https://maps.google.com/maps?q=-16.6141125,-49.3615819&z=17&output=embed",
  mapsLink: "https://www.google.com/maps/place/Golden+Vac/@-16.6141125,-49.3641622,17z/data=!3m1!4b1!4m6!3m5!1s0x935ef54e8d2ba0ab:0x256c10d7f4678239!8m2!3d-16.6141125!4d-49.3615819!16s%2Fg%2F11y7d60m3d",
  coordinates: { latitude: -16.6141125, longitude: -49.3615819 },
  emails: [
    { label: "Contato", address: "contato@goldenvacequipamentos.com.br" },
    { label: "Comercial", address: "comercial@goldenvacequipamentos.com.br" },
  ],
  hours: "Segunda a sexta, 8h às 18h",
  instagram: "https://www.instagram.com/golden_vac_/",
  finame: false,
  formspreeId: "",
  openGraphImage: "/galeria/optimized/trabalho-05-1920.webp",
} as const;
export const heroBenefits = ["Fábrica própria em Goiânia-GO", "Fabricação de equipamentos para saneamento", "Equipamentos sob medida, com engenharia dedicada", "Pós-venda, peças e assistência"];

type ContactPhone = (typeof site.phones)[number];

export const whatsappUrl = (
  phone: ContactPhone = site.phones[site.whatsappDefault],
  message: string = site.whatsappMessage,
) =>
  `https://wa.me/${phone.number}?text=${encodeURIComponent(message)}`;
