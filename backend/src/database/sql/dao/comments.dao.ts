import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Comment } from "../models/comment.model";
@Injectable()
export class CommentsDao {
  constructor(
    @InjectRepository(Comment)
    private readonly commentRepo: Repository<Comment>,
  ) {}

  create(comment: Partial<Comment>) {
    return this.commentRepo.create(comment);
  }

  save(comment: Comment) {
    return this.commentRepo.save(comment);
  }

  findByPostId(postId: number) {
    return this.commentRepo.find({
      where: {
        post: {
          id: postId,
        },
      },
      relations: {
        user: true,
      },
      order: {
        createdAt: "DESC",
      },
    });
  }

  findById(id: number) {
    return this.commentRepo.findOne({
      where: { id },
      relations: {
        user: true,
        post: true,
      },
    });
  }

  delete(id: number) {
    return this.commentRepo.delete(id);
  }
}