import MapInterface from "@/components/MapInterface";

export default function MapPage() {
  return (
    <div className="h-full">
      <div className="mb-4">
        <h1 className="text-2xl font-bold mb-2">Интерактивная карта</h1>
        <p className="text-muted-foreground">
          Исследуйте расположение деревьев, проблемные зоны и рекомендованные места посадки
        </p>
      </div>
      <MapInterface />
    </div>
  );
}