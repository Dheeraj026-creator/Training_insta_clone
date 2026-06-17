import {
  Entity,
  PrimaryGeneratedColumn,
  ManyToOne,
  CreateDateColumn,
} from "typeorm";

import { User } from "./user.model";

@Entity("conversations")
export class Conversation {
  @PrimaryGeneratedColumn()
  id!: number;

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  userOne!: User;

  @ManyToOne(() => User, {
    onDelete: "CASCADE",
  })
  userTwo!: User;

  @CreateDateColumn()
  createdAt!: Date;
}