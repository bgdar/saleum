import { ProfileDesktop } from "../../../components/profileDesktop";
import { ProfileMobile } from "../../../components/profileMobile";
import { ProfilePageData } from "../../../types/user";


export interface ProfilePageProps {
  profileData: ProfilePageData;
}

export default function ProfilePage(props: ProfilePageProps) {
  return (
    <main class="bg fg min-h-screen w-full">
      {/* Komponen khusus Desktop */}
      <div class="hidden md:block">
        <ProfileDesktop data={props.profileData} />
      </div>

      {/* Komponen khusus Mobile */}
      <div class="block md:hidden">
        <ProfileMobile data={props.profileData} />
      </div>
    </main>
  );
}

