/* eslint-disable react-dom/no-dangerously-set-innerhtml */
/* eslint-disable @next/next/no-img-element */
import React, { memo } from "react";

type Props = {
	home?: any;
};

export const SloganSection = memo(({ home }: Props) => {
	return (
		<section
			id="slogan"
			className="slogan-section relative bg-accent pt-16 md:pt-30"
		>
			<img
				src="/assets/images/pattern-story.png"
				alt=""
				className="pointer-events-none absolute top-0 left-1/2 z-20 h-auto w-[45%] -translate-x-1/2 object-contain"
			/>
			<div className="container_frame relative">
				<div className="mx-auto mb-6 text-center text-3xl leading-[1.3] font-bold text-primary uppercase md:text-5xl">
					{home?.masterise_info?.title}
				</div>
				<div className="mx-auto grid w-full grid-cols-2 gap-5 md:w-6/10 md:gap-10">
					<div
						className=" border-r border-primary/20 pr-5 text-right text-sm leading-[1.3] text-primary uppercase md:pr-10 md:text-3xl"
						dangerouslySetInnerHTML={{
							__html: home?.masterise_info?.left_text || "",
						}}
					/>
					<div
						className="pt-4 text-sm leading-[1.3] text-primary uppercase md:text-3xl"
						dangerouslySetInnerHTML={{
							__html: home?.masterise_info?.right_text || "",
						}}
					/>
				</div>
			</div>
			<img
				className="mt-4 h-auto w-full md:mt-[-30px]"
				src={home?.masterise_info?.image?.url}
				alt=""
			/>
		</section>
	);
});
