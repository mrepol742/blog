import type { MediaValue } from "emdash";

/**
 * Width and height to request for an image shown at most `maxWidth` CSS pixels
 * wide. Keeps the original ratio (passing only `width` to `<Image>` would crop)
 * and never upscales. Returns nothing when the original size is unknown.
 */
export function fitImage(image: MediaValue | string | undefined, maxWidth: number) {
	if (!image || typeof image === "string" || !image.width || !image.height) return {};
	const width = Math.min(maxWidth, image.width);
	return { width, height: Math.round((width * image.height) / image.width) };
}
