/* eslint-disable react-dom/no-missing-button-type */
import { memo } from "react";

export type TextElementData = {
  id: string;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  fontWeight: "normal" | "bold";
  fontStyle: "normal" | "italic";
  textDecoration: "none" | "underline";
  textAlign: "left" | "center" | "right" | "justify";
  letterSpacing: number;
  lineHeight: number;
  color: string;
  backgroundColor: string;
  shadowColor: string;
  shadowBlur: number;
  shadowOffsetX: number;
  shadowOffsetY: number;
  rotation: number; // Thêm thuộc tính xoay text
};

type TextElementProps = {
  textElement: TextElementData;
  isSelected: boolean;
  onMouseDown: (e: React.MouseEvent, textId: string) => void;
  onMouseMove: (e: React.MouseEvent, textId: string) => void;
  onDragEnd: () => void;
  onDoubleClick: (textId: string) => void;
  onEdit: (textId: string) => void;
  onDelete: (textId: string) => void;
};

const TextElement = memo(
  ({
    textElement,
    isSelected,
    onMouseDown,
    onMouseMove,
    onDragEnd,
    onDoubleClick,
    onEdit,
    onDelete,
  }: TextElementProps) => {
    const textStyle = {
      fontSize: textElement.fontSize,
      fontFamily: textElement.fontFamily,
      fontWeight: textElement.fontWeight,
      fontStyle: textElement.fontStyle,
      textDecoration: textElement.textDecoration,
      textAlign: textElement.textAlign,
      letterSpacing: `${textElement.letterSpacing}px`,
      lineHeight: textElement.lineHeight,
      color: textElement.color,
      backgroundColor:
        textElement.backgroundColor === "transparent"
          ? undefined
          : textElement.backgroundColor,
      textShadow:
        textElement.shadowColor !== "transparent"
          ? `${textElement.shadowOffsetX}px ${textElement.shadowOffsetY}px ${textElement.shadowBlur}px ${textElement.shadowColor}`
          : undefined,
      padding:
        textElement.backgroundColor !== "transparent" ? "4px 8px" : undefined,
      transform: `rotate(${textElement.rotation}deg)`, // Thêm xoay text
    };

    return (
      <div
        className={`absolute ${
          isSelected ? "cursor-move ring-2 ring-blue-500" : "cursor-pointer"
        }`}
        style={{
          left: textElement.x,
          top: textElement.y,
          ...textStyle,
        }}
        onMouseDown={(e) => onMouseDown(e, textElement.id)}
        onMouseMove={(e) => onMouseMove(e, textElement.id)}
        onMouseUp={onDragEnd}
        onMouseLeave={onDragEnd}
        onDoubleClick={() => onDoubleClick(textElement.id)}
      >
        {textElement.text}
        {isSelected && (
          <div className="absolute -top-8 left-0 flex gap-1">
            <button
              type="button"
              onClick={() => onEdit(textElement.id)}
              className="px-2 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
            >
              <i className="fal fa-edit"></i>
            </button>
            <button
              type="button"
              onClick={() => onDelete(textElement.id)}
              className="px-2 py-1 bg-red-500 text-white text-xs rounded hover:bg-red-600"
            >
              <i className="fal fa-trash"></i>
            </button>
          </div>
        )}
      </div>
    );
  }
);

TextElement.displayName = "TextElement";

export default TextElement;
