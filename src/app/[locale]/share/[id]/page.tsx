/* eslint-disable @next/next/no-img-element */
// app/share/[id]/page.tsx

import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

type Props = { params: Promise<{ locale: string; id: string }> };

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { id } = await props.params;

  const imageUrl = `${process.env.NEXT_PUBLIC_BASE_URL}/uploads/${id}.png`;

  return {
    title: "My Avatar",
    description:
      "Hãy để avatar của bạn nói thay trái tim yêu nước và chung tay cùng Masterise Group xây dựng Việt Nam bền vững",
    openGraph: {
      title: "My Avatar",
      description:
        "Hãy để avatar của bạn nói thay trái tim yêu nước và chung tay cùng Masterise Group xây dựng Việt Nam bền vững",
      images: [imageUrl],
    },
    twitter: {
      card: "summary_large_image",
      title: "My Avatar",
      description:
        "Hãy để avatar của bạn nói thay trái tim yêu nước và chung tay cùng Masterise Group xây dựng Việt Nam bền vững",
      images: [imageUrl],
    },
  };
}

export default async function SharePage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  return (
    <div className="flex items-center justify-center min-h-screen">
      <img
        src={`/uploads/${id}.png`}
        alt="Shared avatar"
        className="rounded-lg shadow-lg"
      />
    </div>
  );
}
