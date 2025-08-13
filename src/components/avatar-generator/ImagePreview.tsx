import { forwardRef, memo } from "react";
import type { TextElementData } from "./TextElement";
import TextElement from "./TextElement";

type ImagePreviewProps = {
  uploadedImage: string | null;
  imageScale: number;
  imageRotation: number;
  imageFlip: boolean;
  imagePosition: { x: number; y: number };
  textElements: TextElementData[];
  selectedTextId: string | null;
  onMouseDown: (e: React.MouseEvent) => void;
  onMouseMove: (e: React.MouseEvent) => void;
  onMouseUp: () => void;
  onTouchStart: (e: React.TouchEvent) => void;
  onTouchMove: (e: React.TouchEvent) => void;
  onTouchEnd: () => void;
  onTextMouseDown: (e: React.MouseEvent, textId: string) => void;
  onTextMouseMove: (e: React.MouseEvent, textId: string) => void;
  onTextDoubleClick: (textId: string) => void;
  onTextEdit: (textId: string) => void;
  onTextDelete: (textId: string) => void;
};

const ImagePreview = memo(
  forwardRef<HTMLDivElement, ImagePreviewProps>(
    (
      {
        uploadedImage,
        imageScale,
        imageRotation,
        imageFlip,
        imagePosition,
        textElements,
        selectedTextId,
        onMouseDown,
        onMouseMove,
        onMouseUp,
        onTouchStart,
        onTouchMove,
        onTouchEnd,
        onTextMouseDown,
        onTextMouseMove,
        onTextDoubleClick,
        onTextEdit,
        onTextDelete,
      },
      ref
    ) => {
      return (
        <div
          ref={ref}
          className="relative w-[460px] h-[460px] bg-gradient-to-br from-white/10 to-white/5 rounded-2xl overflow-hidden border-2 border-dashed border-white/30 shadow-2xl backdrop-blur-sm"
        >
          {uploadedImage ? (
            <div
              className="absolute inset-0 w-full h-full cursor-move"
              onMouseDown={onMouseDown}
              onMouseMove={onMouseMove}
              onMouseUp={onMouseUp}
              onMouseLeave={onMouseUp}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
            >
              <img
                src={uploadedImage}
                alt="Uploaded"
                className="w-full h-full object-cover"
                style={{
                  transform: `translate(${imagePosition.x}px, ${imagePosition.y}px) scale(${imageScale}) rotate(${imageRotation}deg) scaleX(${imageFlip ? -1 : 1})`,
                  userSelect: "none",
                }}
                draggable={false}
              />
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-white/60">
              <div className="bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 mb-4">
                <i className="fal fa-image text-6xl text-white/40"></i>
              </div>
              <p className="text-lg font-medium">Chưa có ảnh</p>
              <p className="text-sm text-white/40 mt-2">
                Kéo thả hoặc chọn ảnh để bắt đầu
              </p>
            </div>
          )}

          {/* Text Elements Overlay */}
          {textElements.map((textElement) => (
            <TextElement
              key={textElement.id}
              textElement={textElement}
              isSelected={selectedTextId === textElement.id}
              onMouseDown={onTextMouseDown}
              onMouseMove={onTextMouseMove}
              onDoubleClick={onTextDoubleClick}
              onEdit={onTextEdit}
              onDelete={onTextDelete}
            />
          ))}

          <img
            src="/assets/images/frame.png"
            alt="Avatar Frame"
            className="absolute inset-0 w-full h-full object-contain z-10 pointer-events-none drop-shadow-2xl"
            style={{ pointerEvents: "none" }}
          />

          {/* Preview Border Glow Effect */}
          <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20 pointer-events-none"></div>
        </div>
      );
    }
  )
);

ImagePreview.displayName = "ImagePreview";

export default ImagePreview;
