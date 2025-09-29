import MapInterface from "@/components/MapInterface";

export default function MapPage() {
  return (
    <div className="h-full">
      <div className="mb-4">
        <h1 className="text-2xl font-bold mb-2">Interactive Map</h1>
        <p className="text-muted-foreground">
          Explore tree locations, problem areas, and recommended planting zones
        </p>
      </div>
      <MapInterface />
    </div>
  );
}