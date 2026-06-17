import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from "typeorm";

import { User } from "./user.model";

@Entity("posts")
export class Post {
  @PrimaryGeneratedColumn()
  id!: number;

  // =====================
  // POST CONTENT
  // =====================

  @Column()
  image!: string;

  @Column({
    type: "varchar",
    length: 500,
    nullable: true,
  })
  caption!: string;

  // =====================
  // USER RELATION (IMPORTANT FIX)
  // =====================

  @Column()
  userId!: number; // 👈 ADD THIS (fixes your TypeORM error)

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  @JoinColumn({ name: "userId" }) // 👈 IMPORTANT
  user!: User;

  // =====================
  // ENGAGEMENT COUNTS
  // =====================

  @Column({
    default: 0,
  })
  likesCount!: number;

  @Column({
    default: 0,
  })
  commentsCount!: number;

  // =====================
  // TIMESTAMPS
  // =====================

  @CreateDateColumn()
  createdAt!: Date;

  @UpdateDateColumn()
  updatedAt!: Date;
}