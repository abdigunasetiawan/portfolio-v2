import Link from "next/link";
import Icon from "@/components/Icon";
import { getLanguage } from "@/text/server";

export async function generateMetadata() {
  const { text } = await getLanguage();
  return { title: text.meta.notFound };
}

export default async function NotFound() {
  const { text, to } = await getLanguage();

  return (
    <section suppressHydrationWarning className="wrap enter flex min-h-[70svh] flex-col items-center justify-center text-center">
      <h1 className="title">{text.notFound.title}</h1>
      <p className="mt-3 text-muted">{text.notFound.text}</p>
      <Link href={to("/")} className="btn btn-solid mt-7">
        <Icon name="arrow-left" className="nudge size-4 [--nudge:-3px_0]" />
        {text.notFound.home}
      </Link>
    </section>
  );
}
