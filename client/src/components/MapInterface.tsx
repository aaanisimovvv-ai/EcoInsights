import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Search, Filter, MapPin, Camera, AlertTriangle } from "lucide-react";
import TreeStatusBadge from "./TreeStatusBadge";
import mapImage from "@assets/generated_images/Interactive_map_illustration_cc26ccea.png";

interface MapPoint {
  id: string;
  lat: number;
  lng: number;
  type: "tree" | "problem" | "recommendation";
  status?: "healthy" | "warning" | "danger";
  species?: string;
  address: string;
}

const mockMapPoints: MapPoint[] = [
  { id: "1", lat: 40.7831, lng: -73.9712, type: "tree", status: "healthy", species: "Oak", address: "Central Park West, NY" },
  { id: "2", lat: 40.7589, lng: -73.9851, type: "problem", status: "danger", species: "Maple", address: "Broadway, NY" },
  { id: "3", lat: 40.7505, lng: -73.9934, type: "recommendation", address: "Madison Square, NY" },
  { id: "4", lat: 40.7614, lng: -73.9776, type: "tree", status: "warning", species: "Pine", address: "5th Avenue, NY" },
]; //todo: remove mock functionality

export default function MapInterface() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState({
    trees: true,
    problems: true,
    recommendations: true,
    airQuality: false,
  });
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(null);

  const handleFilterChange = (key: string) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key as keyof typeof prev] }));
    console.log(`Filter ${key} toggled`);
  };

  const handlePointClick = (point: MapPoint) => {
    setSelectedPoint(point);
    console.log("Map point clicked:", point.id);
  };

  return (
    <div className="relative h-[600px] bg-muted/20 rounded-lg overflow-hidden">
      {/* Map Background */}
      <img 
        src={mapImage}
        alt="Interactive map"
        className="w-full h-full object-cover"
      />
      
      {/* Search Bar */}
      <div className="absolute top-4 left-4 right-4 md:right-auto md:w-96">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Поиск адреса..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-white/95 backdrop-blur-sm"
            data-testid="input-map-search"
          />
        </div>
      </div>

      {/* Filter Panel */}
      <Card className="absolute top-4 right-4 p-4 bg-white/95 backdrop-blur-sm w-64" data-testid="card-map-filters">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-4 h-4" />
          <span className="font-semibold">Слои</span>
        </div>
        
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="trees" 
              checked={filters.trees}
              onCheckedChange={() => handleFilterChange('trees')}
              data-testid="checkbox-filter-trees"
            />
            <label htmlFor="trees" className="text-sm">Деревья</label>
            <Badge variant="outline" className="ml-auto">42</Badge>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="problems" 
              checked={filters.problems}
              onCheckedChange={() => handleFilterChange('problems')}
              data-testid="checkbox-filter-problems"
            />
            <label htmlFor="problems" className="text-sm">Проблемные зоны</label>
            <Badge variant="outline" className="ml-auto">8</Badge>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="recommendations" 
              checked={filters.recommendations}
              onCheckedChange={() => handleFilterChange('recommendations')}
              data-testid="checkbox-filter-recommendations"
            />
            <label htmlFor="recommendations" className="text-sm">Зоны посадки</label>
            <Badge variant="outline" className="ml-auto">15</Badge>
          </div>
          
          <div className="flex items-center space-x-2">
            <Checkbox 
              id="airQuality" 
              checked={filters.airQuality}
              onCheckedChange={() => handleFilterChange('airQuality')}
              data-testid="checkbox-filter-air-quality"
            />
            <label htmlFor="airQuality" className="text-sm">Качество воздуха</label>
          </div>
        </div>
      </Card>

      {/* Legend */}
      <Card className="absolute bottom-4 left-4 p-3 bg-white/95 backdrop-blur-sm" data-testid="card-map-legend">
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-tree-healthy"></div>
            <span>Здоровые</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-tree-warning"></div>
            <span>Нуждаются в уходе</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 rounded-full bg-tree-danger"></div>
            <span>Критические</span>
          </div>
        </div>
      </Card>

      {/* Mock Map Points */}
      {mockMapPoints.map((point, index) => (
        <Button
          key={point.id}
          size="icon"
          variant="secondary"
          className={`absolute w-8 h-8 rounded-full transform -translate-x-1/2 -translate-y-1/2 ${
            point.type === 'tree' && point.status === 'healthy' ? 'bg-tree-healthy text-white' :
            point.type === 'tree' && point.status === 'warning' ? 'bg-tree-warning text-white' :
            point.type === 'tree' && point.status === 'danger' ? 'bg-tree-danger text-white' :
            point.type === 'problem' ? 'bg-tree-danger text-white' :
            'bg-tree-info text-white'
          }`}
          style={{ 
            left: `${25 + index * 15}%`, 
            top: `${30 + index * 12}%` 
          }}
          onClick={() => handlePointClick(point)}
          data-testid={`button-map-point-${point.id}`}
        >
          {point.type === 'tree' ? <MapPin className="w-4 h-4" /> : 
           point.type === 'problem' ? <AlertTriangle className="w-4 h-4" /> :
           <MapPin className="w-4 h-4" />}
        </Button>
      ))}

      {/* Point Details Dialog */}
      <Dialog open={!!selectedPoint} onOpenChange={() => setSelectedPoint(null)}>
        <DialogContent data-testid="dialog-map-point-details">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <MapPin className="w-5 h-5" />
              Tree Details
            </DialogTitle>
          </DialogHeader>
          
          {selectedPoint && (
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Location</p>
                <p className="font-medium" data-testid="text-point-address">{selectedPoint.address}</p>
              </div>
              
              {selectedPoint.species && (
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Species</p>
                  <p className="font-medium" data-testid="text-point-species">{selectedPoint.species}</p>
                </div>
              )}
              
              {selectedPoint.status && (
                <div>
                  <p className="text-sm text-muted-foreground mb-2">Status</p>
                  <TreeStatusBadge status={selectedPoint.status} />
                </div>
              )}
              
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" data-testid="button-point-photo">
                  <Camera className="w-4 h-4 mr-2" />
                  Add Photo
                </Button>
                <Button size="sm" data-testid="button-point-details">
                  View Details
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}