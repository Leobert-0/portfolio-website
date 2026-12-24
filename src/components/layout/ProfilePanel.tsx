import { profile } from "@/content/profile";

export function ProfilePanel() {
  return (
    <div className="contents split:sticky split:top-0 split:-mb-px split:flex split:h-dvh split:flex-col split:self-start">
      <header className="col-start-1 px-gutter pt-panel-y medium:row-start-1 split:pr-[1cqw] wide:pr-[2cqw]">
        <h1 className="text-name text-title wrap-anywhere medium:w-3/5 split:w-full">
          {profile.name}
        </h1>
        <p className="mt-name-title text-role text-title">{profile.title}</p>
        <p className="mt-title-intro max-w-[31ch] text-intro">{profile.introduction}</p>
        <div aria-hidden="true" className="mt-intro-actions flex gap-2 text-action">
          <div className="h-11 w-36 max-w-2/5 rounded-action bg-tint" />
          <div className="h-11 w-44 max-w-1/2 rounded-action border border-rule" />
        </div>
      </header>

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
      <div aria-hidden="true" className="flex items-center px-gutter">
        {profile.contactLinks.map(({ kind }) => (
          <div key={kind} className="grid size-11 place-items-center">
            <span className="size-5 rounded-full bg-rule" />
          </div>
        ))}
      </div>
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
