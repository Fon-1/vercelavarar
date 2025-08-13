/**
 * Utility functions for image export and manipulation
 */

export interface ExportOptions {
	width: number;
	height: number;
	quality?: number;
	format?: "png" | "jpeg" | "webp";
}

/**
 * Export the avatar frame as an image
 */
export const exportAvatarImage = async (
	frameElement: HTMLDivElement,
	options: ExportOptions = {
		width: 800,
		height: 800,
		quality: 0.9,
		format: "png",
	}
): Promise<string> => {
	return new Promise((resolve, reject) => {
		try {
			// Create a canvas element
			const canvas = document.createElement("canvas");
			const ctx = canvas.getContext("2d");

			if (!ctx) {
				reject(new Error("Could not get canvas context"));
				return;
			}

			// Set canvas dimensions
			canvas.width = options.width;
			canvas.height = options.height;

			// Load the frame image
			const frameImg = new Image();
			frameImg.crossOrigin = "anonymous";

			frameImg.onload = () => {
				try {
					// Draw the frame image
					ctx.drawImage(
						frameImg,
						0,
						0,
						options.width,
						options.height
					);

					// Find the uploaded image element
					const uploadedImg = frameElement.querySelector(
						'img[src^="data:"]'
					) as HTMLImageElement;

					if (uploadedImg) {
						// Load the uploaded image
						const userImg = new Image();
						userImg.crossOrigin = "anonymous";

						userImg.onload = () => {
							try {
								// Calculate the center position for the user image
								const centerX = options.width / 2;
								const centerY = options.height / 2;
								const userImgSize =
									Math.min(options.width, options.height) *
									0.6; // 60% of canvas size

								// Get transform values from the uploaded image
								const transform = uploadedImg.style.transform;
								let scale = 1;
								let rotation = 0;
								let flipX = 1;

								// Parse transform values
								if (transform) {
									const scaleMatch =
										transform.match(/scale\(([^)]+)\)/);
									const rotateMatch =
										transform.match(/rotate\(([^)]+)deg\)/);
									const flipMatch =
										transform.match(/scaleX\(([^)]+)\)/);

									if (scaleMatch && scaleMatch[1])
										scale = parseFloat(scaleMatch[1]);
									if (rotateMatch && rotateMatch[1])
										rotation = parseFloat(rotateMatch[1]);
									if (flipMatch && flipMatch[1])
										flipX = parseFloat(flipMatch[1]);
								}

								// Apply transformations
								ctx.save();
								ctx.translate(centerX, centerY);
								ctx.rotate((rotation * Math.PI) / 180);
								ctx.scale(scale * flipX, scale);

								// Draw the user image centered
								const imgX = -userImgSize / 2;
								const imgY = -userImgSize / 2;
								ctx.drawImage(
									userImg,
									imgX,
									imgY,
									userImgSize,
									userImgSize
								);

								ctx.restore();

								// Convert to data URL
								const dataUrl = canvas.toDataURL(
									`image/${options.format}`,
									options.quality
								);

								resolve(dataUrl);
							} catch (error) {
								reject(error);
							}
						};

						userImg.onerror = () => {
							reject(new Error("Failed to load uploaded image"));
						};

						userImg.src = uploadedImg.src;
					} else {
						// No uploaded image, just export the frame
						const dataUrl = canvas.toDataURL(
							`image/${options.format}`,
							options.quality
						);
						resolve(dataUrl);
					}
				} catch (error) {
					reject(error);
				}
			};

			frameImg.onerror = () => {
				reject(new Error("Failed to load frame image"));
			};

			frameImg.src = "/assets/images/frame.png";
		} catch (error) {
			reject(error);
		}
	});
};

/**
 * Download the exported image
 */
export const downloadImage = (
	dataUrl: string,
	filename: string = "avatar.png"
): void => {
	const link = document.createElement("a");
	link.href = dataUrl;
	link.download = filename;
	document.body.appendChild(link);
	link.click();
	document.body.removeChild(link);
};

/**
 * Share image to social media (basic implementation)
 */
export const shareToSocial = async (
	dataUrl: string,
	text: string = "Check out my new avatar!"
): Promise<void> => {
	if (navigator.share) {
		try {
			// Convert data URL to blob for sharing
			const response = await fetch(dataUrl);
			const blob = await response.blob();
			const file = new File([blob], "avatar.png", { type: "image/png" });

			await navigator.share({
				title: "My Avatar",
				text: text,
				files: [file],
			});
		} catch (error) {
			console.error("Error sharing:", error);
			// Fallback to download
			downloadImage(dataUrl);
		}
	} else {
		// Fallback for browsers that don't support Web Share API
		downloadImage(dataUrl);
	}
};
