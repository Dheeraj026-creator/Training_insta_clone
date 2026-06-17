import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Conversation } from "../models/conversation.model";

@Injectable()
export class ConversationsDao {
  constructor(
    @InjectRepository(Conversation)
    private readonly conversationRepo: Repository<Conversation>,
  ) {}

  create(data: Partial<Conversation>) {
    return this.conversationRepo.create(data);
  }

  save(conversation: Conversation) {
    return this.conversationRepo.save(conversation);
  }

  findById(id: number) {
    return this.conversationRepo.findOne({
      where: { id },
      relations: {
        userOne: true,
        userTwo: true,
      },
    });
  }

  findAllByUser(userId: number) {
    return this.conversationRepo
      .createQueryBuilder("conversation")
      .leftJoinAndSelect(
        "conversation.userOne",
        "userOne",
      )
      .leftJoinAndSelect(
        "conversation.userTwo",
        "userTwo",
      )
      .where("userOne.id = :userId", {
        userId,
      })
      .orWhere("userTwo.id = :userId", {
        userId,
      })
      .getMany();
  }findBetweenUsers(userId1: number, userId2: number) {
  return this.conversationRepo
    .createQueryBuilder("conversation")
    .leftJoinAndSelect("conversation.userOne", "userOne")
    .leftJoinAndSelect("conversation.userTwo", "userTwo")
    .where(
      "(userOne.id = :u1 AND userTwo.id = :u2) OR (userOne.id = :u2 AND userTwo.id = :u1)",
      { u1: userId1, u2: userId2 },
    )
    .getOne();
}
}