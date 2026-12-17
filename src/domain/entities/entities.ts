// Énumérations  Prisma renvoie les colonnes Decimal (poids, coordonnées) sous forme d'objets Decimal. Si un repository retourne une de ces entités, convertissez-les avec .toNumber().
export type Role = "USER" | "COLLECTOR" | "PARTNER" | "ADMIN";
export type CollectionStatus =
  | "PENDING" | "ASSIGNED" | "ACCEPTED" | "IN_PROGRESS"
  | "COMPLETED" | "CANCELLED" | "REJECTED";
export type NotificationType =
  | "WELCOME" | "COLLECTION_REQUEST" | "COLLECTION_ASSIGNMENT"
  | "COLLECTION_STATUS_UPDATE" | "COLLECTION_COMPLETED" | "REWARD_EARNED";
export type EmailType =
  | "OTP" | "WELCOME" | "EMAIL_VERIFICATION" | "PASSWORD_RESET"
  | "PASSWORD_CHANGED" | "ACCOUNT_VERIFIED" | "LOGIN_ALERT";
export type EmailStatus = "PENDING" | "SENT" | "FAILED";
export type OtpPurpose = "EMAIL_VERIFICATION" | "PASSWORD_RESET" | "LOGIN";
export type TokenPurpose = "EMAIL_VERIFICATION" | "PASSWORD_RESET";
export type RewardType = "EARN" | "REDEEM" | "ADJUSTMENT";
export type ProofType = "PHOTO_BEFORE" | "PHOTO_AFTER" | "WEIGHT_TICKET" | "OTHER";
export type ReceptionStatus = "RECEIVED" | "VERIFIED" | "REJECTED";

// Utilisateur et authentification
export interface User {
  id: string; fullName: string; email: string;
  password: string | null; googleId: string | null;
  phone: string | null; address: string | null;
  role: Role; isVerified: boolean; isActive: boolean;
  lastLoginAt: Date | null; createdAt: Date; updatedAt: Date;
}
export interface RefreshToken {
  id: string; userId: string; tokenHash: string; expiresAt: Date;
  revokedAt: Date | null; userAgent: string | null; ipAddress: string | null; createdAt: Date;
}
export interface Otp {
  id: string; userId: string; codeHash: string; purpose: OtpPurpose;
  attempts: number; expiresAt: Date; used: boolean; createdAt: Date;
}
export interface EmailVerification {
  id: string; userId: string; tokenHash: string; purpose: TokenPurpose;
  expiresAt: Date; used: boolean; createdAt: Date;
}
export interface EmailLog {
  id: string; userId: string | null; toEmail: string; subject: string;
  type: EmailType; status: EmailStatus; error: string | null;
  attempts: number; sentAt: Date | null; createdAt: Date;
}
export interface Notification {
  id: string; userId: string; title: string; message: string;
  type: NotificationType; isRead: boolean; createdAt: Date;
}

// Collecte
export interface Material {
  id: string; name: string; category: string; description: string | null;
  unit: string; pointsPerKg: number; isActive: boolean; createdAt: Date;
}
export interface CollectionRequest {
  id: string; reference: string; requesterId: string; status: CollectionStatus;
  address: string; latitude: number; longitude: number;
  scheduledAt: Date | null; notes: string | null; createdAt: Date; updatedAt: Date;
}
export interface CollectionItem {
  id: string; requestId: string; materialId: string;
  estimatedWeight: number; actualWeight: number | null; createdAt: Date;
}
export interface CollectionAssignment {
  id: string; requestId: string; collectorId: string; status: CollectionStatus;
  assignedAt: Date; acceptedAt: Date | null; completedAt: Date | null;
}
export interface CollectionEvent {
  id: string; requestId: string; eventType: string;
  description: string | null; createdAt: Date;
}
export interface CollectionProof {
  id: string; requestId: string; filePath: string; proofType: ProofType; createdAt: Date;
}

// Récompenses et partenaires
export interface RewardTransaction {
  id: string; userId: string; requestId: string | null; rewardId: string | null;
  type: RewardType; points: number; description: string | null; createdAt: Date;
}
export interface Reward {
  id: string; name: string; costPoints: number; stock: number | null;
  isActive: boolean; partnerId: string | null; createdAt: Date;
}
export interface Partner {
  id: string; name: string; description: string | null; email: string | null;
  phone: string | null; address: string; isVerified: boolean;
  ownerId: string | null; createdAt: Date;
}
export interface RecyclingCenter {
  id: string; name: string; address: string;
  latitude: number | null; longitude: number | null; phone: string | null;
  isActive: boolean; partnerId: string | null; createdAt: Date;
}
export interface MaterialReception {
  id: string; centerId: string; requestId: string; materialId: string;
  receivedWeight: number; status: ReceptionStatus; receivedAt: Date; notes: string | null;
}

// Données d'entrée des use cases
export interface NewRequest {
  address: string; latitude: number; longitude: number; notes?: string;
  items: { materialId: string; estimatedWeight: number }[];
}
export type Weighed = { id: string; actualWeight: number };