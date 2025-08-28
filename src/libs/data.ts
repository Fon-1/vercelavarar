import { BaseXHR } from "@/utils/Axios";

export async function getHeader(locale: string) {
  const { data } = await BaseXHR.$get(
    "/api/header?populate[logo]=1&populate[menu][populate]=*&populate[cta][populate]=*",
    { locale }
  );
  return data.data;
}

export async function getFooter(locale: string) {
  const { data } = await BaseXHR.$get(
    "/api/footer?populate[logo]=1&populate[headquarters][populate]=*&populate[list_social][populate]=*",
    { locale }
  );
  return data.data;
}

export async function getListLanguages() {
  const { data } = await BaseXHR.$get("/api/i18n/locales");
  return data.data;
}

export async function getHomePage(locale: string) {
  const { data } = await BaseXHR.$get(
    "/api/home?populate[slider_banner][populate]=*&populate[introduce][populate]=*&populate[vision_and_mission]=1&populate[core_values][populate][list_item][populate]=image&populate[development_journey][populate][list_item][sort]=title:desc&populate[field_of_activity][populate][list_item][populate]=image&populate[operations_team][populate][list_item][populate]=image&populate[masterise_info][populate]=image&populate[partner][populate][list_logo_partner][populate]=logo&populate[development_journey][populate]=image",
    { locale }
  );
  return data.data;
}

export async function getHomePage2(locale2: string) {
  const { data } = await BaseXHR.$get(
    "/api/home-detail?populate[community_activities][populate][list_image][populate]=*&populate[gift][populate][list_item][populate]=*&populate[info_banner][populate]=*&populate[news][populate][posts][populate]=*&populate[news][populate][posts][sort][0]=date:desc&populate[podcards][populate][podcarts][populate]=*&populate[podcards][populate][podcarts][sort][0]=order:asc&populate[cta][populate]=*&populate[exhibition][populate][list_exhibition][populate]=*",
    { locale: locale2 }
  );
  return data.data;
}

export async function getAvatarPage(locale3: string) {
  const { data } = await BaseXHR.$get("/api/avatars", { locale: locale3 });
  return data.data;
}

// export async function updateAvatarPage(
//   id: string,
//   payload: {
//     total_created?: string;
//     total_downloads?: string;
//     total_shared?: string;
//     locale?: string;
//   }
// ) {
//   const { data } = await BaseXHR.$put(`/api/avatars/${id}`, {
//     data: payload, // <-- truyền nguyên object vào
//   });

//   return data.data;
// }

export async function getAvatarInfo(locale: string) {
  const { data } = await BaseXHR.$get(
    "/api/create-avatar?populate[header][populate]=*&populate[content][populate][photo_section][populate]=*&populate[content][populate][adjust_photo][populate]=*&populate[content][populate][add_text][populate]=*&populate[share_avatar][populate]=*&populate[content][populate]=cover_frame",
    { locale }
  );
  return data.data;
}

export async function getNewsDetail(locale: string, id: string) {
  const { data } = await BaseXHR.$get(`/api/posts/${id}?populate=*`, {
    locale,
  });
  return data.data;
}
