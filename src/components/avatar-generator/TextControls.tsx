import { memo, useState } from "react";
import { Collapse, Input, Select, Button, ColorPicker, Slider, Space, Typography } from "antd";
import type { TextElementData } from "./TextElement";

const { Panel } = Collapse;
const { Text } = Typography;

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

type TextControlsProps = {
  textElements: TextElementData[];
  selectedTextId: string | null;
  onAddText: (textData: Omit<TextElementData, 'id'>) => void;
  onSelectText: (textId: string) => void;
  onDeleteText: (textId: string) => void;
  onUpdateText: (id: string, updates: Partial<TextElementData>) => void;
};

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

    // State cho form thêm văn bản mới
    const [newTextData, setNewTextData] = useState({
      text: "",
      x: 100, // Thêm vị trí X
      y: 100, // Thêm vị trí Y
      fontSize: 24,
      fontFamily: "Arial",
      fontWeight: "normal" as const,
      fontStyle: "normal" as const,
      textDecoration: "none" as const,
      textAlign: "center" as const,
      letterSpacing: 0,
      lineHeight: 1.2,
      color: "#000000",
      backgroundColor: "transparent",
      shadowColor: "transparent",
      shadowBlur: 0,
      shadowOffsetX: 0,
      shadowOffsetY: 0,
      rotation: 0, // Thêm thuộc tính xoay
    });

    const handleAddText = () => {
      if (newTextData.text.trim()) {
        onAddText(newTextData);
        // Reset form
        setNewTextData({
          ...newTextData,
          text: "",
        });
      }
    };

    const handleNewTextChange = (field: keyof typeof newTextData, value: any) => {
      setNewTextData(prev => ({
        ...prev,
        [field]: value
      }));
    };

    return (
      <div className="space-y-6">
        {/* Form thêm văn bản mới */}
        <div className="bg-white/5 border border-white/20 rounded-lg p-4">
          <h4 className="text-sm font-medium text-white mb-4 flex items-center gap-3">
            <i className="fal fa-plus text-[#858e36] text-lg"></i>
            Thêm văn bản mới
          </h4>

          {/* Input văn bản */}
          <div className="mb-4">
            <Text className="text-white/70 text-xs mb-2 block">Văn bản</Text>
            <Input
              placeholder="Nhập văn bản..."
              value={newTextData.text}
              onChange={(e) => handleNewTextChange('text', e.target.value)}
              className="bg-white/10 border-white/30 text-white placeholder-white/50"
            />
          </div>

          {/* Cấu hình nhanh cho văn bản mới */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <Text className="text-white/70 text-xs mb-2 block">Cỡ chữ</Text>
              <Input
                type="number"
                min={8}
                max={200}
                value={newTextData.fontSize}
                onChange={(e) => handleNewTextChange('fontSize', Number.parseInt(e.target.value, 10))}
                className="bg-white/10 border-white/30 text-white"
              />
            </div>
            <div>
              <Text className="text-white/70 text-xs mb-2 block">Font</Text>
              <Select
                value={newTextData.fontFamily}
                onChange={(value) => handleNewTextChange('fontFamily', value)}
                className="w-full"
                options={FONT_FAMILIES.map((font) => ({
                  label: font,
                  value: font,
                  style: { fontFamily: font }
                }))}
              />
            </div>
          </div>

          {/* Màu sắc nhanh */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <Text className="text-white/50 text-xs mb-1 block">Màu chữ</Text>
              <ColorPicker
                value={newTextData.color}
                onChange={(color) => handleNewTextChange('color', color.toHexString())}
                className="w-full"
              />
            </div>
            <div>
              <Text className="text-white/50 text-xs mb-1 block">Màu nền</Text>
              <ColorPicker
                value={newTextData.backgroundColor === "transparent" ? "#ffffff" : newTextData.backgroundColor}
                onChange={(color) => handleNewTextChange('backgroundColor', color.toHexString() === "#ffffff" ? "transparent" : color.toHexString())}
                className="w-full"
              />
            </div>
          </div>

          {/* Nút thêm */}
          <Button
            type="primary"
            onClick={handleAddText}
            disabled={!newTextData.text.trim()}
            className="w-full bg-[#858e36] border-[#858e36] hover:bg-[#6b7a2b] hover:border-[#6b7a2b]"
            icon={<i className="fal fa-plus"></i>}
          >
            Thêm văn bản
          </Button>
        </div>

        {/* Text Elements List với Collapse */}
        {textElements.length > 0 && (
          <div className="space-y-3">
            <h4 className="text-sm font-medium text-white/80">
              Văn bản đã thêm:
            </h4>
            <Collapse
              ghost
              className="text-controls-collapse"
              defaultActiveKey={selectedTextId ? [selectedTextId] : []}
            >
              {textElements.map((textElement) => (
                <Panel
                  key={textElement.id}
                  header={
                    <div className="flex items-center justify-between w-full">
                      <span className="text-white truncate flex-1">
                        {textElement.text}
                      </span>
                      <Button
                        type="text"
                        size="small"
                        danger
                        onClick={(e) => {
                          e.stopPropagation();
                          onDeleteText(textElement.id);
                        }}
                        icon={<i className="fal fa-trash"></i>}
                        className="text-red-400 hover:text-red-300"
                      />
                    </div>
                  }
                  className={`${
                    selectedTextId === textElement.id
                      ? "border-[#858e36] bg-[#858e36]/20"
                      : "border-white/30"
                  }`}
                  onClick={() => onSelectText(textElement.id)}
                >
                  {/* Form cấu hình văn bản */}
                  <div className="space-y-4 pt-2">
                    {/* Font Size & Family */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <Text className="text-white/70 text-xs mb-2 block">Cỡ chữ</Text>
                        <Input
                          type="number"
                          min={8}
                          max={200}
                          value={textElement.fontSize}
                          onChange={(e) =>
                            onUpdateText(textElement.id, {
                              fontSize: Number.parseInt(e.target.value, 10),
                            })
                          }
                          className="bg-white/10 border-white/30 text-white"
                        />
                      </div>
                      <div>
                        <Text className="text-white/70 text-xs mb-2 block">Font</Text>
                        <Select
                          value={textElement.fontFamily}
                          onChange={(value) =>
                            onUpdateText(textElement.id, {
                              fontFamily: value,
                            })
                          }
                          className="w-full"
                          options={FONT_FAMILIES.map((font) => ({
                            label: font,
                            value: font,
                            style: { fontFamily: font }
                          }))}
                        />
                      </div>
                    </div>

                    {/* Text Style Buttons */}
                    <div>
                      <Text className="text-white/70 text-xs mb-2 block">Kiểu chữ</Text>
                      <Space>
                        <Button
                          type={textElement.fontWeight === "bold" ? "primary" : "default"}
                          size="small"
                          onClick={() =>
                            onUpdateText(textElement.id, {
                              fontWeight:
                                textElement.fontWeight === "bold" ? "normal" : "bold",
                            })
                          }
                          className={textElement.fontWeight === "bold" ? "bg-[#858e36] border-[#858e36]" : ""}
                        >
                          B
                        </Button>
                        <Button
                          type={textElement.fontStyle === "italic" ? "primary" : "default"}
                          size="small"
                          onClick={() =>
                            onUpdateText(textElement.id, {
                              fontStyle:
                                textElement.fontStyle === "italic" ? "normal" : "italic",
                            })
                          }
                          className={textElement.fontStyle === "italic" ? "bg-[#858e36] border-[#858e36]" : ""}
                        >
                          I
                        </Button>
                        <Button
                          type={textElement.textDecoration === "underline" ? "primary" : "default"}
                          size="small"
                          onClick={() =>
                            onUpdateText(textElement.id, {
                              textDecoration:
                                textElement.textDecoration === "underline" ? "none" : "underline",
                            })
                          }
                          className={textElement.textDecoration === "underline" ? "bg-[#858e36] border-[#858e36]" : ""}
                        >
                          U
                        </Button>
                      </Space>
                    </div>

                    {/* Color Controls */}
                    <div>
                      <Text className="text-white/70 text-xs mb-2 block">Màu sắc</Text>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Text className="text-white/50 text-xs mb-1 block">Chữ</Text>
                          <ColorPicker
                            value={textElement.color}
                            onChange={(color) =>
                              onUpdateText(textElement.id, {
                                color: color.toHexString(),
                              })
                            }
                            className="w-full"
                          />
                        </div>
                        <div>
                          <Text className="text-white/50 text-xs mb-1 block">Nền</Text>
                          <ColorPicker
                            value={
                              textElement.backgroundColor === "transparent"
                                ? "#ffffff"
                                : textElement.backgroundColor
                            }
                            onChange={(color) =>
                              onUpdateText(textElement.id, {
                                backgroundColor:
                                  color.toHexString() === "#ffffff"
                                    ? "transparent"
                                    : color.toHexString(),
                              })
                            }
                            className="w-full"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Text Rotation Control */}
                    <div>
                      <Text className="text-white/70 text-xs mb-2 block">
                        Xoay văn bản: {textElement.rotation}°
                      </Text>
                      <Slider
                        min={-180}
                        max={180}
                        value={textElement.rotation}
                        onChange={(value) =>
                          onUpdateText(textElement.id, {
                            rotation: value,
                          })
                        }
                        className="w-full"
                        trackStyle={{ backgroundColor: '#858e36' }}
                        handleStyle={{ borderColor: '#858e36' }}
                      />
                      <div className="flex justify-between text-xs text-white/60 mt-1">
                        <span>-180°</span>
                        <span>0°</span>
                        <span>+180°</span>
                      </div>
                    </div>

                    {/* Text Shadow Settings */}
                    <div>
                      <Text className="text-white/70 text-xs mb-2 block">
                        Hiệu ứng bóng đổ (text-shadow)
                      </Text>
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <Text className="text-white/50 text-xs mb-1 block">Màu bóng</Text>
                          <ColorPicker
                            value={
                              textElement.shadowColor === "transparent"
                                ? "#000000"
                                : textElement.shadowColor
                            }
                            onChange={(color) =>
                              onUpdateText(textElement.id, {
                                shadowColor:
                                  color.toHexString() === "#000000"
                                    ? "transparent"
                                    : color.toHexString(),
                              })
                            }
                            className="w-full"
                          />
                        </div>
                        <div>
                          <Text className="text-white/50 text-xs mb-1 block">Độ mờ</Text>
                          <Input
                            type="number"
                            min={0}
                            max={50}
                            placeholder="Độ mờ"
                            value={textElement.shadowBlur}
                            onChange={(e) =>
                              onUpdateText(textElement.id, {
                                shadowBlur: Number.parseInt(e.target.value, 10),
                              })
                            }
                            className="bg-white/10 border-white/30 text-white placeholder-white/50"
                          />
                        </div>
                      </div>
                      {/* Shadow Offset Controls */}
                      <div className="grid grid-cols-2 gap-3 mt-3">
                        <div>
                          <Text className="text-white/50 text-xs mb-1 block">Offset X</Text>
                          <Input
                            type="number"
                            min={-50}
                            max={50}
                            placeholder="X"
                            value={textElement.shadowOffsetX}
                            onChange={(e) =>
                              onUpdateText(textElement.id, {
                                shadowOffsetX: Number.parseInt(e.target.value, 10),
                              })
                            }
                            className="bg-white/10 border-white/30 text-white placeholder-white/50"
                          />
                        </div>
                        <div>
                          <Text className="text-white/50 text-xs mb-1 block">Offset Y</Text>
                          <Input
                            type="number"
                            min={-50}
                            max={50}
                            placeholder="Y"
                            value={textElement.shadowOffsetY}
                            onChange={(e) =>
                              onUpdateText(textElement.id, {
                                shadowOffsetY: Number.parseInt(e.target.value, 10),
                              })
                            }
                            className="bg-white/10 border-white/30 text-white placeholder-white/50"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Panel>
              ))}
            </Collapse>
          </div>
        )}

        {/* Custom CSS cho Ant Design components */}
        <style jsx global>{`
          .text-controls-collapse .ant-collapse-item {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 8px;
            margin-bottom: 8px;
          }
          
          .text-controls-collapse .ant-collapse-header {
            color: white !important;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 8px 8px 0 0;
            padding: 12px 16px !important;
          }
          
          .text-controls-collapse .ant-collapse-content {
            background: rgba(255, 255, 255, 0.05);
            border-radius: 0 0 8px 8px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
          }
          
          .text-controls-collapse .ant-collapse-content-box {
            padding: 16px !important;
          }
          
          .text-controls-collapse .ant-select .ant-select-selector {
            background: rgba(255, 255, 255, 0.1) !important;
            border-color: rgba(255, 255, 255, 0.3) !important;
            color: white !important;
          }
          
          .text-controls-collapse .ant-select .ant-select-selection-item {
            color: white !important;
          }
          
          .text-controls-collapse .ant-input {
            background: rgba(255, 255, 255, 0.1) !important;
            border-color: rgba(255, 255, 255, 0.3) !important;
            color: white !important;
          }
          
          .text-controls-collapse .ant-input::placeholder {
            color: rgba(255, 255, 255, 0.5) !important;
          }
          
          .text-controls-collapse .ant-slider .ant-slider-track {
            background-color: #858e36 !important;
          }
          
          .text-controls-collapse .ant-slider .ant-slider-handle {
            border-color: #858e36 !important;
          }
        `}</style>
      </div>
    );
  }
);

TextControls.displayName = "TextControls";

export default TextControls;
