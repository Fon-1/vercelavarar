/* eslint-disable style/jsx-curly-newline */
/* eslint-disable style/jsx-wrap-multilines */
/* eslint-disable react-refresh/only-export-components */
import type { TextElementData } from "./TextElement";
import {
	Button,
	Collapse,
	ColorPicker,
	Input,
	Select,
	Slider,
	Space,
} from "antd";
import { memo, useState } from "react";

const { Panel } = Collapse;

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
	onAddText: (textData: Omit<TextElementData, "id">) => void;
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
		// const selectedText = textElements.find((t) => t.id === selectedTextId);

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

		const handleNewTextChange = (
			field: keyof typeof newTextData,
			value: any
		) => {
			setNewTextData((prev) => ({
				...prev,
				[field]: value,
			}));
		};

		return (
			<div className="space-y-6">
				{/* Form thêm văn bản mới */}
				<div className="">
					{/* <h4 className="text-sm font-medium text-white mb-4 flex items-center gap-3 bg-white/10 backdrop-blur-[24px] px-4 py-2 rounded-[2px] border border-white/20 justify-center">
						<i className="fal fa-plus text-white text-[9px]"></i>
						Thêm văn bản mới
					</h4> */}

					{/* Input văn bản */}
					<div className="mb-4">
						<div className="!text-white/70 text-xs mb-2 block">Văn bản đã thêm</div>
						<Input
							placeholder="Văn bản mới!..."
							value={newTextData.text}
							onChange={(e) => handleNewTextChange("text", e.target.value)}
							className="!bg-white/10 !text-sm !border-white/20 !h-9 !rounded-[2px] !text-white !placeholder-white/50"
						/>
					</div>

					{/* Cấu hình nhanh cho văn bản mới */}
					<div className="grid grid-cols-2 gap-3 mb-4">
						<div>
							<div className="text-white/70 text-xs mb-2 block">Cỡ chữ</div>
							<Input
								type="number"
								min={8}
								max={200}
								value={newTextData.fontSize}
								onChange={(e) =>
									handleNewTextChange(
										"fontSize",
										Number.parseInt(e.target.value, 10)
									)
								}
								className="!bg-white/10 !border-white/30 !rounded-[2px] !text-white"
							/>
						</div>
						<div>
							<div className="text-white/70 text-xs mb-2 block">Font</div>
							<Select
								value={newTextData.fontFamily}
								onChange={(value) => handleNewTextChange("fontFamily", value)}
								className="!bg-white/10 !border-white/30 !w-full !rounded-[2px] !text-white"
								options={FONT_FAMILIES.map((font) => ({
									label: font,
									value: font,
									style: { fontFamily: font },
								}))}
							/>
						</div>
					</div>

					{/* Màu sắc nhanh */}
					<div className="grid grid-cols-2 gap-3 mb-4">
						<div>
							<div className="text-white/50 text-xs mb-1 block">Màu chữ</div>
							<div className="w-full flex items-center gap-2 bg-white/10 backdrop-blur-[24px]  rounded-[2px] border border-white/20">
								<ColorPicker
									value={newTextData.color}
									onChange={(color) =>
										handleNewTextChange("color", color.toHexString())
									}
									className="w-max !bg-transparent !border-none"
								/>
								<span className="text-white text-xs">{newTextData.color}</span>
							</div>
						</div>
						<div>
							<div className="text-white/50 text-xs mb-1 block">Màu nền</div>
							<div className="w-full flex items-center gap-2 bg-white/10 backdrop-blur-[24px]  rounded-[2px] border border-white/20">
							<ColorPicker
								value={
									newTextData.backgroundColor === "transparent"
										? "#ffffff"
										: newTextData.backgroundColor
								}
								onChange={(color) =>
									handleNewTextChange(
										"backgroundColor",
										color.toHexString() === "#ffffff"
											? "transparent"
											: color.toHexString()
									)
								}
								className="w-max !bg-transparent !border-none"
							/>
							<span className="text-white text-xs">{newTextData.backgroundColor}</span>
							</div>
						</div>
					</div>

					{/* Nút thêm */}
					<Button
						type="primary"
						onClick={handleAddText}
						disabled={!newTextData.text.trim()}
						className="!text-sm font-medium !text-white !w-full flex items-center gap-3 !bg-white/10 !backdrop-blur-[24px] px-4 py-2 !rounded-[2px] border !border-white/20 justify-center"
						icon={<i className="fal fa-plus text-[9px]"></i>}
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
							onChange={(value) =>
								value.length
									? onSelectText(value[value.length - 1] as string)
									: undefined
							}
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
									// onClick={() => }
								>
									{/* Form cấu hình văn bản */}
									<div className="space-y-4 ">
										{/* Font Size & Family */}
										<div className="grid grid-cols-2 gap-3">
											<div>
												<div className="text-white/70 text-xs mb-2 block">
													Cỡ chữ
												</div>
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
													className="!bg-white/10 !border-white/30 !rounded-[2px] !text-white"
												/>
											</div>
											<div>
												<div className="text-white/70 text-xs mb-2 block">
													Font
												</div>
												<Select
													value={textElement.fontFamily}
													onChange={(value) =>
														onUpdateText(textElement.id, {
															fontFamily: value,
														})
													}
													className="!bg-white/10 !w-full !border-white/30 !rounded-[2px] !text-white"
													options={FONT_FAMILIES.map((font) => ({
														label: font,
														value: font,
														style: { fontFamily: font },
													}))}
												/>
											</div>
										</div>

										{/* Text Style Buttons */}
										<div>
											<div className="text-white/70 text-xs mb-2 block">
												Kiểu chữ
											</div>
											<Space>
												<Button
													type={
														textElement.fontWeight === "bold"
															? "primary"
															: "default"
													}
													size="small"
													onClick={() =>
														onUpdateText(textElement.id, {
															fontWeight:
																textElement.fontWeight === "bold"
																	? "normal"
																	: "bold",
														})
													}
													className={
														textElement.fontWeight === "bold"
															? "!bg-transparent !p-0"
															: "!bg-primary/70 !p-0"
													}
												>
													<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
													<path d="M7 5H11.5C13.433 5 15 6.567 15 8.5V8.5C15 10.433 13.433 12 11.5 12H7V5Z" stroke="white" stroke-width="1.5" stroke-linejoin="round" />
													<path d="M7 12H13.5C15.433 12 17 13.567 17 15.5V15.5C17 17.433 15.433 19 13.5 19H7V12Z" stroke="white" stroke-width="1.5" stroke-linejoin="round" />
													</svg>

												</Button>
												<Button
													type={
														textElement.fontStyle === "italic"
															? "primary"
															: "default"
													}
													size="small"
													onClick={() =>
														onUpdateText(textElement.id, {
															fontStyle:
																textElement.fontStyle === "italic"
																	? "normal"
																	: "italic",
														})
													}
													className={
														textElement.fontStyle === "italic"
															? "!bg-transparent !p-0"
															: "!bg-primary/70 !p-0"
													}
												>
													<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
													<path d="M12 5H16" stroke="white" stroke-width="1.5" stroke-linecap="round" />
													<path d="M14 5L10 19" stroke="white" stroke-width="1.5" stroke-linecap="round" />
													<path d="M8 19H12" stroke="white" stroke-width="1.5" stroke-linecap="round" />
													</svg>

												</Button>
												<Button
													type={
														textElement.textDecoration === "underline"
															? "primary"
															: "default"
													}
													size="small"
													onClick={() =>
														onUpdateText(textElement.id, {
															textDecoration:
																textElement.textDecoration === "underline"
																	? "none"
																	: "underline",
														})
													}
													className={
														textElement.textDecoration === "underline"
															? "!bg-transparent !p-0"
															: "!bg-primary/70 !p-0"
													}
												>
														<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
														<path d="M5 20H19" stroke="white" stroke-width="1.5" stroke-linecap="round" />
														<path d="M7 4V11C7 13.7614 9.23858 16 12 16V16C14.7614 16 17 13.7614 17 11V4" stroke="white" stroke-width="1.5" stroke-linecap="round" />
														</svg>

												</Button>
											</Space>
										</div>

										{/* Color Controls */}
										<div>
											<div className="grid grid-cols-2 gap-3">
												<div>
													<div className="text-white/50 text-xs mb-1 block">
														Màu chữ
													</div>
													<div className="w-full flex items-center gap-2 bg-white/10 backdrop-blur-[24px]  rounded-[2px] border border-white/20">
													<ColorPicker
														value={textElement.color}
														onChange={(color) =>
															onUpdateText(textElement.id, {
																color: color.toHexString(),
															})
														}
														className="w-max !bg-transparent !border-none"
													/>
													<span className="text-white text-xs">{textElement.color}</span>
													</div>
												</div>
												<div>
													<div className="text-white/50 text-xs mb-1 block">
														Màu nền
													</div>
													<div className="w-full flex items-center gap-2 bg-white/10 backdrop-blur-[24px]  rounded-[2px] border border-white/20">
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
														className="w-max !bg-transparent !border-none"
													/>
													<span className="text-white text-xs">{textElement.backgroundColor}</span>
													</div>
												</div>
											</div>
										</div>

										{/* Text Rotation Control */}
										<div>
											<div className="text-white/70 text-xs mb-2 block">
												{`Xoay văn bản: ${textElement.rotation}°`}
											</div>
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
												trackStyle={{ backgroundColor: "#858e36" }}
												handleStyle={{ borderColor: "#858e36" }}
											/>
											<div className="flex justify-between text-xs text-white/60 mt-1">
												<span>-180°</span>
												<span>0°</span>
												<span>+180°</span>
											</div>
										</div>

										{/* Text Shadow Settings */}
										<div>
											<div className="text-white/70 text-xs mb-2 uppercase">
												Hiệu ứng bóng đổ
											</div>
											<div className="grid grid-cols-2 gap-3">
												<div>
													<div className="text-white/50 text-xs mb-1 block">
														Màu bóng
													</div>
													<div className="w-full flex items-center gap-2 bg-white/10 backdrop-blur-[24px]  rounded-[2px] border border-white/20">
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
														className="w-max !bg-transparent !border-none"
													/>
													<span className="text-white text-xs">{textElement.shadowColor}</span>
													</div>
												</div>
												<div>
													<div className="text-white/50 text-xs mb-1 block">
														Độ mờ
													</div>
													<div className="w-full flex items-center gap-2 bg-white/10 backdrop-blur-[24px]  rounded-[2px] border border-white/20">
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
														className="w-max !bg-transparent !border-none"
													/>
													</div>
												</div>
											</div>
											{/* Shadow Offset Controls */}
											<div className="grid grid-cols-2 gap-3 mt-3">
												<div>
													<div className="text-white/50 text-xs mb-1 block">
														Offset X
													</div>
													<Input
														type="number"
														min={-50}
														max={50}
														placeholder="X"
														value={textElement.shadowOffsetX}
														onChange={(e) =>
															onUpdateText(textElement.id, {
																shadowOffsetX: Number.parseInt(
																	e.target.value,
																	10
																),
															})
														}
														className="w-full flex items-center gap-2 !bg-white/10 backdrop-blur-[24px]  !rounded-[2px] border !border-white/20"
													/>
												</div>
												<div>
													<div className="text-white/50 text-xs mb-1 block">
														Offset Y
													</div>
													<Input
														type="number"
														min={-50}
														max={50}
														placeholder="Y"
														value={textElement.shadowOffsetY}
														onChange={(e) =>
															onUpdateText(textElement.id, {
																shadowOffsetY: Number.parseInt(
																	e.target.value,
																	10
																),
															})
														}
														className="w-full flex items-center gap-2 !bg-white/10 backdrop-blur-[24px]  !rounded-[2px] border !border-white/20"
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
				<style jsx global>
					{`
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
					`}
				</style>
			</div>
		);
	}
);

TextControls.displayName = "TextControls";

export default TextControls;
