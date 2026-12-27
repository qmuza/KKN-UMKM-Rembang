"use client";

import { Download01Icon, FileImportIcon, Upload04Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";

import { FormError } from "@/components/form-error";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldContent, FieldDescription, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { Typography } from "@/components/ui/typography";
import {
  downloadImportTemplate,
  type ParsedImportRow,
  parseImportMatrix,
  readSpreadsheetFile,
} from "@/features/umkm/lib/import";
import type { Umkm } from "@/features/umkm/types";
import { rpc } from "@/rpc/client";
import { getErrorMessage } from "@/rpc/error-message";

const maxImportRows = 500;

type ImportUmkmViewProps = {
  existing: Pick<Umkm, "id" | "nama">[];
};

function rowStatusBadge(row: ParsedImportRow, updateExisting: boolean) {
  if (row.errors.length > 0) return { variant: "destructive" as const, label: "Galat" };
  if (row.matchId !== null && !updateExisting) {
    return { variant: "secondary" as const, label: "Dilewati" };
  }
  if (row.matchId !== null) return { variant: "outline" as const, label: "Perbarui" };
  return { variant: "success" as const, label: "Baru" };
}

export function ImportUmkmView({ existing }: ImportUmkmViewProps) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [rows, setRows] = useState<ParsedImportRow[]>([]);
  const [parseError, setParseError] = useState<string | null>(null);
  const [parsing, setParsing] = useState(false);
  const [updateExisting, setUpdateExisting] = useState(true);
  const [leaving, startLeaving] = useTransition();

  const validRows = rows.filter((row) => row.values !== null);
  const errorRows = rows.filter((row) => row.errors.length > 0);
  const updateCount = validRows.filter((row) => row.matchId !== null).length;
  const newCount = validRows.length - updateCount;
  const actionableRows = updateExisting
    ? validRows
    : validRows.filter((row) => row.matchId === null);
  const exceedsLimit = actionableRows.length > maxImportRows;

  const importMutation = useMutation(
    rpc.umkm.createUmkmBatch.mutationOptions({
      onSuccess: ({ created, updated }) => {
        toast.success(`Impor selesai: ${created} ditambahkan, ${updated} diperbarui`);
        startLeaving(() => {
          router.push("/admin");
          router.refresh();
        });
      },
    }),
  );

  async function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setParsing(true);
    setParseError(null);
    importMutation.reset();

    try {
      const matrix = await readSpreadsheetFile(file);
      const parsed = parseImportMatrix(matrix, existing);
      if (parsed.length === 0) {
        setParseError("Berkas tidak berisi baris data yang dapat dibaca.");
        setRows([]);
        setFileName(null);
      } else {
        setFileName(file.name);
        setRows(parsed);
      }
    } catch {
      setParseError("Berkas gagal dibaca. Pastikan formatnya .xlsx atau .csv.");
      setRows([]);
      setFileName(null);
    } finally {
      setParsing(false);
    }
  }

  function handleImport() {
    if (exceedsLimit) return;
    const payload = actionableRows.flatMap((row) => (row.values ? [row.values] : []));
    if (payload.length === 0) return;
    importMutation.mutate({ rows: payload, updateExisting });
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Pilih berkas spreadsheet</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <Input
                ref={fileInputRef}
                id="import-file"
                type="file"
                accept=".xlsx,.csv,text/csv,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
                className="hidden"
                onChange={handleFileChange}
              />
              <Button
                type="button"
                loading={parsing}
                icon={<HugeiconsIcon icon={Upload04Icon} aria-hidden="true" strokeWidth={1.75} />}
                onClick={() => fileInputRef.current?.click()}
              >
                {fileName ? "Ganti berkas" : "Pilih berkas Excel atau CSV"}
              </Button>
              <Button
                type="button"
                variant="outline"
                icon={<HugeiconsIcon icon={Download01Icon} aria-hidden="true" strokeWidth={1.75} />}
                onClick={() => void downloadImportTemplate()}
              >
                Unduh template
              </Button>
            </div>

            <Typography variant="caption" className="break-words">
              {fileName
                ? `Berkas aktif: ${fileName}`
                : "Mendukung berkas .xlsx (termasuk hasil ekspor katalog) dan .csv dengan kolom Nama usaha dan Kategori."}
            </Typography>

            <FormError
              message={
                parseError ??
                (exceedsLimit
                  ? `Maksimal ${maxImportRows} usaha per impor. Bagi berkas menjadi beberapa bagian.`
                  : null) ??
                getErrorMessage(importMutation.error, {})
              }
            />
          </div>
        </CardContent>
      </Card>

      {rows.length > 0 && (
        <>
          <Card>
            <CardContent>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-2 text-sm tabular-nums">
                    <Badge variant="success">{newCount} baru</Badge>
                    <Badge variant="outline">{updateCount} cocok nama</Badge>
                    {errorRows.length > 0 && (
                      <Badge variant="destructive">{errorRows.length} baris perlu diperbaiki</Badge>
                    )}
                  </div>

                  <Button
                    type="button"
                    loading={importMutation.isPending || leaving}
                    disabled={actionableRows.length === 0 || exceedsLimit}
                    icon={
                      <HugeiconsIcon icon={FileImportIcon} aria-hidden="true" strokeWidth={1.75} />
                    }
                    onClick={handleImport}
                  >
                    Impor {actionableRows.length} usaha
                  </Button>
                </div>

                <Field orientation="horizontal">
                  <Checkbox
                    id="update_existing"
                    checked={updateExisting}
                    onCheckedChange={(checked) => setUpdateExisting(Boolean(checked))}
                  />
                  <FieldContent>
                    <FieldLabel htmlFor="update_existing">
                      Perbarui usaha dengan nama yang sama
                    </FieldLabel>
                    <FieldDescription>
                      Tanpa centang, baris yang namanya sudah ada akan dilewati.
                    </FieldDescription>
                  </FieldContent>
                </Field>
              </div>
            </CardContent>
          </Card>

          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Baris</TableHead>
                <TableHead>Usaha</TableHead>
                <TableHead>Kategori</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Keterangan</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => {
                const badge = rowStatusBadge(row, updateExisting);
                return (
                  <TableRow key={row.rowNumber}>
                    <TableCell>
                      <span className="text-muted-foreground tabular-nums">{row.rowNumber}</span>
                    </TableCell>
                    <TableCell>
                      <span className="block max-w-56 truncate font-medium">
                        {row.rawNama || "-"}
                      </span>
                    </TableCell>
                    <TableCell>
                      <span className="block max-w-36 truncate">{row.rawKategori || "-"}</span>
                    </TableCell>
                    <TableCell>
                      <Badge variant={badge.variant}>{badge.label}</Badge>
                    </TableCell>
                    <TableCell>
                      <span className="block max-w-xs min-w-48 break-words whitespace-normal text-muted-foreground">
                        {row.errors.length > 0 ? row.errors.join(" ") : "Siap diimpor"}
                      </span>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </>
      )}
    </div>
  );
}
