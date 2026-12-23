import { getSettings } from "./db";
import { buildTexts, type Texts } from "./texts";

// All public-site texts, with admin-saved values overriding registry defaults.
export async function getTexts(): Promise<Texts> {
  const settings = await getSettings();
  return buildTexts(settings);
}
