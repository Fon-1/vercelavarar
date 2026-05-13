"use client";
/* eslint-disable style/multiline-ternary */
/* eslint-disable @next/next/no-img-element */
import type { TextElementData } from "./TextElement";
import { memo } from "react";
import TextElement from "./TextElement";

type ImagePreviewProps = {
  uploadedImage: string | null;
  imageScale: number;
  imageRotation: number;
  imageFlip: boolean;
  imagePosition: { x: number; y: number };
  textElements: TextElementData[];
  selectedTextId?: string | null;
  disabled?: boolean;
  onMouseDown?: (e: React.MouseEvent) => void;
  onMouseMove?: (e: React.MouseEvent) => void;
  onMouseUp?: () => void;
  onTouchStart?: (e: React.TouchEvent) => void;
  onTouchMove?: (e: React.TouchEvent) => void;
  onTouchEnd?: () => void;
  onTextMouseDown?: (e: React.MouseEvent, textId: string) => void;
  onTextDoubleClick?: (textId: string) => void;
  onTextEdit?: (textId: string) => void;
  onTextUpdate?: (data: any) => void;
  onTextDelete?: (textId: string) => void;
  avatarInfo: any;
  locale: string;
};

const emptyPreviewCopy = {
  en: {
    title: "No photo yet",
    description: (
      <>
        Drag and drop or select a photo
        <br />
        to get started
      </>
    ),
  },
  vi: {
    title: "Chưa có ảnh",
    description: (
      <>
        Kéo thả hoặc chọn ảnh
        <br />
        để bắt đầu
      </>
    ),
  },
};

const ImagePreview = memo(
  ({
    ref,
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
    onTextDoubleClick,
    onTextEdit,
    onTextUpdate,
    onTextDelete,
    disabled,
    locale,
  }: ImagePreviewProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
    const emptyCopy =
      emptyPreviewCopy[locale as keyof typeof emptyPreviewCopy] ??
      emptyPreviewCopy.vi;

    return (
      <div
        ref={ref}
        className="relative w-full h-full"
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
            <div className="bg-primary/10 w-14 h-14 flex items-center justify-center   p-3 rounded-[4px] border border-primary/20 mb-4">
              <i className="fal fa-image   text-primary"></i>
            </div>
            <p className="text-sm font-bold text-primary">{emptyCopy.title}</p>
            <p className="text-sm text-primary text-center mt-2">
              {emptyCopy.description}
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
            onDoubleClick={onTextDoubleClick}
            onEdit={onTextEdit}
            onUpdate={onTextUpdate}
            onDelete={onTextDelete}
            disabled={disabled}
          />
        ))}

        <img
          src="/assets/images/backgravatar.png"
          alt="Avatar Frame"
          className="absolute inset-0 w-full h-full object-cover md:object-contain z-10 pointer-events-none drop-shadow-2xl"
          style={{ pointerEvents: "none" }}
        />

        {/* Preview Border Glow Effect */}
        <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20 pointer-events-none"></div>
      </div>
    );
  }
);

ImagePreview.displayName = "ImagePreview";

export default ImagePreview;
