import PhotoUploadFlow from "@/components/PhotoUploadFlow";

export default function UploadPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">ИИ-анализ деревьев</h1>
        <p className="text-muted-foreground">
          Загрузите фото для мгновенной идентификации видов и оценки состояния здоровья
        </p>
      </div>
      <PhotoUploadFlow />
    </div>
  );
}