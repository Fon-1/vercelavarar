import nextDynamic from "next/dynamic";
import { ClientWrapper } from "@/components/ClientWrapper";
import { getFooter, getHeader } from "@/libs/data";

export const dynamic = "force-dynamic";

const fallbackHeader = {
  logo: {
    url: "/assets/images/logohome.svg",
  },
  menu: [],
  phone: "",
};

const fallbackFooter = {
  copyright: "© 2025 Masterise Homes. All rights reserved",
  headquarters: [
    {
      title: "TRỤ SỞ CHÍNH TP. HÀ NỘI",
      info_details: [
        {
          title: "ĐỊA CHỈ",
          content:
            "Mặt tiền đường Liên Phường thuộc The Global City, Đường Đỗ Xuân Hợp, Phường An Phú, Quận 2, TP. Thủ Đức, TP. Hồ Chí Minh",
        },
        {
          title: "HOTLINE",
          content: "(+84) 123 456 789",
        },
        {
          title: "LIÊN HỆ",
          content: "Sale@masterisehomes.com",
        },
      ],
    },
    {
      title: "VĂN PHÒNG ĐẠI DIỆN TẠI TP. HCM",
      info_details: [
        {
          title: "ĐỊA CHỈ",
          content:
            "Mặt tiền đường Liên Phường thuộc The Global City, Đường Đỗ Xuân Hợp, Phường An Phú, Quận 2, TP. Thủ Đức, TP. Hồ Chí Minh",
        },
        {
          title: "HOTLINE",
          content: "(+84) 123 456 789",
        },
        {
          title: "LIÊN HỆ",
          content: "Sale@masterisehomes.com",
        },
      ],
    },
  ],
  list_social: [],
};

async function withFallback<T>(promise: Promise<T>, fallback: T): Promise<T> {
  try {
    return await Promise.race([
      promise,
      new Promise<T>((resolve) => {
        setTimeout(() => resolve(fallback), 5000);
      }),
    ]);
  } catch {
    return fallback;
  }
}

const HeaderSection = nextDynamic(() =>
  import("@/components/sections/HeaderSection").then(
    (module) => module.HeaderSection
  )
);
// const CTASection = dynamic(() =>
//   import("@/components/sections/CTASection").then((module) => module.CTASection)
// );
const FooterSection = nextDynamic(() =>
  import("@/components/sections/FooterSection").then(
    (module) => module.FooterSection
  )
);

const MenuProvider = nextDynamic(() =>
  import("@/contexts/MenuContext").then((module) => module.MenuProvider)
);

const EffectLogo = nextDynamic(() =>
  import("@/components/sections/EffectLogo").then((module) => module.EffectLogo)
);

export default async function Layout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: _locale } = await props.params;

  const [header, footer] = await Promise.all([
    withFallback(getHeader(_locale), fallbackHeader),
    withFallback(getFooter(_locale), fallbackFooter),
  ]);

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
