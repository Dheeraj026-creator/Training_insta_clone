import {
  Injectable,
  BadRequestException,
} from "@nestjs/common";

import { ConversationsDao } from "src/database/sql/dao/conversations.dao";
import { FollowsDao } from "src/database/sql/dao/follows.dao";

@Injectable()
export class ConversationsService {
  constructor(
    private readonly conversationsDao: ConversationsDao, private readonly followsDao: FollowsDao,
  ) {}

 async createConversation(
  userOneId: number,
  userTwoId: number,
) {
  const userOneFollowsUserTwo =
    await this.followsDao.findFollow(
      userOneId,
      userTwoId,
    );

  const userTwoFollowsUserOne =
    await this.followsDao.findFollow(
      userTwoId,
      userOneId,
    );

  if (
    !userOneFollowsUserTwo ||
    !userTwoFollowsUserOne
  ) {
    throw new BadRequestException(
      "Both users must follow each other to start a conversation",
    );
  }

  const conversation =
    this.conversationsDao.create({
      userOne: {
        id: userOneId,
      } as any,
      userTwo: {
        id: userTwoId,
      } as any,
    });

  return await this.conversationsDao.save(
    conversation,
  );
}
  async getMyConversations(userId: number) {
    return await this.conversationsDao.findAllByUser(
      userId,
    );
  }
}