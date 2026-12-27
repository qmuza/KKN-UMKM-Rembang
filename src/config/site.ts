function coordinate(raw: string | undefined, limit: number) {
  if (!raw?.trim()) return null;

  const value = Number(raw.replace(",", "."));
  return Math.abs(value) <= limit ? value : null;
}

// Next.js only inlines NEXT_PUBLIC_* into client bundles when each variable is read by its full name.
const villageName = process.env.NEXT_PUBLIC_VILLAGE_NAME?.trim() || "NamaDesa";
const villageType = process.env.NEXT_PUBLIC_VILLAGE_TYPE?.trim() || "Desa";
const district = process.env.NEXT_PUBLIC_DISTRICT?.trim();
const regency = process.env.NEXT_PUBLIC_REGENCY?.trim();
const programName = process.env.NEXT_PUBLIC_PROGRAM_NAME?.trim() || "KKN";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";

const villageFullName = `${villageType} ${villageName}`;
const locationParts = [
  ...(district ? [`Kecamatan ${district}`] : []),
  ...(regency ? [`Kabupaten ${regency}`] : []),
];

const latitude = coordinate(process.env.NEXT_PUBLIC_MAP_CENTER_LAT, 90);
const longitude = coordinate(process.env.NEXT_PUBLIC_MAP_CENTER_LNG, 180);
// Without a valid center, show the whole country instead of open sea.
const mapView: { mapCenter: [number, number]; mapZoom: number } =
  latitude === null || longitude === null
    ? { mapCenter: [-2.5489, 118.0149], mapZoom: 5 }
    : { mapCenter: [latitude, longitude], mapZoom: 17 };

export const siteConfig = {
  metadataBase: new URL(siteUrl),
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
  ...mapView,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: `Katalog Digital UMKM ${villageFullName}`,
  } as const,
  copyright: `Pemerintah ${villageFullName}`,
};
