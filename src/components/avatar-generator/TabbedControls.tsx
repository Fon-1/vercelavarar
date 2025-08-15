/* eslint-disable react-dom/no-missing-button-type */
import type { TextElementData } from "./TextElement";
import { memo } from "react";
import ImageControls from "./ImageControls";
import TextControls from "./TextControls";

type TabType = "image" | "text";

type TabbedControlsProps = {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  imageScale: number;
  imageRotation: number;
  imageFlip: boolean;
  textElements: TextElementData[];
  selectedTextId: string | null;
  onScaleChange: (scale: number) => void;
  onRotationChange: (rotation: number) => void;
  onFlipChange: (flip: boolean) => void;
  onResetScale: () => void;
  onResetRotation: () => void;
  onAddText: () => void;
  onSelectText: (textId: string) => void;
  onDeleteText: (textId: string) => void;
  onUpdateText: (id: string, updates: Partial<TextElementData>) => void;
};

const TabbedControls = memo(
  ({
    activeTab,
    onTabChange,
    imageScale,
    imageRotation,
    imageFlip,
    textElements,
    selectedTextId,
    onScaleChange,
    onRotationChange,
    onFlipChange,
    onResetScale,
    onResetRotation,
    onAddText,
    onSelectText,
    onDeleteText,
    onUpdateText,
  }: TabbedControlsProps) => {
    return (
      <div className="bg-white/10 backdrop-blur-sm rounded-xl shadow-xl overflow-hidden border border-white/20">
        {/* Tab Navigation */}
        <div className="flex border-b border-white/20">
          <button
            onClick={() => onTabChange("image")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-300 ${
              activeTab === "image"
                ? "text-[#858e36] border-b-2 border-[#858e36] bg-white/20"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
          >
            <i className="fal fa-image mr-3 text-lg"></i>
            Điều chỉnh ảnh
          </button>
          <button
            onClick={() => onTabChange("text")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-all duration-300 ${
              activeTab === "text"
                ? "text-[#858e36] border-b-2 border-[#858e36] bg-white/20"
                : "text-white/70 hover:text-white hover:bg-white/10"
            }`}
          >
            <i className="fal fa-font mr-3 text-lg"></i>
            Thêm văn bản
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-8">
          {activeTab === "image" && (
            <ImageControls
              imageScale={imageScale}
              imageRotation={imageRotation}
              imageFlip={imageFlip}
              onScaleChange={onScaleChange}
              onRotationChange={onRotationChange}
              onFlipChange={onFlipChange}
              onResetScale={onResetScale}
              onResetRotation={onResetRotation}
            />
          )}
          {activeTab === "text" && (
            <TextControls
              textElements={textElements}
              selectedTextId={selectedTextId}
              onAddText={onAddText}
              onSelectText={onSelectText}
              onDeleteText={onDeleteText}
              onUpdateText={onUpdateText}
            />
          )}
        </div>
      </div>
    );
  }
);

TabbedControls.displayName = "TabbedControls";

export default TabbedControls;
