import Typograf from "typograf";

const tp = new Typograf({ locale: ["ru"] });

export function typograf(text: string): string {
  if (!text) return "";
  return tp.execute(text);
}
