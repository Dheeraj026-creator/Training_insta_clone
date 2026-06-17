import {
  Injectable,
  NotFoundException,
} from "@nestjs/common";

import { MessagesDao } from "src/database/sql/dao/messages.dao";
import { ConversationsDao } from "src/database/sql/dao/conversations.dao";

@Injectable()
export class MessagesService {
  constructor(
    private readonly messagesDao: MessagesDao,
    private readonly conversationsDao: ConversationsDao,
  ) {}

  async sendMessage(
    senderId: number,
    receiverId: number,
    text: string,
  ) {
    // 🔥 STEP 1: FIND OR CREATE CONVERSATION
    let conversation =
      await this.conversationsDao.findBetweenUsers(
        senderId,
        receiverId,
      );

    if (!conversation) {
  const newConversation =
    this.conversationsDao.create({
      userOne: { id: senderId } as any,
      userTwo: { id: receiverId } as any,
    });

  conversation =
    await this.conversationsDao.save(newConversation);
}

    // 🔥 STEP 2: SAVE MESSAGE
    const message = this.messagesDao.create({
      text,
      sender: { id: senderId } as any,
      conversation: { id: conversation.id } as any,
    });

    const savedMessage =
      await this.messagesDao.save(message);

    return savedMessage;
  }

  async getMessages(conversationId: number) {
    return this.messagesDao.findByConversationId(conversationId);
  }
}