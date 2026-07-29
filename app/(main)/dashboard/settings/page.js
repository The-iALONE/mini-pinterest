import ChangePasswordForm from "@/app/_components/ChangePasswordForm";
import UpdateSettingsForm from "@/app/_components/UpdateSettingsForm";
import { getUserSettings } from "@/app/_lib/db";
import { authOptions } from "@/app/api/auth/[...nextauth]/route";
import { getServerSession } from "next-auth";

async function DashboardSettings(){
  const session = await getServerSession(authOptions);
  if (!session) {
    return <div>Please login</div>;
  }
  const userSettings = await getUserSettings(session.user.id);
    return <main className="container max-w-2xl mx-auto p-4">
        <UpdateSettingsForm initialUser={userSettings} />
        <ChangePasswordForm />
    </main>
}

export default DashboardSettings;