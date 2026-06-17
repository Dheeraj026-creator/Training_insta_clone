import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";

import { User } from "./user.model";

@Entity("follow_requests")
export class FollowRequest {
  @PrimaryGeneratedColumn()
  id!: number;

  // Who sent the request
  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  sender!: User;

  // Who received the request
  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  receiver!: User;

  @Column({
    default: "pending",
  })
  status!: string; // pending | accepted | rejected

  @CreateDateColumn()
  createdAt!: Date;
}