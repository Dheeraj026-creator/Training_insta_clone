import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
} from "typeorm";

@Entity("users")
export class User {
  @PrimaryGeneratedColumn()
  id!: number;

  // =====================
  // BASIC INFO (REQUIRED)
  // =====================

  @Column({ unique: true, length: 50 })
  username!: string;

  @Column({ unique: true })
  email!: string;

  @Column()
  password!: string;

  // =====================
  // PROFILE (OPTIONAL)
  // =====================

  @Column({ type: "varchar", length: 100, nullable: true })
  fullName!: string;

  @Column({ type: "varchar", length: 200, nullable: true })
  bio!: string;

  @Column({ nullable: true })
  profilePic!: string;

  // =====================
  // ACCOUNT SETTINGS
  // =====================

  @Column({ default: false })
  isPrivate!: boolean;

  @Column({ default: false })
  isVerified!: boolean;

  // =====================
  // OTP VERIFICATION
  // =====================

  @Column({ type: "varchar", nullable: true })
otp!: string | null;

@Column({ type: "timestamp", nullable: true })
otpExpiresAt!: Date | null;

  // =====================
  // TIMESTAMPS
  // =====================
@Column({ type: "text", nullable: true })
refreshToken!: string | null;
  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}