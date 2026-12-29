import { notFound } from "next/navigation";
import Invitation from "@/components/Invitation";
import { FONTS, cardId } from "@/lib/config";
import { getMedia, getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }) {
  const { to, c } = await searchParams;
  const card = cardId(c);
  const cfg = await getSettings(card);
  if (!cfg) notFound();
  const media = await getMedia(card);
  const colors = ["red", "red2", "cream", "gold", "ink", "name", "outer"].map((k) => `--${k}:${cfg[k]}`);
  const fonts = [["name", "fontName"], ["title", "fontTitle"], ["body", "fontBody"]].map(([v, k]) => `--font-${v}:'${FONTS[k][cfg[k]]}'`);
  const image = media["nen-ngoai"] ? `body{background:var(--outer) url("${media["nen-ngoai"]}") center/cover fixed}` : "";
  const theme = `:root{${[...colors, ...fonts].join(";")}}${image}`;
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: theme }} />
      <Invitation card={card} cfg={cfg} media={media} guest={typeof to === "string" ? to : ""} />
    </>
  );
}