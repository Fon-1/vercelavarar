import { list } from "@vercel/blob";
import { setRequestLocale } from "next-intl/server";
import AvatarGenerator from "@/components/avatar-generator/AvatarGenerator";
import { ClientWrapper } from "@/components/ClientWrapper";
import { getAvatarInfo, getAvatarPage } from "@/libs/data";

export default async function Index(props: any) {
  const response = await list();
  console.log(response, "response");
  const { locale } = await props.params;
  setRequestLocale(locale);

  const avatar = await getAvatarPage(locale);
  const avatarInfo = await getAvatarInfo(locale);

  console.log(avatar, "avatar");
  console.log(avatarInfo, "avatarInfo");

  return (
    <>
      <ClientWrapper>
        <AvatarGenerator avatar={avatar} avatarInfo={avatarInfo} />
      </ClientWrapper>
    </>
  );
}
