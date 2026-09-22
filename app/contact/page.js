import { getCompanySettings, toSiteConfig } from "@/lib/cms/site";
import ContactClient from "./ContactClient";

export { contactMetadata as metadata } from "@/lib/seo/pages";

export default async function ContactPage({ searchParams }) {
  const company = await getCompanySettings();
  const params = await searchParams;
  const initial = {
    city: typeof params?.city === "string" ? params.city : "",
    pincode: typeof params?.pincode === "string" ? params.pincode : "",
    subject: typeof params?.subject === "string" ? params.subject : "",
    dealerId: typeof params?.dealer === "string" ? params.dealer : "",
    sourcePage:
      params?.from === "find-a-dealer" ? "/find-a-dealer" : "/contact",
  };
  return <ContactClient siteConfig={toSiteConfig(company)} initial={initial} />;
}
