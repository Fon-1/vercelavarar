/* eslint-disable @next/next/no-img-element */
"use client";

import { memo } from "react";
import { useMenu } from "@/contexts";
import { Link } from "@/libs/I18nNavigation";

type Props = {
	header: any;
	locale: string;
};

export const EffectLogo = memo(({ header, locale }: Props) => {
	const { isMenuOpen } = useMenu();

	console.log(header, "header");
	return (
		<>
			<div
				className={`header-logo pointer-events-none h-screen fixed top-0 left-0 py-4 w-full z-5000 flex justify-center transition-all duration-500 ease-in-out ${
					isMenuOpen ? "opacity-0 invisible" : "opacity-100 visible"
				}`}
			>
				<Link locale={locale} href="/">
					<img
						src={header?.logo?.url}
						alt=""
						className="object-contain cursor-pointer pointer-events-auto h-[42px] w-auto"
					/>
				</Link>
			</div>
		</>
	);
});
