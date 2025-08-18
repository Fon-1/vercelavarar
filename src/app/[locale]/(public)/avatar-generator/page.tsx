import { setRequestLocale } from "next-intl/server";
import AvatarGenerator from "@/components/avatar-generator/AvatarGenerator";
import { ClientWrapper } from "@/components/ClientWrapper";
import { getAvatarPage } from "@/libs/data";

export default async function Index(props: any) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const avatar = await getAvatarPage(locale);
  console.log(avatar, "avatar");

  return (
    <>
      <ClientWrapper>
        <AvatarGenerator avatar={avatar} />
      </ClientWrapper>
    </>
  );
}
