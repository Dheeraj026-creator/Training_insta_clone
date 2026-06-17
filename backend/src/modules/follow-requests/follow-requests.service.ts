import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";

import { FollowRequestsDao } from "src/database/sql/dao/follow-requests.dao";
import { FollowsDao } from "src/database/sql/dao/follows.dao";

@Injectable()
export class FollowRequestsService {
  constructor(
    private readonly followRequestsDao: FollowRequestsDao, private readonly followsDao: FollowsDao,
  ) {}

  async sendRequest(
    senderId: number,
    receiverId: number,
  ) {
    if (senderId === receiverId) {
      throw new BadRequestException(
        "You cannot follow yourself",
      );
    }

    const existing =
      await this.followRequestsDao.findPendingRequest(
        senderId,
        receiverId,
      );

    if (existing) {
      throw new BadRequestException(
        "Request already sent",
      );
    }

    const request =
      this.followRequestsDao.create({
        sender: { id: senderId } as any,
        receiver: { id: receiverId } as any,
      });

    await this.followRequestsDao.save(
      request,
    );

    return {
      message:
        "Follow request sent successfully",
    };
  }

  async getMyRequests(userId: number) {
    return this.followRequestsDao.findRequestsForUser(
      userId,
    );
  }

 async acceptRequest(
  userId: number,
  requestId: number,
) {
  const request =
    await this.followRequestsDao.findById(requestId);

  if (!request) {
    throw new NotFoundException(
      "Request not found",
    );
  }

  if (request.receiver.id !== userId) {
    throw new BadRequestException(
      "Not allowed",
    );
  }

  // Update request status
  await this.followRequestsDao.update(
    requestId,
    {
      status: "accepted",
    },
  );

  // Create follower relationship
  const follow =
    this.followsDao.create({
      follower: request.sender,
      following: request.receiver,
    });

  await this.followsDao.save(follow);

  return {
    message: "Request accepted successfully",
  };
}

  async rejectRequest(
    userId: number,
    requestId: number,
  ) {
    const request =
      await this.followRequestsDao.findById(
        requestId,
      );

    if (!request) {
      throw new NotFoundException(
        "Request not found",
      );
    }

    if (
      request.receiver.id !== userId
    ) {
      throw new BadRequestException(
        "Not allowed",
      );
    }

    await this.followRequestsDao.update(
      requestId,
      {
        status: "rejected",
      },
    );

    return {
      message:
        "Request rejected successfully",
    };
  }
}