/* eslint-disable style/multiline-ternary */
/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

const hashtags = [
	"#FandomYeuNuoc",
	"#TuHaoVietNam",
	"#80DepLam",
	"#MasteriseGroup",
	"#LifeatMasterise",
];

type PageProps = {
	params: Promise<{ locale: string }>;
	searchParams: Promise<{ url: string }>;
};

export async function generateMetadata({
	searchParams,
}: PageProps): Promise<Metadata> {
	const searchP = await searchParams;
	const imageUrl = await searchP.url;

	const hashTagString = hashtags.length
		? hashtags.map((h) => (h.startsWith("#") ? h : `#${h}`)).join(" ")
		: "";

	return {
		title:
			"Hãy để avatar của bạn nói thay trái tim yêu nước và chung tay cùng Masterise Group xây dựng Việt Nam bền vững 🏢✨",
		description: hashTagString.trim(),
		openGraph: {
			description: hashTagString.trim(),
			title:
				"Hãy để avatar của bạn nói thay trái tim yêu nước và chung tay cùng Masterise Group xây dựng Việt Nam bền vững 🏢✨",
			images: imageUrl ? [imageUrl] : [],
		},
		twitter: {
			card: "summary_large_image",
			description: hashTagString.trim(),
			title:
				"Hãy để avatar của bạn nói thay trái tim yêu nước và chung tay cùng Masterise Group xây dựng Việt Nam bền vững 🏢✨",
			images: imageUrl ? [imageUrl] : [],
		},
	};
}

export default async function SharePage({ params, searchParams }: PageProps) {
	const { locale } = await params;
	const searchP = await searchParams;
	const imageUrl = await searchP.url;

	setRequestLocale(locale);

	return (
		<div className="w-full h-full flex items-center justify-center max-h-[100vh]">
			{imageUrl ? (
				<img
					src={imageUrl}
					alt="Shared avatar"
					className="w-auto h-full rounded-lg shadow-lg object-contain"
				/>
			) : (
				<p>No image found</p>
			)}
		</div>
	);
}
