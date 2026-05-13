import { setRequestLocale } from "next-intl/server";
import AvatarGenerator from "@/components/avatar-generator/AvatarGenerator";
import { ClientWrapper } from "@/components/ClientWrapper";
import { getAvatarInfo, getAvatarPage } from "@/libs/data";

export const dynamic = "force-dynamic";

const fallbackAvatar = [{ total_created: 0 }];

const fallbackAvatarInfo = {
  title_page: "Create Avatar",
  content: {
    photo_section: {
      title: "Upload photo",
      description: "Drag and drop images here or <b>select file</b>",
      title_btn_up: "Select photo",
    },
    adjust_photo: {
      title: "Adjust photo",
      zoom_btn_title: "Zoom",
      spin_btn_title: "Rotate",
      flip_btn_title: "Flip horizontal",
      zoom_reset_btn_title: "Reset zoom",
      rotary_reset_btn_title: "Reset rotation",
    },
    add_text: {
      title: "Add text",
      title_btn_add: "Add new text",
      added_item_title: "Added text",
    },
  },
  header: {
    created_item_title: "Created",
  },
  share_avatar: {
    title: "Share Avatar",
    title_btn_down: "Download Cover Frame",
    title_social: "Choose a social channel to share",
    title_hashtags: "Hashtags will be added automatically",
  },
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

export default async function Index(props: any) {
  const { locale } = await props.params;
  setRequestLocale(locale);

  const [avatar, avatarInfo] = await Promise.all([
    withFallback(getAvatarPage(locale), fallbackAvatar),
    withFallback(getAvatarInfo(locale), fallbackAvatarInfo),
  ]);

  return (
    <>
      <ClientWrapper>
        <AvatarGenerator avatar={avatar} avatarInfo={avatarInfo} locale={locale} />
      </ClientWrapper>
    </>
  );
}
