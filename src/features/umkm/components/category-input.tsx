import { useQuery } from "@tanstack/react-query";

import {
  Autocomplete,
  AutocompleteContent,
  AutocompleteInput,
  AutocompleteItem,
  AutocompleteList,
} from "@/components/ui/autocomplete";
import { suggestedCategories } from "@/features/umkm/lib/categories";
import { rpc } from "@/rpc/client";

type CategoryInputProps = {
  defaultValue: string;
  invalid: boolean;
};

/** Suggests the standard categories, then the ones other businesses already use. */
export function CategoryInput({ defaultValue, invalid }: CategoryInputProps) {
  const { data: existing = [] } = useQuery(rpc.umkm.listUmkmCategories.queryOptions());
  const categories = [...new Set([...suggestedCategories, ...existing])];

  return (
    <Autocomplete name="kategori" defaultValue={defaultValue} openOnFocus>
      <AutocompleteInput
        id="kategori"
        required
        aria-invalid={invalid}
        placeholder="Pilih atau tulis kategori"
      />
      <AutocompleteContent>
        <AutocompleteList>
          {categories.map((category) => (
            <AutocompleteItem key={category} value={category}>
              {category}
            </AutocompleteItem>
          ))}
        </AutocompleteList>
      </AutocompleteContent>
    </Autocomplete>
  );
}
