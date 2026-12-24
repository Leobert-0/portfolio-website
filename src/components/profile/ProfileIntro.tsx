import { profile } from "@/content/profile";
import { ProfileActions } from "./ProfileActions";

export function ProfileIntro() {
  return (
    <header className="col-start-1 px-gutter pt-panel-y medium:row-start-1 split:pr-[1cqw] wide:pr-[2cqw]">
      <h1 className="text-name text-title wrap-anywhere medium:w-3/5 split:w-full">
        {profile.name}
      </h1>
      <p className="mt-name-title text-role text-title">{profile.title}</p>
      <p className="mt-title-intro max-w-[31ch] text-intro">{profile.introduction}</p>
      <ProfileActions />
    </header>
  );
}
