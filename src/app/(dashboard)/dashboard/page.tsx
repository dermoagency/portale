import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { redirect } from "next/navigation"
import { getUserCertificationStatus } from "@/lib/user-helpers"
import { DashboardNonCertified } from "@/components/dashboard/dashboard-non-certified"
import { DashboardCertified } from "@/components/dashboard/dashboard-certified"

export default async function DashboardPage() {
  const session = await getServerSession(authOptions)

  if (!session?.user?.id) {
    redirect("/login")
  }

  const certificationStatus = await getUserCertificationStatus(session.user.id)

  return (
    <div className="container py-8">
      {certificationStatus.isCertified && certificationStatus.profileId ? (
        <DashboardCertified
          userId={session.user.id}
          profileId={certificationStatus.profileId}
        />
      ) : (
        <DashboardNonCertified userId={session.user.id} />
      )}
    </div>
  )
}

