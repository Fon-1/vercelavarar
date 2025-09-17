import dynamic from "next/dynamic";
import { ClientWrapper } from "@/components/ClientWrapper";
import { getFooter, getHeader, getHomePage2 } from "@/libs/data";

// export const fetchCache = "force-no-store";
export const revalidate = 60; // seconds

const HeaderSection = dynamic(() =>
  import("@/components/sections/HeaderSection").then(
    (module) => module.HeaderSection
  )
);
// const CTASection = dynamic(() =>
//   import("@/components/sections/CTASection").then((module) => module.CTASection)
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

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: _locale } = await props.params;

  const header = await getHeader(_locale);
  const footer = await getFooter(_locale);
  const home = await getHomePage2(_locale);
  console.log(home, "home22");
  const cta = home?.cta;
  console.log(cta, "cta");

  return (
    <ClientWrapper>
      <MenuProvider>
        <HeaderSection header={header} locale={_locale} />
        {props.children}
        {/* <CTASection header={header} locale={_locale} cta={cta} /> */}
        <EffectLogo header={header} locale={_locale} />
        <FooterSection footer={footer} />
      </MenuProvider>
    </ClientWrapper>
  );
}
