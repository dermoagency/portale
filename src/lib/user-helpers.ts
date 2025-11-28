import { prisma } from "./prisma"

export type UserCertificationStatus = {
  isCertified: boolean
  certificationStatus: "NONE" | "PENDING" | "APPROVED" | "REJECTED"
  hasProfile: boolean
  profileId?: string
}

export async function getUserCertificationStatus(
  userId: string
): Promise<UserCertificationStatus> {
  const certification = await prisma.certification.findUnique({
    where: { userId },
    include: { profile: true },
  })

  if (!certification) {
    return {
      isCertified: false,
      certificationStatus: "NONE",
      hasProfile: false,
    }
  }

  const isApproved = certification.status === "APPROVED"
  const hasProfile = !!certification.profile

  return {
    isCertified: isApproved && hasProfile,
    certificationStatus: certification.status as "PENDING" | "APPROVED" | "REJECTED",
    hasProfile,
    profileId: certification.profile?.id,
  }
}

