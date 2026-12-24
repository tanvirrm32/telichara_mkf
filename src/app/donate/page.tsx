import { redirect } from "next/navigation";
import { getTexts } from "@/lib/get-texts";

// Donations are handled on the external site (user decision, 2026-12-24):
// no donation form on this site. Old /donate links redirect there too.
// The target URL is editable in Admin > ওয়েবসাইটের লেখা > অনুদান প্যানেল.
export default async function DonatePage() {
  const d = await getTexts();
  redirect(d.donateUrl);
}
