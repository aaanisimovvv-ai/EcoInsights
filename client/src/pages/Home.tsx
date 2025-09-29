import { HeroMain, HeroFeatures } from "@/components/HeroSection";
import HomepageChat from "@/components/HomepageChat";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Основной hero блок с фото */}
      <HeroMain />
      
      {/* TreeLLM Chat Section - сразу после главного блока */}
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-chat-section-title">
            Поговорите с TreeLLM
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Получите персональные советы от нашего ИИ-помощника или профессиональные рекомендации 
            от специализированной нейросети TreeLLM
          </p>
        </div>
        <HomepageChat />
      </div>
      
      {/* Карточки функций и "Как это работает" */}
      <HeroFeatures />
    </div>
  );
}