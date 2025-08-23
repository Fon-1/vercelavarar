/* eslint-disable @next/next/no-img-element */
// app/share/[id]/page.tsx

import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

const hashtags = [
	"#FandomYeuNuoc",
	"#TuHaoVietNam",
	"#80DepLam",
	"#MasteriseGroup",
	"#LifeatMasterise",
];

type Props = {
	params: Promise<{ locale: string }>;
	searchParams: { url?: string };
};

export async function generateMetadata(props: Props): Promise<Metadata> {
	const imageUrl = props.searchParams.url || "";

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
			images: [imageUrl],
		},
		twitter: {
			card: "summary_large_image",
			description: hashTagString.trim(),
			title:
				"Hãy để avatar của bạn nói thay trái tim yêu nước và chung tay cùng Masterise Group xây dựng Việt Nam bền vững 🏢✨",
			images: [imageUrl],
		},
	};
}

export default async function SharePage({ params, searchParams }: Props) {
	const { locale } = await params;
	const imageUrl = searchParams.url;

	setRequestLocale(locale);

	return (
		<div className="w-full h-full flex items-center justify-center max-h-[100vh]">
			<img
				src={imageUrl}
				alt="Shared avatar"
				className="w-auto h-full rounded-lg shadow-lg object-contain"
			/>
		</div>
	);
}
