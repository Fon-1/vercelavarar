import { memo } from "react";
import { TextElementData } from "./TextElement";

export const FONT_FAMILIES = [
  "Arial",
  "Google Sans",
  "Iwona",
  "streetsignsans",
  "Roboto",
  "Be Vietnam",
  "PQTRIQT",
  "vinasans",
  "Times New Roman",
  "Georgia",
  "Verdana",
  "Helvetica",
];

interface TextControlsProps {
  textElements: TextElementData[];
  selectedTextId: string | null;
  onAddText: () => void;
  onSelectText: (textId: string) => void;
  onDeleteText: (textId: string) => void;
  onUpdateText: (id: string, updates: Partial<TextElementData>) => void;
}

const TextControls = memo(
  ({
    textElements,
    selectedTextId,
    onAddText,
    onSelectText,
    onDeleteText,
    onUpdateText,
  }: TextControlsProps) => {
    const selectedText = textElements.find((t) => t.id === selectedTextId);

    return (
      <div className="space-y-6">
        <button
          onClick={onAddText}
          className="w-full px-6 py-4 bg-[#858e36] text-white rounded-lg hover:bg-[#6b7a2b] transition-all duration-300 flex items-center justify-center gap-3 font-medium shadow-lg hover:shadow-xl"
        >
          <i className="fal fa-plus text-lg"></i>
          Thêm văn bản mới
        </button>

        {/* Text Elements List */}
        {textElements.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-white/80">
              Văn bản đã thêm:
            </h4>
            {textElements.map((textElement) => (
              <div
                key={textElement.id}
                className={`p-4 border rounded-lg cursor-pointer transition-all duration-300 ${
                  selectedTextId === textElement.id
                    ? "border-[#858e36] bg-[#858e36]/20 backdrop-blur-sm"
                    : "border-white/30 hover:border-white/50 bg-white/5 hover:bg-white/10"
                }`}
                onClick={() => onSelectText(textElement.id)}
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm truncate text-white">
                    {textElement.text}
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDeleteText(textElement.id);
                    }}
                    className="text-red-400 hover:text-red-300 transition-colors"
                  >
                    <i className="fal fa-trash text-sm"></i>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Text Configuration Panel */}
        {selectedText && (
          <div className="border-t border-white/20 pt-6 mt-6">
            <h5 className="text-sm font-medium text-white mb-4">
              Cấu hình văn bản
            </h5>

            {/* Font Size & Family - Same Row */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-xs font-medium text-white/70 mb-2">
                  Cỡ chữ
                </label>
                <input
                  type="number"
                  min="8"
                  max="200"
                  value={selectedText.fontSize}
                  onChange={(e) =>
                    onUpdateText(selectedText.id, {
                      fontSize: Number.parseInt(e.target.value, 10),
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#858e36] bg-white/10 text-white placeholder-white/50"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-white/70 mb-2">
                  Font
                </label>
                <select
                  value={selectedText.fontFamily}
                  onChange={(e) =>
                    onUpdateText(selectedText.id, {
                      fontFamily: e.target.value,
                    })
                  }
                  className="w-full px-3 py-2 text-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#858e36] bg-white/10 text-white"
                >
                  {FONT_FAMILIES.map((font) => (
                    <option
                      key={font}
                      value={font}
                      style={{
                        fontFamily: font,
                        backgroundColor: "#876c47",
                      }}
                    >
                      {font}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Text Style Buttons */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-white/70 mb-2">
                Kiểu chữ
              </label>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    onUpdateText(selectedText.id, {
                      fontWeight:
                        selectedText.fontWeight === "bold" ? "normal" : "bold",
                    })
                  }
                  className={`px-4 py-2 text-sm rounded-lg transition-all duration-300 font-bold ${
                    selectedText.fontWeight === "bold"
                      ? "bg-[#858e36] text-white shadow-lg"
                      : "bg-white/20 text-white hover:bg-white/30 border border-white/30"
                  }`}
                >
                  B
                </button>
                <button
                  onClick={() =>
                    onUpdateText(selectedText.id, {
                      fontStyle:
                        selectedText.fontStyle === "italic"
                          ? "normal"
                          : "italic",
                    })
                  }
                  className={`px-4 py-2 text-sm rounded-lg transition-all duration-300 italic ${
                    selectedText.fontStyle === "italic"
                      ? "bg-[#858e36] text-white shadow-lg"
                      : "bg-white/20 text-white hover:bg-white/30 border border-white/30"
                  }`}
                >
                  I
                </button>
                <button
                  onClick={() =>
                    onUpdateText(selectedText.id, {
                      textDecoration:
                        selectedText.textDecoration === "underline"
                          ? "none"
                          : "underline",
                    })
                  }
                  className={`px-4 py-2 text-sm rounded-lg transition-all duration-300 underline ${
                    selectedText.textDecoration === "underline"
                      ? "bg-[#858e36] text-white shadow-lg"
                      : "bg-white/20 text-white hover:bg-white/30 border border-white/30"
                  }`}
                >
                  U
                </button>
              </div>
            </div>

            {/* Color Controls - Same Row */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-white/70 mb-2">
                Màu sắc
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/50 mb-1">
                    Chữ
                  </label>
                  <input
                    type="color"
                    value={selectedText.color}
                    onChange={(e) =>
                      onUpdateText(selectedText.id, {
                        color: e.target.value,
                      })
                    }
                    className="w-full h-10 border border-white/30 rounded-lg cursor-pointer bg-white/10"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">
                    Nền
                  </label>
                  <input
                    type="color"
                    value={
                      selectedText.backgroundColor === "transparent"
                        ? "#ffffff"
                        : selectedText.backgroundColor
                    }
                    onChange={(e) =>
                      onUpdateText(selectedText.id, {
                        backgroundColor:
                          e.target.value === "#ffffff"
                            ? "transparent"
                            : e.target.value,
                      })
                    }
                    className="w-full h-10 border border-white/30 rounded-lg cursor-pointer bg-white/10"
                  />
                </div>
              </div>
            </div>

            {/* Text Shadow Settings - Replaces Border */}
            <div className="mb-4">
              <label className="block text-xs font-medium text-white/70 mb-2">
                Hiệu ứng bóng đổ
              </label>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-white/50 mb-1">
                    Màu bóng
                  </label>
                  <input
                    type="color"
                    value={
                      selectedText.shadowColor === "transparent"
                        ? "#000000"
                        : selectedText.shadowColor
                    }
                    onChange={(e) =>
                      onUpdateText(selectedText.id, {
                        shadowColor:
                          e.target.value === "#000000"
                            ? "transparent"
                            : e.target.value,
                      })
                    }
                    className="w-full h-10 border border-white/30 rounded-lg cursor-pointer bg-white/10"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">
                    Độ mờ
                  </label>
                  <input
                    type="number"
                    min="0"
                    max="50"
                    placeholder="Độ mờ"
                    value={selectedText.shadowBlur}
                    onChange={(e) =>
                      onUpdateText(selectedText.id, {
                        shadowBlur: Number.parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#858e36] bg-white/10 text-white placeholder-white/50"
                  />
                </div>
              </div>
              {/* Shadow Offset Controls */}
              <div className="grid grid-cols-2 gap-3 mt-3">
                <div>
                  <label className="block text-xs text-white/50 mb-1">
                    Offset X
                  </label>
                  <input
                    type="number"
                    min="-50"
                    max="50"
                    placeholder="X"
                    value={selectedText.shadowOffsetX}
                    onChange={(e) =>
                      onUpdateText(selectedText.id, {
                        shadowOffsetX: Number.parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#858e36] bg-white/10 text-white placeholder-white/50"
                  />
                </div>
                <div>
                  <label className="block text-xs text-white/50 mb-1">
                    Offset Y
                  </label>
                  <input
                    type="number"
                    min="-50"
                    max="50"
                    placeholder="Y"
                    value={selectedText.shadowOffsetY}
                    onChange={(e) =>
                      onUpdateText(selectedText.id, {
                        shadowOffsetY: Number.parseInt(e.target.value, 10),
                      })
                    }
                    className="w-full px-3 py-2 text-sm border border-white/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#858e36] bg-white/10 text-white placeholder-white/50"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }
);

TextControls.displayName = "TextControls";

export default TextControls;
