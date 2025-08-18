import { memo } from "react";

type ImageUploadProps = {
	isDragOver: boolean;
	onDragOver: (e: React.DragEvent) => void;
	onDrop: (e: React.DragEvent) => void;
	onDragLeave: (e: React.DragEvent) => void;
	onFileSelect: () => void;
};

const ImageUpload = memo(
	({
		ref,
		isDragOver,
		onDragOver,
		onDrop,
		onDragLeave,
		onFileSelect,
	}: ImageUploadProps & { ref?: React.RefObject<HTMLDivElement | null> }) => {
		return (
			<div className="bg-[#77613F] h-full flex flex-col w-full md:w-[380px] backdrop-blur-[54px] px-6 py-4 rounded-[4px]">
				<h3 className="text-base font-bold mb-6 flex items-center gap-3 text-white">
					<i className="fal fa-cloud-upload-alt text-white text-2xl"></i>
					Tải ảnh lên
				</h3>
				<div
					ref={ref}
					className={`border-2 flex-1 flex items-center justify-center flex-col border-dashed border-white/20 rounded-xl p-10 text-center transition-all duration-300 ${
						isDragOver
							? "border-[#858e36] bg-[#858e36]/20 backdrop-blur-sm"
							: "border-white/30 hover:border-white/50"
					}`}
					onDragOver={onDragOver}
					onDrop={onDrop}
					onDragLeave={onDragLeave}
				>
					<i className="fal fa-cloud-upload-alt text-6xl text-white/60 mx-auto mb-6"></i>
					<p className="text-white/80 text-lg mb-4">
						Kéo thả ảnh vào đây hoặc
{" "}
						<span className="text-white font-semibold">chọn file</span>
					</p>
					<button
						type="button"
						onClick={onFileSelect}
						className="h-10 flex items-center cursor-pointer hover:bg-white/80 transition-all duration-300 gap-2.5 text-primary text-sm font-bold rounded-[2px] bg-white mx-auto px-5 uppercase "
					>
						<i className="fal fa-folder-open text-lg"></i>

						Chọn ảnh
					</button>
				</div>
			</div>
		);
	}
);

ImageUpload.displayName = "ImageUpload";

export default ImageUpload;
