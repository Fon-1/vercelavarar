import { memo } from "react";

interface TextEditorProps {
  isOpen: boolean;
  text: string;
  onTextChange: (text: string) => void;
  onSave: () => void;
  onCancel: () => void;
}

const TextEditor = memo(
  ({ isOpen, text, onTextChange, onSave, onCancel }: TextEditorProps) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-[#876c47] p-8 rounded-2xl w-[480px] border border-white/20 shadow-2xl">
          <h3 className="text-xl font-semibold mb-6 text-white text-center">
            Chỉnh sửa văn bản
          </h3>
          <input
            type="text"
            value={text}
            onChange={(e) => onTextChange(e.target.value)}
            className="w-full px-4 py-3 border border-white/30 rounded-xl mb-6 focus:outline-none focus:ring-2 focus:ring-[#858e36] bg-white/10 text-white placeholder-white/50 text-lg"
            placeholder="Nhập văn bản..."
          />
          <div className="flex gap-4">
            <button
              onClick={onSave}
              className="flex-1 px-6 py-3 bg-[#858e36] text-white rounded-xl hover:bg-[#6b7a2b] transition-all duration-300 font-medium shadow-lg hover:shadow-xl"
            >
              Lưu
            </button>
            <button
              onClick={onCancel}
              className="flex-1 px-6 py-3 bg-white/20 text-white rounded-xl hover:bg-white/30 transition-all duration-300 font-medium border border-white/30 hover:border-white/50"
            >
              Hủy
            </button>
          </div>
        </div>
      </div>
    );
  }
);

TextEditor.displayName = "TextEditor";

export default TextEditor;
