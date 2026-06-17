import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";

import { Conversation } from "./conversation.model";
import { User } from "./user.model";

@Entity("messages")
export class Message {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({
    type: "text",
  })
  text!: string;

  @ManyToOne(() => Conversation, {
    onDelete: "CASCADE",
  })
  conversation!: Conversation;

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  sender!: User;

  @CreateDateColumn()
  createdAt!: Date;
}