import { setRequestLocale } from "next-intl/server";

import { ClientWrapper } from "@/components/ClientWrapper";

export default async function Index(props: any) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <>
      <ClientWrapper>
        <div>hhh</div>
      </ClientWrapper>
    </>
  );
}
