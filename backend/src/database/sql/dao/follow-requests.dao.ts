import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { FollowRequest } from "../models/follow-request.model";

@Injectable()
export class FollowRequestsDao {
  constructor(
    @InjectRepository(FollowRequest)
    private readonly followRequestRepo: Repository<FollowRequest>,
  ) {}

  create(data: Partial<FollowRequest>) {
    return this.followRequestRepo.create(data);
  }

  save(request: FollowRequest) {
    return this.followRequestRepo.save(request);
  }

  findById(id: number) {
    return this.followRequestRepo.findOne({
      where: { id },
      relations: {
        sender: true,
        receiver: true,
      },
    });
  }

  findPendingRequest(
    senderId: number,
    receiverId: number,
  ) {
    return this.followRequestRepo.findOne({
      where: {
        sender: {
          id: senderId,
        },
        receiver: {
          id: receiverId,
        },
      },
    });
  }

  findRequestsForUser(userId: number) {
    return this.followRequestRepo.find({
      where: {
        receiver: {
          id: userId,
        },
      },
      relations: {
        sender: true,
      },
      order: {
        createdAt: "DESC",
      },
    });
  }

  update(id: number, data: Partial<FollowRequest>) {
    return this.followRequestRepo.update(id, data);
  }
}