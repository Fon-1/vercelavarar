import { memo } from "react";

interface ImageControlsProps {
  imageScale: number;
  imageRotation: number;
  imageFlip: boolean;
  onScaleChange: (scale: number) => void;
  onRotationChange: (rotation: number) => void;
  onFlipChange: (flip: boolean) => void;
  onResetScale: () => void;
  onResetRotation: () => void;
}

const ImageControls = memo(
  ({
    imageScale,
    imageRotation,
    imageFlip,
    onScaleChange,
    onRotationChange,
    onFlipChange,
    onResetScale,
    onResetRotation,
  }: ImageControlsProps) => {
    return (
      <div className="space-y-6">
        {/* Scale Control */}
        <div>
          <label className="block text-sm font-medium text-white mb-3 flex items-center gap-3">
            <i className="fal fa-search-plus text-[#858e36] text-lg"></i>
            Thu phóng: {Math.round(imageScale * 100)}%
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={imageScale}
            onChange={(e) => onScaleChange(Number.parseFloat(e.target.value))}
            className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer slider-custom"
          />
        </div>

        {/* Rotation Control */}
        <div>
          <label className="block text-sm font-medium text-white mb-3 flex items-center gap-3">
            <i className="fal fa-arrow-right text-[#858e36] text-lg"></i>
            Xoay: {imageRotation}°
          </label>
          <input
            type="range"
            min="-180"
            max="180"
            step="1"
            value={imageRotation}
            onChange={(e) =>
              onRotationChange(Number.parseInt(e.target.value, 10))
            }
            className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer slider-custom"
          />
        </div>

        {/* Flip Control */}
        <div>
          <label className="block text-sm font-medium text-white mb-3 flex items-center gap-3">
            <i className="fal fa-arrows-alt-h text-[#858e36] text-lg"></i>
            Lật ngang
          </label>
          <button
            onClick={() => onFlipChange(!imageFlip)}
            className={`px-6 py-3 rounded-lg font-medium ${
              imageFlip
                ? "bg-[#858e36] text-white shadow-lg"
                : "bg-white/20 text-white hover:bg-white/30 border border-white/30"
            }`}
          >
            <i className="fal fa-font text-lg"></i>
          </button>
        </div>

        {/* Reset Controls */}
        <div className="flex gap-3 pt-4">
          <button
            onClick={onResetScale}
            className="flex-1 px-4 py-3 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-3 border border-white/30 hover:border-white/50 font-medium"
          >
            <i className="fal fa-search-minus text-lg"></i>
            Reset thu phóng
          </button>
          <button
            onClick={onResetRotation}
            className="flex-1 px-4 py-3 bg-white/20 text-white rounded-lg hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-3 border border-white/30 hover:border-white/50 font-medium"
          >
            <i className="fal fa-arrow-left text-lg"></i>
            Reset xoay
          </button>
        </div>

        {/* Custom Slider Styling */}
        <style jsx>{`
          .slider-custom::-webkit-slider-thumb {
            appearance: none;
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #858e36;
            cursor: pointer;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          }
          .slider-custom::-moz-range-thumb {
            height: 20px;
            width: 20px;
            border-radius: 50%;
            background: #858e36;
            cursor: pointer;
            border: none;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
          }
        `}</style>
      </div>
    );
  }
);

ImageControls.displayName = "ImageControls";

export default ImageControls;
