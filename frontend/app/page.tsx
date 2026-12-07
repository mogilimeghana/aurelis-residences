
import BuildingScene from "@/components/three/BuildingScene";

export default function Home() {
  return (
    <main className="relative h-dvh w-full overflow-hidden bg-[#17252f]">

      {/* Full-screen 3D building */}
      <div className="absolute inset-0">
        <BuildingScene />
      </div>

      {/* Project branding */}
      <header className="pointer-events-none absolute left-0 top-0 z-10 w-full bg-gradient-to-b from-black/60 to-transparent p-6 md:p-10">
        <p className="text-xs tracking-[0.5em] text-[#e2cda5]">
          LUXURY RESIDENTIAL COLLECTION
        </p>

        <h1 className="mt-3 font-serif text-3xl tracking-[0.15em] text-white md:text-5xl">
          AURELIS
        </h1>

        <p className="mt-1 text-xs tracking-[0.5em] text-white">
          RESIDENCES
        </p>

        <p className="mt-4 text-sm text-white/80">
          Elevated Living. Extraordinary Perspectives.
        </p>
      </header>

      {/* Interaction instructions */}
      <div className="pointer-events-none absolute bottom-8 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/20 bg-black/50 px-6 py-3 text-xs text-white backdrop-blur-md">
        Drag to rotate · Scroll to zoom
      </div>

    </main>
  );
}
