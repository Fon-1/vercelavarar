import { memo } from "react";

export const SOCIAL_CHANNELS = [
  { name: "Facebook", icon: "fab fa-facebook", color: "bg-blue-600" },
  { name: "Instagram", icon: "fab fa-instagram", color: "bg-pink-600" },
  { name: "Twitter", icon: "fab fa-twitter", color: "bg-blue-400" },
  { name: "LinkedIn", icon: "fab fa-linkedin", color: "bg-blue-700" },
  { name: "Zalo", icon: "fas fa-comment", color: "bg-blue-500" },
  { name: "TikTok", icon: "fab fa-tiktok", color: "bg-black" },
];

interface ShareDialogProps {
  isOpen: boolean;
  imageData: string | null;
  onClose: () => void;
  onDownloadFrame: () => void;
  onShareToSocial: (channel: string) => void;
}

const ShareDialog = memo(
  ({
    isOpen,
    imageData,
    onClose,
    onDownloadFrame,
    onShareToSocial,
  }: ShareDialogProps) => {
    if (!isOpen) return null;

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50">
        <div className="bg-[#876c47] rounded-2xl w-[600px] max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl">
          {/* Header */}
          <div className="p-8 border-b border-white/20">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-white">
                Chia sẻ Avatar
              </h3>
              <button
                onClick={onClose}
                className="text-white/60 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-lg"
              >
                <i className="fal fa-times text-2xl"></i>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Preview Image */}
            <div className="text-center">
              <h4 className="text-sm font-medium text-white/80 mb-4">
                Ảnh preview đã tạo
              </h4>
              {imageData && (
                <img
                  src={imageData}
                  alt="Avatar Preview"
                  className="w-56 h-56 object-cover rounded-2xl border-2 border-white/30 mx-auto shadow-xl"
                />
              )}
            </div>

            {/* Download Frame Button */}
            <div className="text-center">
              <button
                onClick={onDownloadFrame}
                className="px-8 py-4 bg-[#858e36] text-white rounded-xl hover:bg-[#6b7a2b] transition-all duration-300 flex items-center gap-3 mx-auto font-medium shadow-lg hover:shadow-xl"
              >
                <i className="fal fa-download text-lg"></i>
                Tải về Cover Frame
              </button>
              <p className="text-xs text-white/60 mt-3">
                Để họ tự tạo theo ý họ
              </p>
            </div>

            {/* Social Channels */}
            <div>
              <h4 className="text-sm font-medium text-white/80 mb-4">
                Chọn kênh social để chia sẻ
              </h4>
              <div className="grid grid-cols-3 gap-4">
                {SOCIAL_CHANNELS.map((channel) => (
                  <button
                    key={channel.name}
                    onClick={() => onShareToSocial(channel.name)}
                    className={`p-5 rounded-xl text-white transition-all duration-300 hover:opacity-80 hover:scale-105 ${channel.color} shadow-lg hover:shadow-xl`}
                  >
                    <i className={`${channel.icon} text-3xl mb-3 block`}></i>
                    <span className="text-sm font-medium">{channel.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hashtags Info */}
            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
              <h4 className="text-sm font-medium text-white mb-3">
                Hashtags sẽ được tự động thêm:
              </h4>
              <div className="flex flex-wrap gap-3">
                <span className="px-3 py-2 bg-[#858e36]/20 text-[#858e36] text-sm rounded-lg border border-[#858e36]/30">
                  #MasteriseGroup
                </span>
                <span className="px-3 py-2 bg-[#858e36]/20 text-[#858e36] text-sm rounded-lg border border-[#858e36]/30">
                  #cungVietNamkientaotuonglaibenvung
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ShareDialog.displayName = "ShareDialog";

export default ShareDialog;
