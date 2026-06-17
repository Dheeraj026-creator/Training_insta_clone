import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Conversation } from "src/database/sql/models/conversation.model";
import { ConversationsController } from "./conversations.controller";
import { ConversationsService } from "./conversations.service";
import { ConversationsDao } from "src/database/sql/dao/conversations.dao";
import { FollowsDao } from "src/database/sql/dao/follows.dao";
import { Follow } from "src/database/sql/models/follow.model";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Conversation,  Follow,
    ]),
  ],
  controllers: [ConversationsController],
  providers: [
    ConversationsService,
    ConversationsDao, FollowsDao,
  ],
  exports: [
    ConversationsDao,
  ],
})
export class ConversationsModule {}