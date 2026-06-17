import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";

import { User } from "./user.model";
import { Post } from "./post.model";

@Entity("likes")
export class Like {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  user!: User;

  @ManyToOne(() => Post, {
    onDelete: "CASCADE",
  })
  post!: Post;

  @CreateDateColumn()
  createdAt!: Date;
}