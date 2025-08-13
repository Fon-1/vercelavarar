import { memo, forwardRef } from "react";

interface ImageUploadProps {
  isDragOver: boolean;
  onDragOver: (e: React.DragEvent) => void;
  onDrop: (e: React.DragEvent) => void;
  onDragLeave: (e: React.DragEvent) => void;
  onFileSelect: () => void;
}

const ImageUpload = memo(
  forwardRef<HTMLDivElement, ImageUploadProps>(
    ({ isDragOver, onDragOver, onDrop, onDragLeave, onFileSelect }, ref) => {
      return (
        <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl shadow-xl border border-white/20">
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-3 text-white">
            <i className="fal fa-cloud-upload-alt text-[#858e36] text-2xl"></i>
            Tải ảnh lên
          </h3>
          <div
            ref={ref}
            className={`border-2 border-dashed rounded-xl p-10 text-center transition-all duration-300 ${
              isDragOver
                ? "border-[#858e36] bg-[#858e36]/20 backdrop-blur-sm"
                : "border-white/30 hover:border-white/50"
            }`}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onDragLeave={onDragLeave}
          >
            <i className="fal fa-cloud-upload-alt text-6xl text-white/60 mx-auto mb-6"></i>
            <p className="text-white/80 text-lg mb-4">
              Kéo thả ảnh vào đây hoặc{" "}
              <span className="text-[#858e36] font-semibold">chọn file</span>
            </p>
            <button
              onClick={onFileSelect}
              className="mt-6 px-8 py-4 bg-[#858e36] text-white rounded-lg hover:bg-[#6b7a2b] transition-all duration-300 flex items-center gap-3 mx-auto font-medium shadow-lg hover:shadow-xl"
            >
              <i className="fal fa-folder-open text-lg"></i>
              Chọn ảnh
            </button>
          </div>
        </div>
      );
    }
  )
);

ImageUpload.displayName = "ImageUpload";

export default ImageUpload;
