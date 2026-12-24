import { Spotlight } from "@/components/effects/Spotlight";
import { ProfilePanel } from "./ProfilePanel";
import { ReadingColumn } from "./ReadingColumn";
import { SkipLink } from "./SkipLink";

export function PortfolioShell() {
  return (
    <>
      <SkipLink />
      <Spotlight />
      <div className="portfolio">
        <div
          data-scroll-surface
          className="portfolio-grid relative grid grid-cols-1 split:grid-cols-[47%_53%] wide:grid-cols-[48%_52%]"
        >
          <span id="top" aria-hidden="true" className="absolute top-0" />
          <ProfilePanel />
          <ReadingColumn />
        </div>
      </div>
    </>
  );
}
