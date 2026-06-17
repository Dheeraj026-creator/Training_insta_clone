import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";

import { User } from "./user.model";

@Entity("follows")
export class Follow {
  @PrimaryGeneratedColumn()
  id!: number;

  // Who is following
  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  follower!: User;

  // Who is being followed
  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  following!: User;

  @CreateDateColumn()
  createdAt!: Date;
}