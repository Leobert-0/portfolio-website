import { ProfileIntro } from "@/components/profile/ProfileIntro";
import { SocialLinks } from "@/components/profile/SocialLinks";
import { profile } from "@/content/profile";

export function ProfilePanel() {
  return (
    <div className="contents split:sticky split:top-0 split:-mb-px split:flex split:h-dvh split:flex-col split:self-start">
      <ProfileIntro />

      <div
        aria-hidden="true"
        className="mt-actions-nav flex items-center gap-entries px-gutter split:flex-col split:items-start split:gap-0"
      >
        {["w-12", "w-20", "w-16"].map((width) => (
          <div key={width} className="flex h-11 items-center gap-[13px] split:h-[39px]">
            <span className="hidden h-px w-[29px] bg-rule split:block" />
            <span className={`h-2 rounded-thumb bg-rule ${width}`} />
          </div>
        ))}
      </div>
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
