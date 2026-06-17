import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Follow } from "../models/follow.model";

@Injectable()
export class FollowsDao {
  constructor(
    @InjectRepository(Follow)
    private readonly followRepo: Repository<Follow>,
  ) {}

  create(data: Partial<Follow>) {
    return this.followRepo.create(data);
  }

  save(follow: Follow) {
    return this.followRepo.save(follow);
  }

  countFollowers(userId: number) {
    return this.followRepo.count({
      where: {
        following: {
          id: userId,
        },
      },
    });
  }

  countFollowing(userId: number) {
    return this.followRepo.count({
      where: {
        follower: {
          id: userId,
        },
      },
    });
  }findFollow(
  followerId: number,
  followingId: number,
) {
  return this.followRepo.findOne({
    where: {
      follower: {
        id: followerId,
      },
      following: {
        id: followingId,
      },
    },
  });
}
}