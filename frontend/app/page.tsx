"use client";

import { useState } from "react";
import BuildingScene from "@/components/three/BuildingScene";
import type { FloorSelection } from "@/components/three/Tower";
import FloorPlan from "@/components/property/FloorPlan";

export default function Home() {
  const [selectedFloor, setSelectedFloor] = useState<FloorSelection | null>(
    null,
  );
  const [showFloorPlan, setShowFloorPlan] = useState(false);

  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#17252f]">
      {/* Interactive 3D scene */}
      <div className="absolute inset-0">
        <BuildingScene
          selectedFloor={selectedFloor}
          onFloorSelect={setSelectedFloor}
        />
      </div>

      {/* Project branding */}
      <header className="pointer-events-none absolute left-0 top-0 z-10 w-full bg-gradient-to-b from-black/60 to-transparent p-6 md:p-10">
        <p className="text-xs tracking-[0.5em] text-[#e2cda5]">
          LUXURY RESIDENTIAL COLLECTION
        </p>

        <h1 className="mt-3 font-serif text-3xl tracking-[0.15em] text-white md:text-5xl">
          AURELIS
        </h1>

        <p className="mt-1 text-xs tracking-[0.5em] text-white">RESIDENCES</p>

        <p className="mt-4 text-sm text-white/80">
          Elevated Living. Extraordinary Perspectives.
        </p>
      </header>

      {/* Floor selection panel */}
      <aside className="absolute right-4 top-40 bottom-20 z-20 w-44 overflow-y-auto rounded-xl border border-white/20 bg-[#17252f]/90 p-4 text-white shadow-xl backdrop-blur-md md:right-8 md:top-28 md:bottom-auto md:max-h-[calc(100dvh-10rem)] md:w-56">
        <p className="text-[10px] tracking-[0.25em] text-[#d4b77c]">
          PROPERTY EXPLORER
        </p>

        <h2 className="mt-2 font-serif text-xl">Select a floor</h2>

        <div className="mt-4 grid grid-cols-2 gap-2">
          {(["A", "B"] as const).map((tower) => (
            <button
              key={tower}
              onClick={() =>
                setSelectedFloor({
                  tower,
                  floor: selectedFloor?.floor ?? 1,
                })
              }
              className={`rounded-md border px-2 py-2 text-xs transition ${
                selectedFloor?.tower === tower
                  ? "border-[#d4b77c] bg-[#d4b77c] text-black"
                  : "border-white/20 hover:bg-white/10"
              }`}
            >
              Tower {tower}
            </button>
          ))}
        </div>

        <div className="mt-4 grid grid-cols-4 gap-1">
          {Array.from({ length: 20 }, (_, i) => 20 - i).map((floor) => (
            <button
              key={floor}
              onClick={() =>
                setSelectedFloor({
                  tower: selectedFloor?.tower ?? "A",
                  floor,
                })
              }
              className={`rounded border py-2 text-xs transition ${
                selectedFloor?.floor === floor
                  ? "border-[#d4b77c] bg-[#d4b77c] text-black"
                  : "border-white/10 hover:bg-white/10"
              }`}
            >
              {floor}
            </button>
          ))}
        </div>

        {selectedFloor && (
          <div className="mt-4 border-t border-white/20 pt-4">
            <p className="text-xs text-[#d4b77c]">SELECTED PROPERTY</p>

            <h3 className="mt-1 text-lg">Tower {selectedFloor.tower}</h3>

            <p className="text-sm text-white/70">Floor {selectedFloor.floor}</p>

            <p className="mt-2 text-xs text-white/60">
              4 residential apartments
            </p>

            <button
              onClick={() => setShowFloorPlan(true)}
              className="mt-4 w-full rounded-md bg-[#d4b77c] px-3 py-3 text-xs font-semibold text-[#17252f] transition hover:bg-[#ead09a]"
            >
              View Floor Plan
            </button>

            <button
              onClick={() => setSelectedFloor(null)}
              className="mt-4 w-full rounded-md border border-white/20 py-2 text-xs hover:bg-white/10"
            >
              Clear selection
            </button>
          </div>
        )}
      </aside>

      {/* Interaction instructions */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-black/50 px-4 py-3 text-[10px] text-white backdrop-blur-md md:px-6 md:text-xs">
        Drag to rotate · Scroll to zoom · Click a floor
      </div>

      {/* Interactive apartment floor plan */}
      {showFloorPlan && selectedFloor && (
        <FloorPlan
          key={`${selectedFloor.tower}-${selectedFloor.floor}`}
          selection={selectedFloor}
          onBack={() => setShowFloorPlan(false)}
        />
      )}
    </main>
  );
}
