"use client";

import type { TextElementData } from "./TextElement";
import { Button } from "antd";
import { memo, useCallback, useRef, useState } from "react";
import { exportAvatarImage } from "@/utils/ImageExport";
import ImagePreview from "./ImagePreview";
import ImageUpload from "./ImageUpload";
import ShareDialog from "./ShareDialog";
import TabbedControls from "./TabbedControls";
import TextEditor from "./TextEditor";

type AvatarGeneratorProps = {
  avatar: any;
  avatarInfo: any;
  locale: string;
};

const headerInfo = {
  en: {
    title: "BRANDED LIVING",
    subtitle: "by Masterise Homes",
    description:
      "Let your avatar express a branded living statement, defining your standard and lifestyle.",
  },
  vi: {
    title: "BRANDED LIVING",
    subtitle: "by Masterise Homes",
    description:
      "Hãy để avatar của bạn thể hiện tuyên ngôn sống hàng hiệu, khẳng định đẳng cấp và phong cách Branded Living.",
  },
};

const AvatarGenerator = memo(({ avatar, avatarInfo, locale }: AvatarGeneratorProps) => {
  const header = headerInfo[locale as keyof typeof headerInfo] ?? headerInfo.vi;

  const [isSharing, setIsSharing] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [imageScale, setImageScale] = useState(1);
  const [imageRotation, setImageRotation] = useState(0);
  const [imageFlip, setImageFlip] = useState(false);
  const [imagePosition, setImagePosition] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [isDragOver, setIsDragOver] = useState(false);
  const [textElements, setTextElements] = useState<TextElementData[]>([]);
  const [selectedTextId, setSelectedTextId] = useState<string | null>(null);
  const [isTextEditing, setIsTextEditing] = useState(false);
  const [editingText, setEditingText] = useState("");
  const [activeTab, setActiveTab] = useState<"image" | "text">("image");
  const [showShareDialog, setShowShareDialog] = useState(false);
  const [shareImageData, setShareImageData] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const dropRef = useRef<HTMLDivElement>(null);

  // console.log(updateAvatar, "updateAvatar");

  const handleFileUpload = useCallback((file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      setUploadedImage(e.target?.result as string);
      setImagePosition({ x: 0, y: 0 });
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileUpload(file);
      }
    },
    [handleFileUpload]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragOver(false);
      const file = e.dataTransfer.files[0];
      if (file && file.type.startsWith("image/")) {
        handleFileUpload(file);
      }
    },
    [handleFileUpload]
  );

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      setIsDragging(true);
      setDragStart({
        x: e.clientX - imagePosition.x,
        y: e.clientY - imagePosition.y,
      });
    },
    [imagePosition.x, imagePosition.y]
  );

  const handleMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (isDragging) {
        setImagePosition({
          x: e.clientX - dragStart.x,
          y: e.clientY - dragStart.y,
        });
      }
    },
    [isDragging, dragStart.x, dragStart.y]
  );

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = useCallback(
    (e: React.TouchEvent) => {
      const touch = e.touches[0];
      if (touch) {
        setIsDragging(true);
        setDragStart({
          x: touch.clientX - imagePosition.x,
          y: touch.clientY - imagePosition.y,
        });
      }
    },
    [imagePosition.x, imagePosition.y]
  );

  const handleTouchMove = useCallback(
    (e: React.TouchEvent) => {
      if (isDragging) {
        const touch = e.touches[0];
        if (touch) {
          setImagePosition({
            x: touch.clientX - dragStart.x,
            y: touch.clientY - dragStart.y,
          });
        }
      }
    },
    [isDragging, dragStart.x, dragStart.y]
  );

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  const resetImage = useCallback(() => {
    setUploadedImage(null);
    setImageScale(1);
    setImageRotation(0);
    setImageFlip(false);
    setImagePosition({ x: 0, y: 0 });
    setTextElements([]);
    setSelectedTextId(null);
    setIsTextEditing(false);
    setEditingText("");
  }, []);

  const addTextElement = useCallback((data: any) => {
    const newText: TextElementData = {
      id: Date.now().toString(),
      text: "Văn bản mới",
      x: 100,
      y: 100,
      fontSize: 24,
      fontFamily: "Arial",
      fontWeight: "normal",
      fontStyle: "normal",
      textDecoration: "none",
      textAlign: "center",
      letterSpacing: 0,
      lineHeight: 1.2,
      color: "#000000",
      backgroundColor: "transparent",
      shadowColor: "transparent",
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      rotation: 0,
      ...data,
    };
    setTextElements((prev) => [...prev, newText]);
    setSelectedTextId(newText.id);
    // setEditingText(newText.text);
    // setIsTextEditing(true);
  }, []);

  const updateTextElement = useCallback(
    (id: string, updates: Partial<TextElementData>) => {
      setTextElements((prev) =>
        prev.map((text) => (text.id === id ? { ...text, ...updates } : text))
      );
    },
    []
  );

  const deleteTextElement = useCallback((id: string) => {
    setTextElements((prev) => prev.filter((text) => text.id !== id));
    setSelectedTextId(null);
    setIsTextEditing(false);
  }, []);

  const handleTextDragStart = useCallback(
    (e: React.MouseEvent, textId: string) => {
      e.stopPropagation();
      if (selectedTextId !== textId) {
        setSelectedTextId(textId);
      }
    },
    [selectedTextId]
  );

  const startTextEditing = useCallback(
    (textId: string) => {
      const textElement = textElements.find((t) => t.id === textId);
      if (textElement) {
        setSelectedTextId(textId);
        setEditingText(textElement.text);
        setIsTextEditing(true);
      }
    },
    [textElements]
  );

  const saveTextEdit = useCallback(() => {
    if (selectedTextId) {
      updateTextElement(selectedTextId, { text: editingText });
      setIsTextEditing(false);
    }
  }, [selectedTextId, editingText, updateTextElement]);

  const cancelTextEdit = useCallback(() => {
    setIsTextEditing(false);
    setSelectedTextId(null);
    setEditingText("");
  }, []);

  const downloadImage = useCallback(async () => {
    if (frameRef.current) {
      try {
        setSelectedTextId(null);
        setIsDownloading(true);
        const dataUrl = await exportAvatarImage(frameRef.current);
        const link = document.createElement("a");
        link.href = dataUrl;
        link.download = "avatar.png";
        link.click();
        setIsDownloading(false);
      } catch (error) {
        console.warn("Lỗi khi tải ảnh:", error);
      }
    }
  }, []);

  const openShareDialog = useCallback(async () => {
    setIsSharing(true);
    if (frameRef.current) {
      try {
        setSelectedTextId(null);
        const dataUrl = await exportAvatarImage(frameRef.current);
        setShareImageData(dataUrl);

        const res = await fetch("/api/upload", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            base64: dataUrl,
          }),
        });

        const data = await res.json();
        if (data.url) {
          setShareImageData(data.url as string);
        }
        setShowShareDialog(true);
      } catch (error) {
        console.warn("Lỗi khi tạo ảnh chia sẻ:", error);
      }
    }
    setIsSharing(false);
  }, []);

  const downloadFrame = useCallback(() => {
    const link = document.createElement("a");
    link.href = "/assets/images/frame.png";
    link.download = "cover-frame.png";
    link.click();
  }, []);

  const shareToSocial = useCallback(
    (channel: string) => {
      if (shareImageData) {
        const hashtags = [
          "#FandomYeuNuoc",
          "#TuHaoVietNam",
          "#80DepLam",
          "#MasteriseGroup",
          "#LifeatMasterise",
        ];
        const hashTagString = hashtags.length
          ? hashtags.map((h) => (h.startsWith("#") ? h : `#${h}`)).join(" ")
          : "";
        const text =
          `${header.description} 🏢✨ ${hashTagString}`.trim();

        // const id = shareImageData.split("/")?.pop()?.split(".")[0];
        // console.log("id :", id);
        // The page that has OG tags with your image
        const sharePageUrl = `${window.location.origin}/share?url=${shareImageData}`;
        console.log("sharePageUrl :", sharePageUrl);
        // const sharePageUrl = shareImageData;

        // Add hashtags (Twitter uses comma-separated, FB/LinkedIn ignore but safe to keep in text)

        let shareUrl = "";
        switch (channel.toLowerCase()) {
          case "facebook":
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
              sharePageUrl
            )}&text=${encodeURIComponent(text)}`;
            break;

          case "twitter":
            shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(
              text
            )}&url=${encodeURIComponent(sharePageUrl)}`;
            break;

          case "linkedin":
            shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(
              sharePageUrl
            )}&text=${encodeURIComponent(text)}`;
            break;

          default:
            if (navigator.share) {
              navigator.share({
                title: "Avatar của tôi",
                text,
                url: sharePageUrl,
              });
              return;
            }
            break;
        }

        if (shareUrl) {
          console.log("shareUrl :", shareUrl);
          window.open(shareUrl, "_blank", "width=600,height=400");
        }
      }
    },
    [shareImageData, header.description]
  );

  return (
    <div className="min-h-screen bg-[#876c47] py-8 font-svn-cera">
      {/* Header */}
      <div className="text-center mb-14">
        <div className="inline-block bg-white/10 backdrop-blur-sm text-white px-4 py-2.5 rounded-[4px]  text-sm  mb-6 uppercase mb-8">
          {avatarInfo?.title_page}
        </div>
        <div className="mx-auto mb-5 flex max-w-4xl flex-col items-center justify-center gap-2 text-white">
          <h1 className="text-[32px] font-bold leading-none tracking-normal md:text-[48px]">
            {header.title}
          </h1>
          <span className="text-lg font-medium leading-none tracking-normal md:text-[24px]">
            {header.subtitle}
          </span>
        </div>
        <div className="mx-auto mb-6 max-w-3xl px-4 text-center text-sm font-medium leading-[1.45] text-white md:text-base">
          {header.description}
        </div>
        <div className="flex justify-center items-center gap-8 text-white/80 hidden">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 flex-none bg-[#00DF38] border border-white rounded-full"></div>
            <span className="text-white text-base">
              {`${avatarInfo?.header?.created_item_title}:`}
            </span>
            <span className="text-white font-bold text-lg">
              {avatar[0]?.total_created}
            </span>
          </div>
        </div>
      </div>
      {/* Main Content - Two Column Layout */}
      <div className="container_frame mx-auto px-4">
        <div className="flex flex-col md:flex-row gap-20 mx-auto justify-center">
          <div className="flex flex-col">
            <div className="w-full md:w-[380px] h-[400px] md:h-[380px] rounded-[3.29px] bg-gradient-to-b from-[#F5F0E9] to-[#C3AD93] overflow-hidden shadow-2xl backdrop-blur-sm">
              <ImagePreview
                ref={frameRef}
                uploadedImage={uploadedImage}
                imageScale={imageScale}
                imageRotation={imageRotation}
                imageFlip={imageFlip}
                imagePosition={imagePosition}
                textElements={textElements}
                selectedTextId={selectedTextId}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onTextMouseDown={handleTextDragStart}
                onTextDoubleClick={startTextEditing}
                onTextEdit={startTextEditing}
                onTextDelete={deleteTextElement}
                onTextUpdate={(data) => {
                  setTextElements((prev) =>
                    prev.map((item) =>
                      item.id === data.id ? { ...item, ...data } : item
                    )
                  );
                }}
                avatarInfo={avatarInfo}
                locale={locale}
              />

              {/* Action buttons below preview */}
            </div>
            {uploadedImage && (
              <div className="flex gap-4 mt-8">
                <button
                  type="button"
                  onClick={resetImage}
                  className="px-5 h-11 text-xs md:text-sm cursor-pointer bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40 flex items-center gap-2 text-sm uppercase"
                >
                  <i className="fal fa-redo text-sm md:text-lg"></i>
                  Tạo lại
                </button>
                <Button
                  loading={isDownloading}
                  onClick={downloadImage}
                  className="px-5 h-11 text-xs md:text-sm bg-white cursor-pointer backdrop-blur-sm text-primary rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40 flex items-center gap-2 text-sm uppercase h-auto"
                >
                  <i className="fal fa-download text-sm md:text-lg"></i>
                  Tải ảnh về
                </Button>
                <Button
                  loading={isSharing}
                  onClick={openShareDialog}
                  className="px-5 h-11 text-xs md:text-sm cursor-pointer bg-white/10 backdrop-blur-sm text-white rounded-lg hover:bg-white/20 transition-all duration-300 border border-white/20 hover:border-white/40 flex items-center gap-2 text-sm uppercase h-auto"
                >
                  <i className="fal fa-share text-sm md:text-lg"></i>
                  Chia sẻ
                </Button>
              </div>
            )}
          </div>

          {/* Controls Section */}
          <div className="">
            {/* Upload Section - Only show when no image */}
            {!uploadedImage && (
              <ImageUpload
                ref={dropRef}
                isDragOver={isDragOver}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onDragLeave={handleDragLeave}
                onFileSelect={() => fileInputRef.current?.click()}
                avatarInfo={avatarInfo}
              />
            )}

            {/* Hidden file input */}
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {/* Tabbed Controls */}
            {uploadedImage && (
              <TabbedControls
                activeTab={activeTab}
                onTabChange={setActiveTab}
                imageScale={imageScale}
                imageRotation={imageRotation}
                imageFlip={imageFlip}
                textElements={textElements}
                selectedTextId={selectedTextId}
                onScaleChange={setImageScale}
                onRotationChange={setImageRotation}
                onFlipChange={setImageFlip}
                onResetScale={() => setImageScale(1)}
                onResetRotation={() => setImageRotation(0)}
                onAddText={addTextElement}
                onSelectText={setSelectedTextId}
                onDeleteText={deleteTextElement}
                onUpdateText={updateTextElement}
              />
            )}
          </div>
        </div>
      </div>
      {isTextEditing && (
        <TextEditor
          isOpen={isTextEditing}
          text={editingText}
          onTextChange={setEditingText}
          onSave={saveTextEdit}
          onCancel={cancelTextEdit}
        />
      )}
      {showShareDialog && (
        <ShareDialog
          isOpen={showShareDialog}
          imageData={shareImageData}
          onClose={() => setShowShareDialog(false)}
          onDownloadFrame={downloadFrame}
          onShareToSocial={shareToSocial}
        />
      )}
    </div>
  );
});

AvatarGenerator.displayName = "AvatarGenerator";

export default AvatarGenerator;
