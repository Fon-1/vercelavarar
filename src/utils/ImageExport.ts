/**
 * Utility functions for image export and manipulation
 */
import { toJpeg, toPng } from "html-to-image";

export type ExportOptions = {
	width: number;
	height: number;
	quality?: number;
	format?: "png" | "jpeg" | "webp";
};

/**
 * Export the avatar frame as an image
 */
export const exportAvatarImage = async (
	frameElement: HTMLDivElement,
	bestQuality?: boolean
): Promise<string> => {
	return new Promise((resolve, reject) => {
		try {
			(!bestQuality
				? toJpeg(frameElement, { quality: 0.5 })
				: toPng(frameElement, { quality: 0.95 })
			)
				.then((dataUrl) => {
					resolve(dataUrl);
				})
				.catch((err) => {
					console.error("oops, something went wrong!", err);
					reject(err);
				});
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
				text,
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
