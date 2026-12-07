
"use client";

import { useState } from "react";
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Maximize,
  DoorOpen,
  Compass,
} from "lucide-react";

import {
  getApartments,
  type Apartment,
} from "@/data/apartments";

import type {
  FloorSelection,
} from "@/components/three/Tower";

type FloorPlanProps = {
  selection: FloorSelection;
  onBack: () => void;
};

export default function FloorPlan({
  selection,
  onBack,
}: FloorPlanProps) {
  const apartments = getApartments(
    selection.tower,
    selection.floor
  );

  const [selectedUnit, setSelectedUnit] =
    useState<number | null>(null);

  const [hoveredUnit, setHoveredUnit] =
    useState<number | null>(null);

  const activeApartment = apartments.find(
    (apartment) =>
      apartment.unit === (hoveredUnit ?? selectedUnit)
  );

  function getColor(apartment: Apartment) {
    if (apartment.availability === "Sold") {
      return "#a8a8a8";
    }

    if (apartment.availability === "Reserved") {
      return "#d4b77c";
    }

    return "#a8bfa0";
  }

  function renderApartment(apartment: Apartment) {
    const active =
      apartment.unit === selectedUnit ||
      apartment.unit === hoveredUnit;

    return (
      <button
        key={apartment.id}
        onMouseEnter={() =>
          setHoveredUnit(apartment.unit)
        }
        onMouseLeave={() =>
          setHoveredUnit(null)
        }
        onFocus={() =>
          setHoveredUnit(apartment.unit)
        }
        onBlur={() =>
          setHoveredUnit(null)
        }
        onClick={() =>
          setSelectedUnit(apartment.unit)
        }
        aria-pressed={
          selectedUnit === apartment.unit
        }
        className={`relative min-h-36 overflow-hidden rounded-sm border-2 p-3 text-[#17252f] transition md:min-h-48 ${
          active
            ? "border-[#f5d58c] ring-2 ring-[#f5d58c]"
            : "border-white/30"
        }`}
        style={{
          backgroundColor: getColor(apartment),
        }}
      >
        {/* Conceptual apartment layout */}
        <svg
          viewBox="0 0 180 120"
          className="absolute inset-0 h-full w-full opacity-40"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="4"
            width="172"
            height="112"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
          />

          <path
            d="M65 4 V48 H176
               M120 48 V116
               M4 82 H65 V116"
            fill="none"
            stroke="#334155"
            strokeWidth="2"
          />

          <rect
            x="12"
            y="12"
            width="38"
            height="25"
            rx="3"
            fill="#ffffff"
          />

          <rect
            x="78"
            y="12"
            width="35"
            height="25"
            rx="3"
            fill="#ffffff"
          />

          <rect
            x="130"
            y="60"
            width="35"
            height="43"
            rx="3"
            fill="#ffffff"
          />
        </svg>

        <div className="relative z-10 flex h-full flex-col items-center justify-center">
          <div className="rounded-md bg-white/85 px-4 py-3 shadow-sm">
            <p className="text-lg font-semibold">
              {apartment.id}
            </p>

            <p className="text-sm">
              {apartment.type}
            </p>

            <p className="mt-1 text-xs">
              {apartment.area.toLocaleString()} sq.ft.
            </p>
          </div>
        </div>
      </button>
    );
  }

  return (
    <section className="absolute inset-0 z-40 overflow-y-auto bg-[#111e27] text-white">
      <div className="mx-auto max-w-7xl p-5 md:p-10">

        {/* Header */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm text-[#d4b77c] hover:text-white"
        >
          <ArrowLeft size={18} />
          Back to Building
        </button>

        <p className="mt-8 text-xs tracking-[0.35em] text-[#d4b77c]">
          AURELIS RESIDENCES
        </p>

        <h1 className="mt-3 font-serif text-3xl md:text-5xl">
          Tower {selection.tower} — Floor{" "}
          {selection.floor}
        </h1>

        <p className="mt-3 text-sm text-white/60">
          Hover or select an apartment to explore
          its specifications.
        </p>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">

          {/* Floor plan */}
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4 md:p-6">

            <div className="mb-5 flex items-center justify-between">
              <h2 className="font-serif text-xl">
                Floor Layout
              </h2>

              <div className="flex items-center gap-2 text-xs text-[#d4b77c]">
                <Compass size={20} />
                NORTH
              </div>
            </div>

            {/* Top apartments */}
            <div className="grid grid-cols-2 gap-3">
              {apartments
                .slice(0, 2)
                .map(renderApartment)}
            </div>

            {/* Common corridor */}
            <div className="my-3 flex min-h-16 flex-wrap items-center justify-center gap-3 rounded-sm bg-[#e7dfd0] p-2 text-xs text-[#17252f]">

              <div className="rounded bg-[#64748b] px-3 py-2 text-white">
                LIFT 01
              </div>

              <span className="tracking-wider">
                CORRIDOR
              </span>

              <div className="rounded bg-[#64748b] px-3 py-2 text-white">
                LIFT 02
              </div>

              <div className="rounded border border-[#64748b] px-3 py-2">
                STAIRS
              </div>

            </div>

            {/* Bottom apartments */}
            <div className="grid grid-cols-2 gap-3">
              {apartments
                .slice(2, 4)
                .map(renderApartment)}
            </div>

            {/* Availability legend */}
            <div className="mt-6 flex flex-wrap gap-5 text-xs text-white/70">
              {[
                {
                  label: "Available",
                  color: "#a8bfa0",
                },
                {
                  label: "Reserved",
                  color: "#d4b77c",
                },
                {
                  label: "Sold",
                  color: "#a8a8a8",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-2"
                >
                  <span
                    className="h-3 w-3 rounded-sm"
                    style={{
                      backgroundColor: item.color,
                    }}
                  />
                  {item.label}
                </div>
              ))}
            </div>

            <p className="mt-4 text-xs text-white/40">
              Illustrative floor layout — not to scale.
            </p>

          </div>

          {/* Apartment information card */}
          <aside className="rounded-2xl border border-white/10 bg-[#1b2b36] p-6">

            {activeApartment ? (
              <>
                <p className="text-xs tracking-[0.25em] text-[#d4b77c]">
                  APARTMENT DETAILS
                </p>

                <h2 className="mt-3 font-serif text-3xl">
                  {activeApartment.id}
                </h2>

                <p className="mt-2 text-lg text-white/70">
                  {activeApartment.type}
                </p>

                <span
                  className="mt-4 inline-block rounded-full px-3 py-1 text-xs font-medium text-[#17252f]"
                  style={{
                    backgroundColor:
                      getColor(activeApartment),
                  }}
                >
                  {activeApartment.availability}
                </span>

                <div className="my-6 border-t border-white/10" />

                <div className="space-y-5">

                  <div className="flex items-center gap-4">
                    <Maximize
                      className="text-[#d4b77c]"
                      size={22}
                    />
                    <div>
                      <p className="text-xs text-white/50">
                        Total Area
                      </p>
                      <p>
                        {activeApartment.area.toLocaleString()}{" "}
                        sq.ft.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <BedDouble
                      className="text-[#d4b77c]"
                      size={22}
                    />
                    <div>
                      <p className="text-xs text-white/50">
                        Bedrooms
                      </p>
                      <p>{activeApartment.bedrooms}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Bath
                      className="text-[#d4b77c]"
                      size={22}
                    />
                    <div>
                      <p className="text-xs text-white/50">
                        Bathrooms
                      </p>
                      <p>{activeApartment.bathrooms}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <DoorOpen
                      className="text-[#d4b77c]"
                      size={22}
                    />
                    <div>
                      <p className="text-xs text-white/50">
                        Balconies
                      </p>
                      <p>{activeApartment.balconies}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    <Compass
                      className="text-[#d4b77c]"
                      size={22}
                    />
                    <div>
                      <p className="text-xs text-white/50">
                        Facing
                      </p>
                      <p>{activeApartment.facing}</p>
                    </div>
                  </div>

                </div>
              </>
            ) : (
              <div className="flex min-h-64 flex-col items-center justify-center text-center">
                <Maximize
                  size={38}
                  className="text-[#d4b77c]"
                />

                <h3 className="mt-5 font-serif text-xl">
                  Discover Your Residence
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-white/50">
                  Hover over or click an apartment
                  to view its specifications and
                  availability.
                </p>
              </div>
            )}

          </aside>

        </div>
      </div>
    </section>
  );
}
