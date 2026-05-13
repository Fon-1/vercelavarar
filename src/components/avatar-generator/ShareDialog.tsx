/* eslint-disable @next/next/no-img-element */
/* eslint-disable react-refresh/only-export-components */
import { memo } from "react";

export const SOCIAL_CHANNELS = [
  { name: "Facebook", icon: "fab fa-facebook", color: "bg-blue-600" },
  // { name: "Instagram", icon: "fab fa-instagram", color: "bg-pink-600" },
  { name: "LinkedIn", icon: "fab fa-linkedin", color: "bg-blue-700" },
  { name: "Twitter", icon: "fab fa-twitter", color: "bg-blue-400" },

  // { name: "Zalo", icon: "fas fa-comment", color: "bg-blue-500" },
  // { name: "TikTok", icon: "fab fa-tiktok", color: "bg-black" },
  { name: "Others", icon: "fab fa-plus", color: "bg-black" },
];

type ShareDialogProps = {
  isOpen: boolean;
  imageData: string | null;
  onClose: () => void;
  onDownloadFrame: () => void;
  onShareToSocial: (channel: string) => void;
};

const ShareDialog = memo(
  ({
    isOpen,
    imageData,
    onClose,
    onDownloadFrame,
    onShareToSocial,
  }: ShareDialogProps) => {
    if (!isOpen) {
      return null;
    }

    return (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50000000">
        <div className="bg-[#836D4C] w-9/10  md:w-[600px] max-h-[90vh] overflow-y-auto border border-white/20 shadow-2xl">
          {/* Header */}
          <div className="py-4 px-8 border-b border-white/20">
            <div className="flex items-center justify-between">
              <div className="text-lg font-semibold text-white">
                Chia sẻ Avatar
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-white/60 cursor-pointer hover:text-white transition-colors p-2  rounded-lg"
              >
                <i className="fal fa-times text-2xl"></i>
              </button>
            </div>
          </div>

          {/* Content */}
          <div className="p-8 space-y-8">
            {/* Preview Image */}
            <div className="text-center">
              <div className="text-base font-medium text-white/80 mb-4">
                Ảnh preview đã tạo
              </div>
              {imageData && (
                <img
                  src={imageData}
                  alt="Avatar Preview"
                  className="w-56 h-56 object-cover bg-gradient-to-b from-[#F5F0E9] to-[#C3AD93]  border-2 border-white/30 mx-auto shadow-xl"
                />
              )}
            </div>

            {/* Download Frame Button */}
            <div className="text-center">
              <button
                type="button"
                onClick={onDownloadFrame}
                className="px-4 py-4 h-11 cursor-pointer text-sm  text-white rounded-[2px] hover:bg-white hover:text-[#836d4c] transition-all duration-300 flex items-center gap-3 mx-auto border border-[rgba(238,246,231,0.2)] hover:shadow-xl"
              >
                <i className="fal fa-download "></i>
                Tải về Cover Frame
              </button>
              <p className="text-xs text-white/60 mt-3">
                Thoả sức sáng tạp cùng MG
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
                    type="button"
                    key={channel.name}
                    onClick={() => onShareToSocial(channel.name)}
                    className={`p-5 h-10 rounded-[2px] bg-white/10 flex items-center gap-2 justify-center border border-white/20 cursor-pointer uppercase backdrop-blur-[24px] text-white transition-all duration-300 hover:opacity-80 hover:scale-105 ${channel.color} shadow-lg hover:shadow-xl`}
                  >
                    <i className={`${channel.icon} block`}></i>
                    <span className="text-[10px] md:text-sm font-medium">
                      {channel.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Hashtags Info */}
            <div className="">
              <h4 className="text-base text-white mb-2">
                Hashtags sẽ được tự động thêm:
              </h4>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 h-9 py-2 bg-white/20 text-white/60 backdrop-blur-[24px] text-sm rounded-[2px] border border-[#858e36]/30">
                  #FandomYeuNuoc
                </span>
                <span className="px-3 h-9 py-2 bg-white/20 text-white/60 backdrop-blur-[24px] text-sm rounded-[2px] border border-[#858e36]/30">
                  #TuHaoVietNam
                </span>
                <span className="px-3 h-9 py-2 bg-white/20 text-white/60 backdrop-blur-[24px] text-sm rounded-[2px] border border-[#858e36]/30">
                  #80DepLam
                </span>
                <span className="px-3 h-9 py-2 bg-white/20 text-white/60 backdrop-blur-[24px] text-sm rounded-[2px] border border-[#858e36]/30">
                  #MasteriseGroup
                </span>
                <span className="px-3 h-9 py-2 bg-white/20 text-white/60 backdrop-blur-[24px] text-sm rounded-[2px] border border-[#858e36]/30">
                  #LifeatMasterise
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
