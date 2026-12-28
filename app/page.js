import { notFound } from "next/navigation";
import Invitation from "@/components/Invitation";
import { cardId } from "@/lib/config";
import { getMedia, getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }) {
  const { to, c } = await searchParams;
  const card = cardId(c);
  const cfg = await getSettings(card);
  if (!cfg) notFound();
  const media = await getMedia(card);
  const theme = `:root{--red:${cfg.red};--red2:${cfg.red2};--cream:${cfg.cream};--gold:${cfg.gold}}`;
  return (
    <>
      <style>{theme}</style>
      <Invitation card={card} cfg={cfg} media={media} guest={typeof to === "string" ? to : ""} />
    </>
  );
}
