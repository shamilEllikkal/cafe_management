export const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const resolveImageUrl = (image: string | null | undefined) => {
	if (!image) return null;
	if (/^https?:\/\//i.test(image)) return image;
	const normalizedPath = image.startsWith("/") ? image : `/${image}`;
	return `${API_BASE}${normalizedPath}`;
};

export const ORDER_STATUSES = ["pending", "preparing", "ready", "delivered"] as const;
