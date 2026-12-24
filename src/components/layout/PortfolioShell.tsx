import { ProfilePanel } from "./ProfilePanel";
import { ReadingColumn } from "./ReadingColumn";
import { SkipLink } from "./SkipLink";

export function PortfolioShell() {
  return (
    <>
      <SkipLink />
      <div className="portfolio">
        <div
          data-scroll-surface
          className="portfolio-grid grid grid-cols-1 split:grid-cols-[47%_53%] wide:grid-cols-[48%_52%]"
        >
          <ProfilePanel />
          <ReadingColumn />
        </div>
      </div>
    </>
  );
}
