import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Upload, X, Image } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface FileUploadProps {
  onUpload: (file: File) => Promise<{ success: boolean; data: { url: string; fileName: string } }>;
  onFileUploaded?: (url: string) => void;
  accept?: string;
  maxSize?: number;
  currentImage?: string;
  placeholder?: string;
  recommendedSize?: string;
}

export const FileUpload = ({
  onUpload,
  onFileUploaded,
  accept = "image/*",
  maxSize = 10 * 1024 * 1024, // 10MB
  currentImage,
  placeholder = "No file chosen",
  recommendedSize
}: FileUploadProps) => {
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(currentImage || null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log('File selected, starting upload process');
    const file = event.target.files?.[0];
    if (!file) {
      console.log('No file selected');
      return;
    }

    console.log('Selected file:', file.name, file.size, file.type);

    if (file.size > maxSize) {
      toast({
        title: "File too large",
        description: `File size must be less than ${Math.round(maxSize / 1024 / 1024)}MB`,
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      const result = await onUpload(file);
      if (result.success) {
        setPreview(result.data.url);
        onFileUploaded?.(result.data.url);
        toast({
          title: "Upload successful",
          description: "File has been uploaded successfully",
        });
      }
    } catch (error: any) {
      console.error('Upload error:', error);
      toast({
        title: "Upload failed",
        description: error?.message || "Failed to upload file. Please try again.",
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleRemove = () => {
    setPreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-4">
        <div className="flex-1">
          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            onChange={handleFileSelect}
            className="hidden"
            disabled={uploading}
          />
          
          <div className="flex items-center gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                console.log('Upload button clicked');
                fileInputRef.current?.click();
              }}
              disabled={uploading}
              className="glass-card"
            >
              <Upload className="w-4 h-4 mr-2" />
              {uploading ? "Uploading..." : "Choose File"}
            </Button>
            
            <span className="text-sm text-muted-foreground">
              {preview ? "" : placeholder}
            </span>
          </div>
        </div>

        {preview && false && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleRemove}
            className="text-red-400 hover:text-red-300"
          >
            <X className="w-4 h-4" />
          </Button>
        )}
      </div>

      {recommendedSize && (
        <p className="text-xs text-muted-foreground">
          Recommended: {recommendedSize}
        </p>
      )}

      {preview && (
        <div className="hidden">
          <div className="relative w-32 h-16 glass-card p-2 rounded-lg">
            <img
              src={preview}
              alt="Preview"
              className="w-full h-full object-contain rounded"
            />
          </div>
        </div>
      )}
    </div>
  );
};