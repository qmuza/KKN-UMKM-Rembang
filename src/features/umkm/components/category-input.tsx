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
  errorId?: string;
};

/**
 * Suggests the standard categories, then the ones other businesses already use. The list is short, so
 * it always shows in full instead of narrowing to the current category.
 */
export function CategoryInput({ defaultValue, invalid, errorId }: CategoryInputProps) {
  const { data: existing = [] } = useQuery(rpc.umkm.listUmkmCategories.queryOptions());
  const categories = [...new Set([...suggestedCategories, ...existing])];

  return (
    <Autocomplete name="kategori" defaultValue={defaultValue} filter={false} openOnFocus>
      <AutocompleteInput
        id="kategori"
        required
        aria-invalid={invalid}
        aria-describedby={errorId}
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
