import dynamic from "next/dynamic";
import { ClientWrapper } from "@/components/ClientWrapper";
import { getFooter, getHeader } from "@/libs/data";

export const revalidate = 0;

const HeaderSection = dynamic(() =>
  import("@/components/sections/HeaderSection").then(
    (module) => module.HeaderSection
  )
);
// const CTASection = dynamic(() =>
// 	import("@/components/sections/CTASection").then((module) => module.CTASection)
// );
const FooterSection = dynamic(() =>
  import("@/components/sections/FooterSection").then(
    (module) => module.FooterSection
  )
);

const MenuProvider = dynamic(() =>
  import("@/contexts/MenuContext").then((module) => module.MenuProvider)
);

const EffectLogo = dynamic(() =>
  import("@/components/sections/EffectLogo").then((module) => module.EffectLogo)
);
// const CTASection = dynamic(() =>
//   import("@/components/sections/CTASection").then((module) => module.CTASection)
// );

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: _locale } = await props.params;

  const header = await getHeader(_locale);
  const footer = await getFooter(_locale);

  return (
    <ClientWrapper>
      <MenuProvider>
        <HeaderSection header={header} locale={_locale} />
        {props.children}
        {/* <CTASection header={header} locale={_locale} /> */}
        <EffectLogo header={header} locale={_locale} />
        <FooterSection footer={footer} />
      </MenuProvider>
    </ClientWrapper>
  );
}
