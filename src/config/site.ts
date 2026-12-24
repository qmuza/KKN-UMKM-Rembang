function coordinate(raw: string | undefined, fallback: number, limit: number) {
  if (!raw?.trim()) return fallback;

  const value = Number(raw);
  return Math.abs(value) <= limit ? value : fallback;
}

// Next.js only inlines NEXT_PUBLIC_* into client bundles when each variable is read by its full name.
const villageName = process.env.NEXT_PUBLIC_VILLAGE_NAME?.trim() || "NamaDesa";
const villageType = process.env.NEXT_PUBLIC_VILLAGE_TYPE?.trim() || "Desa";
const district = process.env.NEXT_PUBLIC_DISTRICT?.trim();
const regency = process.env.NEXT_PUBLIC_REGENCY?.trim();
const programName = process.env.NEXT_PUBLIC_PROGRAM_NAME?.trim() || "KKN";

const villageFullName = `${villageType} ${villageName}`;
const locationParts = [
  ...(district ? [`Kecamatan ${district}`] : []),
  ...(regency ? [`Kabupaten ${regency}`] : []),
];

const hasMapCenter = Boolean(
  process.env.NEXT_PUBLIC_MAP_CENTER_LAT?.trim() && process.env.NEXT_PUBLIC_MAP_CENTER_LNG?.trim(),
);
const mapCenter: [number, number] = [
  coordinate(process.env.NEXT_PUBLIC_MAP_CENTER_LAT, -2.5489, 90),
  coordinate(process.env.NEXT_PUBLIC_MAP_CENTER_LNG, 118.0149, 180),
];

export const siteConfig = {
  villageName,
  villageType,
  villageFullName,
  regency,
  programName,
  appName: `Katalog Digital UMKM ${villageFullName}`,
  headerBrand: `UMKM ${villageName}`,
  description: `Katalog digital dan peta lokasi UMKM ${[villageFullName, ...locationParts].join(", ")}.`,
  keywords: [
    `UMKM ${villageName}`,
    "Katalog Digital",
    "Peta UMKM",
    villageFullName,
    ...locationParts,
    programName,
  ],
  mapCenter,
  // Without a configured center, show the whole country instead of open sea.
  mapZoom: hasMapCenter ? 17 : 5,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: `Katalog Digital UMKM ${villageFullName}`,
  } as const,
  copyright: `Pemerintah ${villageFullName}`,
};
