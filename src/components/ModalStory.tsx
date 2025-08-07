"use client";

import React from "react";
import Modal from "react-modal";

type ModalStoryProps = {
	isOpen: boolean;
	onRequestClose: () => void;
};

// Set the app element for accessibility
if (typeof window !== "undefined") {
	Modal.setAppElement("body");
}

export const ModalStory: React.FC<ModalStoryProps> = ({
	isOpen,
	onRequestClose,
}) => {
	console.log("ModalStory render - isOpen:", isOpen); // Debug log

	return (
		<Modal
			isOpen={isOpen}
			onRequestClose={onRequestClose}
			contentLabel="Về Masterise Group - Chi tiết"
			style={{
				overlay: {
					backgroundColor: "rgba(0, 0, 0, 0.75)",
					zIndex: 9999,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					padding: "20px",
				},
				content: {
					position: "relative",
					top: "auto",
					left: "auto",
					right: "auto",
					bottom: "auto",
					border: "none",
					borderRadius: "10px",
					maxWidth: "600px",
					maxHeight: "80vh",
					overflow: "hidden",
					boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
					background: "linear-gradient(180deg, #F6F0EA 0%, #CFBEA8 100%)",
				},
			}}
		>
			<div className="relative h-full p-5 flex flex-col md:p-10">
				<button
					className="absolute w-11 h-11 flex items-center justify-center top-0 right-0 cursor-pointer border-primary/40 border-2  p-2"
					onClick={onRequestClose}
				>
					<svg
						width="12"
						height="12"
						viewBox="0 0 15 14"
						fill="none"
						xmlns="http://www.w3.org/2000/svg"
					>
						<path
							d="M14 1.00007L1 13M14 12.9999L1 1"
							stroke="#876C47"
							stroke-width="1.14"
							stroke-linecap="round"
							stroke-linejoin="round"
						/>
					</svg>
				</button>
				<div className="text-primary mb-1 text-3xl md:text-5xl text-center font-bold uppercase">
					MASTERISE GROUP
				</div>
				<div className="text-primary mb-6 text-base md:text-2xl text-center font-bold uppercase">
					HỆ SINH THÁI BẤT ĐỘNG SẢN QUỐC TẾ
				</div>
				<div className="text-primary flex-1 leading-[1.5] text-justify max-h-[210px] overflow-y-auto">
					Masterise Group là tập đoàn phát triển bất động sản quốc tế, tiên
					phong kiến tạo hệ sinh thái toàn diện – từ bất động sản nhà ở đến các
					lĩnh vực chiến lược như hạ tầng, khách sạn và logistics. Khởi nguồn từ
					năm 2007 với tên gọi Thảo Điền Investment, chúng tôi chính thức đổi
					tên thành Masterise Group vào năm 2019 – đánh dấu bước chuyển mình
					chiến lược với định hướng phát triển các dự án tại vị trí đắc địa, ứng
					dụng chuẩn sống toàn cầu và tạo nên dấu ấn khác biệt trên thị trường.
					Hành trình phát triển của chúng tôi bắt đầu với Masterise Homes –
					thương hiệu tiên phong đưa tiêu chuẩn quốc tế vào mọi khía cạnh phát
					triển dự án, vận hành và quản lý bất động sản tại Việt Nam. Từ bộ sưu
					tập phong cách sống đương đại Masteri, đến biểu tượng chất sống tinh
					anh Lumière, hay các dự án bất động sản hàng hiệu hợp tác cùng những
					thương hiệu toàn cầu như Marriott International và Elie Saab –
					Masterise Homes không ngừng dẫn dắt thị trường bằng chất lượng vượt
					trội, trải nghiệm sống đẳng cấp và giá trị bền vững.
				</div>
			</div>
		</Modal>
	);
};
