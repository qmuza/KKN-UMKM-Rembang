function envValue(name: string, fallback: string) {
  const value = process.env[name]?.trim();
  return value || fallback;
}

function mapCoordinate(raw: string | undefined, fallback: number, limit: number) {
  if (!raw?.trim()) return fallback;

  const value = Number(raw);
  return Number.isFinite(value) && Math.abs(value) <= limit ? value : fallback;
}

const villageName = envValue("NEXT_PUBLIC_VILLAGE_NAME", "NamaDesa");
const villageType = envValue("NEXT_PUBLIC_VILLAGE_TYPE", "Desa");
const district = envValue("NEXT_PUBLIC_DISTRICT", "");
const regency = envValue("NEXT_PUBLIC_REGENCY", "");
const programName = envValue("NEXT_PUBLIC_PROGRAM_NAME", "KKN");

const villageFullName = `${villageType} ${villageName}`;
const locationParts = [
  district ? `Kecamatan ${district}` : "",
  regency ? `Kabupaten ${regency}` : "",
].filter(Boolean);

export type SiteConfig = {
  villageName: string;
  villageType: string;
  villageFullName: string;
  district: string;
  regency: string;
  programName: string;
  appName: string;
  headerBrand: string;
  description: string;
  keywords: string[];
  mapCenter: [number, number];
  copyright: string;
};

export const siteConfig: SiteConfig = {
  villageName,
  villageType,
  villageFullName,
  district,
  regency,
  programName,
  appName: `Katalog Digital UMKM ${villageFullName}`,
  headerBrand: `UMKM ${villageName}`,
  description: `Katalog digital dan peta lokasi UMKM ${villageFullName}${
    locationParts.length ? `, ${locationParts.join(", ")}` : ""
  }.`,
  keywords: [
    `UMKM ${villageName}`,
    "Katalog Digital",
    "Peta UMKM",
    villageFullName,
    district ? `Kecamatan ${district}` : "",
    regency ? `Kabupaten ${regency}` : "",
    programName,
  ].filter(Boolean),
  mapCenter: [
    mapCoordinate(process.env.NEXT_PUBLIC_MAP_CENTER_LAT, -2.5489, 90),
    mapCoordinate(process.env.NEXT_PUBLIC_MAP_CENTER_LNG, 118.0149, 180),
  ],
  copyright: `Pemerintah ${villageFullName}`,
};
