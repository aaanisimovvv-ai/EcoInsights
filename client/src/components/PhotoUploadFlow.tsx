import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Upload, Camera, CheckCircle, Loader2, Info, Lightbulb, ArrowRight } from "lucide-react";
import TreeStatusBadge from "./TreeStatusBadge";
import aiAnalysisImage from "@assets/generated_images/AI_camera_analysis_icon_468cee7f.png";

type UploadStep = "upload" | "analyzing" | "results";

interface AnalysisResult {
  species: string;
  confidence: number;
  status: "healthy" | "warning" | "danger";
  recommendations: string[];
  facts: string[];
}

const mockAnalysisResult: AnalysisResult = {
  species: "Red Oak (Quercus rubra)",
  confidence: 94,
  status: "warning",
  recommendations: [
    "Schedule professional pruning for dead branches",
    "Apply organic fertilizer in early spring",
    "Monitor for signs of oak wilt disease"
  ],
  facts: [
    "Red oaks can live up to 300 years",
    "They provide habitat for over 500 species of moths and butterflies",
    "A mature oak tree produces about 10,000 acorns per year"
  ]
}; //todo: remove mock functionality

export default function PhotoUploadFlow() {
  const [currentStep, setCurrentStep] = useState<UploadStep>("upload");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const handleFileSelect = (file: File) => {
    setSelectedFile(file);
    console.log("File selected:", file.name);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    const files = Array.from(e.dataTransfer.files);
    if (files[0] && files[0].type.startsWith('image/')) {
      handleFileSelect(files[0]);
    }
  };

  const handleStartAnalysis = () => {
    if (!selectedFile) return;
    
    setCurrentStep("analyzing");
    setUploadProgress(0);
    
    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setCurrentStep("results"), 1000);
          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  const handleRetry = () => {
    setCurrentStep("upload");
    setSelectedFile(null);
    setUploadProgress(0);
  };

  if (currentStep === "upload") {
    return (
      <Card className="p-8 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <h2 className="text-2xl font-bold mb-2" data-testid="text-upload-title">Upload Tree Photo</h2>
          <p className="text-muted-foreground">Get AI-powered species identification and health assessment</p>
        </div>

        {/* Upload Area */}
        <div
          className={`relative border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
            dragActive ? "border-primary bg-primary/5" : "border-muted-foreground/25"
          }`}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          data-testid="area-file-drop"
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <Upload className="w-8 h-8 text-primary" />
            </div>
            
            {selectedFile ? (
              <div className="text-center">
                <p className="font-medium text-foreground" data-testid="text-selected-file">
                  {selectedFile.name}
                </p>
                <p className="text-sm text-muted-foreground">
                  {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                </p>
              </div>
            ) : (
              <div>
                <p className="text-lg font-medium mb-2">Drag and drop your photo here</p>
                <p className="text-muted-foreground mb-4">or</p>
              </div>
            )}
            
            <input
              type="file"
              accept="image/*"
              className="hidden"
              id="file-input"
              onChange={(e) => e.target.files?.[0] && handleFileSelect(e.target.files[0])}
            />
            <label htmlFor="file-input">
              <Button variant="outline" className="cursor-pointer" data-testid="button-select-file">
                <Camera className="w-4 h-4 mr-2" />
                Choose File
              </Button>
            </label>
          </div>
        </div>

        {/* Photo Tips */}
        <Alert className="mt-6">
          <Info className="h-4 w-4" />
          <AlertDescription>
            <strong>Photo tips:</strong> Take a clear photo from 3-6 feet away, include leaves and bark if possible, 
            avoid shadows and ensure good lighting.
          </AlertDescription>
        </Alert>

        {/* Action Button */}
        {selectedFile && (
          <div className="flex justify-center mt-6">
            <Button 
              size="lg" 
              onClick={handleStartAnalysis}
              data-testid="button-start-analysis"
            >
              Analyze Tree
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        )}
      </Card>
    );
  }

  if (currentStep === "analyzing") {
    return (
      <Card className="p-8 max-w-2xl mx-auto text-center">
        <div className="mb-6">
          <img 
            src={aiAnalysisImage}
            alt="AI Analysis"
            className="w-24 h-24 mx-auto mb-4"
          />
          <h2 className="text-2xl font-bold mb-2" data-testid="text-analyzing-title">Analyzing Your Tree</h2>
          <p className="text-muted-foreground">Our AI is identifying the species and assessing health...</p>
        </div>

        {/* Progress */}
        <div className="mb-8">
          <Progress value={uploadProgress} className="mb-4" />
          <div className="flex items-center justify-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span className="text-sm text-muted-foreground">
              {uploadProgress < 50 ? "Processing image..." : 
               uploadProgress < 80 ? "Identifying species..." : 
               "Generating recommendations..."}
            </span>
          </div>
        </div>

        {/* Tree Facts */}
        <div className="text-left">
          <h3 className="font-semibold mb-3 text-center">Did You Know?</h3>
          <div className="space-y-2">
            {mockAnalysisResult.facts.map((fact, index) => (
              <div key={index} className="flex items-start gap-3" data-testid={`text-fact-${index}`}>
                <Lightbulb className="w-4 h-4 text-tree-warning mt-0.5 flex-shrink-0" />
                <p className="text-sm">{fact}</p>
              </div>
            ))}
          </div>
        </div>
      </Card>
    );
  }

  if (currentStep === "results") {
    return (
      <Card className="p-8 max-w-2xl mx-auto">
        <div className="text-center mb-6">
          <div className="w-16 h-16 rounded-full bg-tree-healthy/10 flex items-center justify-center mx-auto mb-4">
            <CheckCircle className="w-8 h-8 text-tree-healthy" />
          </div>
          <h2 className="text-2xl font-bold mb-2" data-testid="text-results-title">Analysis Complete</h2>
        </div>

        {/* Results Card */}
        <div className="bg-muted/30 rounded-lg p-6 mb-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h3 className="text-lg font-semibold mb-1" data-testid="text-species">
                {mockAnalysisResult.species}
              </h3>
              <p className="text-sm text-muted-foreground">
                Confidence: {mockAnalysisResult.confidence}%
              </p>
            </div>
            <TreeStatusBadge status={mockAnalysisResult.status} />
          </div>
          
          <div className="text-sm">
            <Badge variant="outline" className="mb-2">
              Analysis by TreeLLM AI
            </Badge>
          </div>
        </div>

        {/* Recommendations */}
        <div className="mb-6">
          <h3 className="font-semibold mb-3">What's Next?</h3>
          <div className="space-y-2">
            {mockAnalysisResult.recommendations.map((rec, index) => (
              <div key={index} className="flex items-start gap-3" data-testid={`text-recommendation-${index}`}>
                <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                <p className="text-sm">{rec}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3">
          <Button className="flex-1" data-testid="button-save-to-map">
            Save to Map
          </Button>
          <Button variant="outline" className="flex-1" data-testid="button-share-results">
            Share Results
          </Button>
          <Button variant="outline" onClick={handleRetry} data-testid="button-analyze-another">
            Analyze Another
          </Button>
        </div>
      </Card>
    );
  }

  return null;
}