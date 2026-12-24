import { Add01Icon, MinusSignIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { Map as LeafletMap } from "leaflet";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export function MapControls({ map }: { map: LeafletMap }) {
  const [zoom, setZoom] = useState(() => map.getZoom());

  useEffect(() => {
    function handleZoom() {
      setZoom(map.getZoom());
    }

    map.on("zoomend", handleZoom);
    return () => {
      map.off("zoomend", handleZoom);
    };
  }, [map]);

  return (
    <div className="absolute top-3 right-3 flex flex-col rounded-lg bg-popover shadow-sm ring-1 ring-line">
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Perbesar peta"
        disabled={zoom >= map.getMaxZoom()}
        onClick={() => map.zoomIn()}
      >
        <HugeiconsIcon icon={Add01Icon} aria-hidden="true" strokeWidth={1.75} />
      </Button>
      <Separator />
      <Button
        type="button"
        variant="ghost"
        size="icon"
        aria-label="Perkecil peta"
        disabled={zoom <= map.getMinZoom()}
        onClick={() => map.zoomOut()}
      >
        <HugeiconsIcon icon={MinusSignIcon} aria-hidden="true" strokeWidth={1.75} />
      </Button>
    </div>
  );
}
