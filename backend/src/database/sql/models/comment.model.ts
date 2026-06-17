import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  ManyToOne,
} from "typeorm";

import { User } from "./user.model";
import { Post } from "./post.model";

@Entity("comments")
export class Comment {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: "varchar",
    length: 500,
  })
  text!: string;

  // Who wrote the comment
  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  user!: User;

  // Which post was commented on
  @ManyToOne(() => Post, {
    onDelete: "CASCADE",
  })
  post!: Post;

  @CreateDateColumn()
  createdAt!: Date;
}