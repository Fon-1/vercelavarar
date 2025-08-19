/* eslint-disable jsx-a11y/label-has-associated-control */
import { memo } from "react";

type ImageControlsProps = {
	imageScale: number;
	imageRotation: number;
	imageFlip: boolean;
	onScaleChange: (scale: number) => void;
	onRotationChange: (rotation: number) => void;
	onFlipChange: (flip: boolean) => void;
	onResetScale: () => void;
	onResetRotation: () => void;
};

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
						<i className="fal fa-search-plus text-white text-lg"></i>
						Thu phóng:
{' '}
{Math.round(imageScale * 100)}
%
					</label>
					<input
						type="range"
						min="0.5"
						max="2"
						step="0.1"
						value={imageScale}
						onChange={(e) => onScaleChange(Number.parseFloat(e.target.value))}
						className="w-full h-1 bg-white/20 rounded-[20px]  appearance-none cursor-pointer slider-custom"
					/>
				</div>

				{/* Rotation Control */}
				<div>
					<label className="block text-sm font-medium text-white mb-3 flex items-center gap-3">
						<svg
							width="16"
							height="16"
							viewBox="0 0 16 16"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<g clipPath="url(#clip0_12660_2587)">
								<path
									d="M9.19056 4L9.72052 5.33477C9.21828 5.05174 8.62956 4.88889 8.00008 4.88889C6.15913 4.88889 4.66675 6.28178 4.66675 8C4.66675 8.27658 4.70542 8.54473 4.77799 8.8M6.80961 12L6.27962 10.6652C6.78187 10.9483 7.3706 11.1111 8.00008 11.1111C9.84103 11.1111 11.3334 9.71822 11.3334 8C11.3334 7.72342 11.2947 7.45527 11.2222 7.2"
									stroke="white"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<circle cx="7.99992" cy="7.99992" r="6.66667" stroke="white" />
							</g>
							<defs>
								<clipPath id="clip0_12660_2587">
									<rect width="16" height="16" fill="white" />
								</clipPath>
							</defs>
						</svg>

						{`Xoay: ${imageRotation}°`}
					</label>
					<input
						type="range"
						min="-180"
						max="180"
						step="1"
						value={imageRotation}
						onChange={(e) =>
							onRotationChange(Number.parseInt(e.target.value, 10))}
						className="w-full h-1 bg-white/20 rounded-[20px]  appearance-none cursor-pointer slider-custom"
					/>
				</div>

				{/* Flip Control */}
				<div>
					<label className="block text-sm font-medium text-white mb-3 flex items-center gap-3">
						<svg
							width="16"
							height="16"
							viewBox="0 0 16 16"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<g clipPath="url(#clip0_12660_2596)">
								<path
									d="M12.0001 1.33325H4.00008C2.52732 1.33325 1.33341 2.52716 1.33341 3.99992V11.9999C1.33341 13.4727 2.52732 14.6666 4.00008 14.6666H12.0001C13.4728 14.6666 14.6667 13.4727 14.6667 11.9999V3.99992C14.6667 2.52716 13.4728 1.33325 12.0001 1.33325Z"
									stroke="white"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M9.33341 4.66675L10.6667 6.00008M10.6667 6.00008L9.33341 7.33341M10.6667 6.00008L5.33341 6.00008"
									stroke="white"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
								<path
									d="M6.66659 11.3333L5.33325 9.99992M5.33325 9.99992L6.66659 8.66659M5.33325 9.99992L10.6666 9.99992"
									stroke="white"
									strokeLinecap="round"
									strokeLinejoin="round"
								/>
							</g>
							<defs>
								<clipPath id="clip0_12660_2596">
									<rect width="16" height="16" fill="white" />
								</clipPath>
							</defs>
						</svg>
						Lật ngang
					</label>
					<button
						type="button"
						onClick={() => onFlipChange(!imageFlip)}
						className={` rounded-[2px] cursor-pointer w-9 h-9 flex items-center justify-center  font-medium ${
							imageFlip
								? "bg-white/20 text-primary shadow-lg"
								: "bg-white/20 text-white hover:bg-white/30 border border-white/30"
						}`}
					>
						<svg
							className="w-6 h-6"
							width="24"
							height="24"
							viewBox="0 0 24 24"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M15 5L18 8M18 8L15 11M18 8L6 8"
								stroke="white"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
							<path
								d="M9 19L6 16M6 16L9 13M6 16L18 16"
								stroke="white"
								strokeWidth="1.5"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
						</svg>
					</button>
				</div>

				{/* Reset Controls */}
				<div className="flex gap-3 pt-4">
					<button
						type="button"
						onClick={onResetScale}
						className="flex-1 px-4 py-3 bg-white/20 text-white text-xs cursor-pointer rounded-[2px] hover:bg-white/30 transition-all duration-300 flex items-center uppercase justify-center gap-3 border border-white/30 hover:border-white/50 font-medium"
					>
						<i className="fal fa-search-minus text-lg"></i>
						Reset thu phóng
					</button>
					<button
						type="button"
						onClick={onResetRotation}
						className="flex-1 px-4 py-3 bg-white text-primary uppercase text-xs cursor-pointer rounded-[2px] hover:bg-white/30 transition-all duration-300 flex items-center justify-center gap-3 border border-white/30 hover:border-white/50 font-medium"
					>
						<svg
							width="17"
							height="16"
							viewBox="0 0 17 16"
							fill="none"
							xmlns="http://www.w3.org/2000/svg"
						>
							<path
								d="M9.69056 4L10.2205 5.33477C9.71828 5.05174 9.12956 4.88889 8.50008 4.88889C6.65913 4.88889 5.16675 6.28178 5.16675 8C5.16675 8.27658 5.20542 8.54473 5.27799 8.8M7.30961 12L6.77962 10.6652C7.28187 10.9483 7.8706 11.1111 8.50008 11.1111C10.341 11.1111 11.8334 9.71822 11.8334 8C11.8334 7.72342 11.7947 7.45527 11.7222 7.2"
								stroke="#765C3B"
								strokeLinecap="round"
								strokeLinejoin="round"
							/>
							<circle cx="8.49992" cy="7.99992" r="6.66667" stroke="#765C3B" />
						</svg>
						Reset xoay
					</button>
				</div>

				{/* Custom Slider Styling */}
				<style jsx>
					{`
						.slider-custom::-webkit-slider-thumb {
							appearance: none;
							height: 16px;
							width: 16px;
							border-radius: 50%;
							background: #fff;
							cursor: pointer;
							box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
						}
						.slider-custom::-moz-range-thumb {
							height: 16px;
							width: 16px;
							border-radius: 50%;
							background: #fff;
							cursor: pointer;
							border: none;
							box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
						}
					`}
				</style>
			</div>
		);
	}
);

ImageControls.displayName = "ImageControls";

export default ImageControls;
