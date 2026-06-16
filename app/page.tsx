import { readConfig } from "@/lib/data";
import HomeClient from "@/components/HomeClient";

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function Home() {
  const config = readConfig();
  return (
    <HomeClient
      about={config.about}
      name={config.name}
      title={config.title}
      tagline={config.tagline}
      experience={config.experience}
      projects={config.projects}
      socialLinks={config.socialLinks}
      footerText={config.footerText}
    />
  );
}