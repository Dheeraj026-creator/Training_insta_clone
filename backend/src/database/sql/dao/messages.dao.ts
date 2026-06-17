import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Message } from "../models/message.model";

@Injectable()
export class MessagesDao {
  constructor(
    @InjectRepository(Message)
    private readonly messageRepo: Repository<Message>,
  ) {}

  create(data: Partial<Message>) {
    return this.messageRepo.create(data);
  }

  save(message: Message) {
    return this.messageRepo.save(message);
  }

  findByConversationId(
    conversationId: number,
  ) {
    return this.messageRepo.find({
      where: {
        conversation: {
          id: conversationId,
        },
      },
      relations: {
        sender: true,
        conversation: true,
      },
      order: {
        createdAt: "ASC",
      },
    });
  }

  findById(id: number) {
    return this.messageRepo.findOne({
      where: { id },
      relations: {
        sender: true,
        conversation: true,
      },
    });
  }
}