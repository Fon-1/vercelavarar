import { redirect } from "next/navigation";

type IIndexProps = {
  params: Promise<{ locale: string }>;
};

export default async function Index(props: IIndexProps) {
  const { locale } = await props.params;

  redirect(locale === "vi" ? "/avatar-generator" : `/${locale}/avatar-generator`);
}
