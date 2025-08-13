import { setRequestLocale } from "next-intl/server";
import AvatarGenerator from "@/components/avatar-generator/AvatarGenerator";
import { ClientWrapper } from "@/components/ClientWrapper";

export default async function Index(props: any) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  return (
    <>
      <ClientWrapper>
        <AvatarGenerator />
      </ClientWrapper>
    </>
  );
}
