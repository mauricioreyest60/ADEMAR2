export interface ResidenceUnit {
  id: string;
  number: string;
  floor: number;
  type: string;
  planName: string;
  area: number;
  bedrooms: number;
  bathrooms: number;
  view: 'Playa' | 'Ciénaga';
  priceM2: number;
  priceTotal: number;
  status: 'Disponible' | 'Vendido';
}

export const units: ResidenceUnit[] = [
  { id: "401", number: "401", floor: 4, type: "Residencia Tipo 1", planName: "Plano 01", area: 110.3, bedrooms: 3, bathrooms: 3, view: "Playa", priceM2: 7850000, priceTotal: 865855000, status: "Disponible" },
  { id: "402", number: "402", floor: 4, type: "Residencia Tipo 2", planName: "Plano 02", area: 65.15, bedrooms: 1, bathrooms: 2, view: "Ciénaga", priceM2: 7450000, priceTotal: 485367500, status: "Disponible" },
  { id: "403", number: "403", floor: 4, type: "Residencia Tipo 4", planName: "Residencia 03A", area: 95.8, bedrooms: 2, bathrooms: 3, view: "Ciénaga", priceM2: 7575000, priceTotal: 725685000, status: "Disponible" },
  { id: "404", number: "404", floor: 4, type: "Apartaestudio Tipo 5", planName: "Residencia 04A", area: 34.5, bedrooms: 1, bathrooms: 1, view: "Ciénaga", priceM2: 7600000, priceTotal: 262200000, status: "Vendido" },
  { id: "501", number: "501", floor: 5, type: "Residencia Tipo 1", planName: "Plano 01", area: 110.3, bedrooms: 3, bathrooms: 3, view: "Playa", priceM2: 7950000, priceTotal: 876885000, status: "Disponible" },
  { id: "502", number: "502", floor: 5, type: "Residencia Tipo 2", planName: "Plano 02", area: 65.15, bedrooms: 1, bathrooms: 2, view: "Ciénaga", priceM2: 7500000, priceTotal: 488625000, status: "Vendido" },
  { id: "503", number: "503", floor: 5, type: "Residencia Tipo 4", planName: "Residencia 03A", area: 95.8, bedrooms: 2, bathrooms: 3, view: "Ciénaga", priceM2: 7600000, priceTotal: 728080000, status: "Disponible" },
  { id: "504", number: "504", floor: 5, type: "Apartaestudio Tipo 5", planName: "Residencia 04A", area: 34.5, bedrooms: 1, bathrooms: 1, view: "Ciénaga", priceM2: 7650000, priceTotal: 263925000, status: "Vendido" },
  { id: "601", number: "601", floor: 6, type: "Residencia Tipo 1", planName: "Plano 01", area: 110.3, bedrooms: 3, bathrooms: 3, view: "Playa", priceM2: 8050000, priceTotal: 887915000, status: "Disponible" },
  { id: "602", number: "602", floor: 6, type: "Residencia Tipo 2", planName: "Plano 02", area: 65.15, bedrooms: 1, bathrooms: 2, view: "Ciénaga", priceM2: 7550000, priceTotal: 491882500, status: "Vendido" },
  { id: "701", number: "701", floor: 7, type: "Residencia Tipo 3", planName: "Plano 03", area: 227.2, bedrooms: 4, bathrooms: 5, view: "Playa", priceM2: 8250000, priceTotal: 1874400000, status: "Disponible" },
  { id: "702", number: "702", floor: 7, type: "Residencia Tipo 2", planName: "Plano 02", area: 65.15, bedrooms: 1, bathrooms: 2, view: "Ciénaga", priceM2: 7600000, priceTotal: 495140000, status: "Disponible" }
];

export const formatCurrency = (val: number): string => {
  return new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0
  }).format(val);
};
