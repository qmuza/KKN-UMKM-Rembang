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
import { parseCoordinates } from "@/features/umkm/lib/location";

type UmkmLocationFieldProps = {
  defaultValue: string;
  error?: string;
  loading: boolean;
};

export function UmkmLocationField({ defaultValue, error, loading }: UmkmLocationFieldProps) {
  const [value, setValue] = useState(defaultValue);
  const [locating, setLocating] = useState(false);
  const [geoError, setGeoError] = useState<string | null>(null);

  function handlePick(latitude: number, longitude: number) {
    setValue(`${latitude.toFixed(6)}, ${longitude.toFixed(6)}`);
    setGeoError(null);
  }

  function handleUseMyLocation() {
    if (!("geolocation" in navigator)) {
      setGeoError("Browser ini tidak mendukung deteksi lokasi. Tandai titik di peta.");
      return;
    }

    setLocating(true);
    setGeoError(null);
    navigator.geolocation.getCurrentPosition(
      (result) => {
        handlePick(result.coords.latitude, result.coords.longitude);
        setLocating(false);
      },
      () => {
        setGeoError(
          "Lokasi tidak ditemukan. Izinkan akses lokasi di browser atau tandai titik di peta.",
        );
        setLocating(false);
      },
      { enableHighAccuracy: true, timeout: 10000 },
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Lokasi (opsional)</CardTitle>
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
      </CardHeader>
      <CardContent>
        <div className="space-y-5">
          <div className="space-y-2">
            <div className="h-72 overflow-hidden rounded-lg border">
              {loading ? (
                <div className="h-full w-full bg-canvas bg-dots" />
              ) : (
                <LocationPicker position={parseCoordinates(value)} onChange={handlePick} />
              )}
            </div>
            <Typography variant="caption">
              Klik peta untuk menandai lokasi. Titik dapat digeser.
            </Typography>
          </div>

          <FieldError>{geoError}</FieldError>

          <Field>
            <FieldLabel htmlFor="koordinat">Koordinat</FieldLabel>
            <div className="flex gap-2">
              <Input
                id="koordinat"
                name="koordinat"
                value={value}
                onChange={(event) => setValue(event.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error && "koordinat-error"}
                autoComplete="off"
                placeholder="-6.740500, 111.414200"
              />
              {value && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setValue("");
                    setGeoError(null);
                  }}
                >
                  Hapus titik
                </Button>
              )}
            </div>
            <FieldError id="koordinat-error">{error}</FieldError>
          </Field>
        </div>
      </CardContent>
    </Card>
  );
}
