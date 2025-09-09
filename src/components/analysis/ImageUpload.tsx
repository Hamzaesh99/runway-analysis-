import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { LoadingSpinner } from "@/components/ui/loading-spinner";
import { Upload, Image, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  onImageSelect: (file: File) => void;
  isAnalyzing: boolean;
  selectedImage: File | null;
  onClear: () => void;
}

export function ImageUpload({ onImageSelect, isAnalyzing, selectedImage, onClear }: ImageUploadProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      if (file.type.startsWith('image/')) {
        onImageSelect(file);
      }
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      onImageSelect(files[0]);
    }
  };

  const openFileDialog = () => {
    fileInputRef.current?.click();
  };

  return (
    <Card className="border-dashed border-2 hover:border-primary/50 transition-smooth">
      <CardContent className="p-6">
        {selectedImage ? (
          <div className="space-y-4">
            <div className="relative">
              <img
                src={URL.createObjectURL(selectedImage)}
                alt="Selected"
                className="w-full h-64 object-cover rounded-lg border"
              />
              {!isAnalyzing && (
                <Button
                  variant="destructive"
                  size="sm"
                  className="absolute top-2 right-2"
                  onClick={onClear}
                >
                  <X className="w-4 h-4" />
                </Button>
              )}
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                اسم الملف: {selectedImage.name}
              </p>
              <p className="text-xs text-muted-foreground">
                الحجم: {(selectedImage.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        ) : (
          <div
            className={cn(
              "border-2 border-dashed rounded-lg p-8 text-center transition-smooth cursor-pointer",
              isDragOver ? "border-primary bg-primary/5" : "border-muted-foreground/25",
              "hover:border-primary/50 hover:bg-primary/5"
            )}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={openFileDialog}
          >
            <div className="space-y-4">
              <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow">
                {isAnalyzing ? (
                  <LoadingSpinner size="lg" className="text-primary-foreground" />
                ) : (
                  <Upload className="w-8 h-8 text-primary-foreground" />
                )}
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-2">
                  رفع صورة البلاطة للتحليل
                </h3>
                <p className="text-muted-foreground mb-4">
                  اسحب وأفلت الصورة هنا أو انقر للاختيار
                </p>
                
                <Button 
                  variant="outline" 
                  className="hover:bg-primary/5 transition-smooth"
                  disabled={isAnalyzing}
                >
                  <Image className="w-4 h-4 mr-2" />
                  اختيار صورة
                </Button>
              </div>
              
              <p className="text-xs text-muted-foreground">
                يدعم: JPG, PNG, WEBP (حتى 10MB)
              </p>
            </div>
          </div>
        )}

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </CardContent>
    </Card>
  );
}