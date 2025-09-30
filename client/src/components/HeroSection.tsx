import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Camera, Map, Trophy, Leaf, Search, Shield } from "lucide-react";
import heroImage from "@assets/stock_images/moscow_park_with_tre_62b9cfc3.jpg";

// Основной hero-блок с фото
export function HeroMain() {
  return (
    <div className="relative h-[400px] md:h-[500px] overflow-hidden rounded-lg">
      <img 
        src={heroImage} 
        alt="Московский парк с деревьями"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30" />
      
      {/* Hero Content */}
      <div className="absolute inset-0 flex items-center justify-center text-center text-white">
        <div className="max-w-2xl px-4 w-full">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3 md:mb-4" data-testid="text-hero-title">
            Помогите городу стать зеленее
          </h1>
          <p className="text-base md:text-lg lg:text-xl mb-6 md:mb-8 text-white/90" data-testid="text-hero-subtitle">
            Загружайте фото деревьев, получайте советы ИИ и участвуйте в эко-челленджах
          </p>
          
          {/* Primary CTAs */}
          <div className="flex flex-col gap-3 justify-center max-w-md mx-auto">
            <Button size="lg" className="bg-primary hover:bg-tree-forest w-full" data-testid="button-upload-photo">
              <Camera className="w-5 h-5 mr-2" />
              Загрузить фото дерева
            </Button>
            <div className="flex gap-3">
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 flex-1" data-testid="button-open-map">
                <Map className="w-5 h-5 mr-2" />
                Карту
              </Button>
              <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20 flex-1" data-testid="button-join-challenges">
                <Trophy className="w-5 h-5 mr-2" />
                Челленджи
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Остальные секции героя
export function HeroFeatures() {
  return (
    <div>
      {/* Feature Cards */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 hover-elevate" data-testid="card-feature-ai">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
              <Camera className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-lg font-semibold ml-4">ИИ-анализ деревьев</h3>
          </div>
          <p className="text-muted-foreground">
            Мгновенная идентификация видов и оценка состояния с помощью передовых технологий ИИ
          </p>
        </Card>

        <Card className="p-6 hover-elevate" data-testid="card-feature-map">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-lg bg-tree-info/10 flex items-center justify-center">
              <Map className="w-6 h-6 text-tree-info" />
            </div>
            <h3 className="text-lg font-semibold ml-4">Интерактивная карта</h3>
          </div>
          <p className="text-muted-foreground">
            Исследуйте расположение деревьев, проблемные зоны и рекомендованные места посадки
          </p>
        </Card>

        <Card className="p-6 hover-elevate" data-testid="card-feature-gamification">
          <div className="flex items-center mb-4">
            <div className="w-12 h-12 rounded-lg bg-tree-warning/10 flex items-center justify-center">
              <Trophy className="w-6 h-6 text-tree-warning" />
            </div>
            <h3 className="text-lg font-semibold ml-4">Эко-челленджи</h3>
          </div>
          <p className="text-muted-foreground">
            Зарабатывайте значки и соревнуйтесь с другими горожанами в экологических вызовах
          </p>
        </Card>
      </div>

      {/* How It Works Section */}
      <div className="mt-16">
        <h2 className="text-2xl font-bold text-center mb-8" data-testid="text-how-it-works">Как это работает</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">1</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Загрузите фото</h3>
            <p className="text-muted-foreground">Сделайте фото любого дерева в вашем городе</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">2</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Получите анализ ИИ</h3>
            <p className="text-muted-foreground">Получите идентификацию видов и оценку состояния здоровья</p>
          </div>
          
          <div className="text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <span className="text-2xl font-bold text-primary">3</span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Действуйте</h3>
            <p className="text-muted-foreground">Следуйте рекомендациям по уходу и зарабатывайте эко-очки</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Обратная совместимость - оригинальный компонент как композиция
export default function HeroSection() {
  return (
    <div className="relative space-y-8">
      <HeroMain />
      <HeroFeatures />
    </div>
  );
}