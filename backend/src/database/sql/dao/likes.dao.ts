import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";

import { Like } from "../models/like.model";

@Injectable()
export class LikesDao {
  constructor(
    @InjectRepository(Like)
    private readonly likeRepo: Repository<Like>,
  ) {}

  create(data: Partial<Like>) {
    return this.likeRepo.create(data);
  }

  save(like: Like) {
    return this.likeRepo.save(like);
  }

  findByUserAndPost(
    userId: number,
    postId: number,
  ) {
    return this.likeRepo.findOne({
      where: {
        user: { id: userId },
        post: { id: postId },
      },
    });
  }

  delete(id: number) {
    return this.likeRepo.delete(id);
  }

  findByPostId(postId: number) {
    return this.likeRepo.find({
      where: {
        post: { id: postId },
      },
      relations: {
        user: true,
      },
    });
  }
}