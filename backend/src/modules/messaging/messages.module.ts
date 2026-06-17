import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Message } from "src/database/sql/models/message.model";
import { Conversation } from "src/database/sql/models/conversation.model";

import { MessagesController } from "./messages.controller";
import { MessagesService } from "./messages.service";

import { MessagesDao } from "src/database/sql/dao/messages.dao";
import { ConversationsDao } from "src/database/sql/dao/conversations.dao";
import { MessagesGateway } from "./messages.gateway";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Message,
      Conversation,
    ]),
  ],
  controllers: [MessagesController],
  providers: [
    MessagesService,
    MessagesDao,
    ConversationsDao, MessagesGateway,
  ],
  exports: [
    MessagesDao,
  ],
})
export class MessagesModule {}