import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from "@/lib/og";

export const alt = "Sobre o Partidinha | Startup de Sports Tech, Negócio e Time";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

export default function Image() {
  return renderOgImage({
    eyebrow: "Startup de Sports Tech",
    title: "Construindo a rede social dos atletas de final de semana",
  });
}
