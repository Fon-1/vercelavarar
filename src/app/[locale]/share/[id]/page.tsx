/* eslint-disable @next/next/no-img-element */
// app/share/[id]/page.tsx

import { setRequestLocale } from "next-intl/server";

type Props = { params: { id: string } };

export async function generateMetadata(props: {
	params: { locale: string; id: string };
}) {
	const { locale, id } = await props.params;
	setRequestLocale(locale);

	const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/uploads/${id}.png`;

	return {
		title: "My Avatar",
		description: "Tôi vừa tạo avatar mới với LUMIERE MIDTOWN!",
		openGraph: {
			title: "My Avatar",
			description: "Tôi vừa tạo avatar mới với LUMIERE MIDTOWN!",
			images: [imageUrl],
		},
		twitter: {
			card: "summary_large_image",
			title: "My Avatar",
			description: "Tôi vừa tạo avatar mới với LUMIERE MIDTOWN!",
			images: [imageUrl],
		},
	};
}

export default function SharePage({ params }: Props) {
	return (
		<div className="flex items-center justify-center min-h-screen">
			<img
				src={`/uploads/${params.id}.png`}
				alt="Shared avatar"
				className="rounded-lg shadow-lg"
			/>
		</div>
	);
}
