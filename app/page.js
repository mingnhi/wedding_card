import Invitation from "@/components/Invitation";
import { getMedia, getSettings } from "@/lib/db";

export const dynamic = "force-dynamic";

export default async function Page({ searchParams }) {
  const { to } = await searchParams;
  const [media, cfg] = await Promise.all([getMedia(), getSettings()]);
  const theme = `:root{--red:${cfg.red};--red2:${cfg.red2};--cream:${cfg.cream};--gold:${cfg.gold}}`;
  return (
    <>
      <style>{theme}</style>
      <Invitation cfg={cfg} media={media} guest={typeof to === "string" ? to : ""} />
    </>
  );
}