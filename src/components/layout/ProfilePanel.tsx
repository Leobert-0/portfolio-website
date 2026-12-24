import { ProfileIntro } from "@/components/profile/ProfileIntro";
import { SectionNav } from "@/components/profile/SectionNav";
import { SocialLinks } from "@/components/profile/SocialLinks";
import { profile } from "@/content/profile";
import { sections } from "@/content/sections";

export function ProfilePanel() {
  return (
    <div className="contents split:sticky split:top-0 split:-mb-px split:flex split:h-dvh split:flex-col split:self-start">
      <ProfileIntro />
      <SectionNav sections={sections} />
      <SocialLinks links={profile.contactLinks} />
      <div
        data-landscape-slot
        aria-hidden="true"
        className="landscape-slot col-start-1 row-start-1 mt-[8px] h-[115px] w-full medium:w-2/5 medium:justify-self-end split:mt-heading-content split:min-h-0 split:w-full split:flex-1"
      >
        <div className="h-full w-full bg-row split:h-auto split:max-w-[200cqh] split:aspect-[2/1]" />
      </div>
    </div>
  );
}
