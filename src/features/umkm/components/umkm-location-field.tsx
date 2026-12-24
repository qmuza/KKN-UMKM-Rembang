"use client";

import { Gps01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Typography } from "@/components/ui/typography";
import { LocationPicker } from "@/features/umkm/components/location-picker";

type UmkmLocationFieldProps = {
  defaultLatitude: string;
  defaultLongitude: string;
  latitudeError?: string;
  longitudeError?: string;
};

function parseValidPosition(latText: string, lngText: string): [number, number] | null {
  if (!latText.trim() || !lngText.trim()) return null;
  const lat = Number(latText.replace(",", "."));
  const lng = Number(lngText.replace(",", "."));
  if (!Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return [lat, lng];
}

export function UmkmLocationField({
  defaultLatitude,
  defaultLongitude,
  latitudeError,
  longitudeError,
}: UmkmLocationFieldProps) {
  const [latitude, setLatitude] = useState(defaultLatitude);
  const [longitude, setLongitude] = useState(defaultLongitude);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  const position = parseValidPosition(latitude, longitude);

  function handlePick(lat: number, lng: number) {
    setLatitude(String(lat));
    setLongitude(String(lng));
    setGeoError(null);
  }

  function handleUseMyLocation() {
    if (!("geolocation" in navigator)) {
      setGeoError("Browser ini tidak mendukung deteksi lokasi.");
      return;
    }

    setLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (result) => {
        handlePick(
          Number(result.coords.latitude.toFixed(6)),
          Number(result.coords.longitude.toFixed(6)),
        );
        setLocating(false);
      },
      () => {
        setGeoError("Izin lokasi ditolak atau perangkat tidak dapat menemukan posisi.");
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lokasi (opsional)</CardTitle>
        <div className="flex items-center gap-1">
          {(latitude || longitude) && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => {
                setLatitude("");
                setLongitude("");
                setGeoError(null);
              }}
            >
              Hapus titik
            </Button>
          )}
          <Button
            type="button"
            variant="outline"
            size="sm"
            loading={locating}
            icon={<HugeiconsIcon icon={Gps01Icon} aria-hidden="true" strokeWidth={1.75} />}
            onClick={handleUseMyLocation}
          >
            Lokasi saya
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="h-72 overflow-hidden rounded-lg border">
              <LocationPicker position={position} onChange={handlePick} />
            </div>
            <Typography variant="caption">
              Klik peta untuk menandai lokasi. Titik dapat digeser.
            </Typography>
          </div>

          <FieldError>{geoError}</FieldError>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="latitude">Latitude</FieldLabel>
              <Input
                id="latitude"
                name="latitude"
                value={latitude}
                onChange={(event) => setLatitude(event.target.value)}
                aria-invalid={Boolean(latitudeError)}
                type="number"
                inputMode="decimal"
                step="any"
                placeholder="-6.740500"
              />
              <FieldError>{latitudeError}</FieldError>
            </Field>

            <Field>
              <FieldLabel htmlFor="longitude">Longitude</FieldLabel>
              <Input
                id="longitude"
                name="longitude"
                value={longitude}
                onChange={(event) => setLongitude(event.target.value)}
                aria-invalid={Boolean(longitudeError)}
                type="number"
                inputMode="decimal"
                step="any"
                placeholder="111.414200"
              />
              <FieldError>{longitudeError}</FieldError>
            </Field>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
