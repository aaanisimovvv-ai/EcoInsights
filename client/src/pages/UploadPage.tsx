import PhotoUploadFlow from "@/components/PhotoUploadFlow";

export default function UploadPage() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-2xl font-bold mb-2">AI Tree Analysis</h1>
        <p className="text-muted-foreground">
          Upload a photo to get instant species identification and health assessment
        </p>
      </div>
      <PhotoUploadFlow />
    </div>
  );
}