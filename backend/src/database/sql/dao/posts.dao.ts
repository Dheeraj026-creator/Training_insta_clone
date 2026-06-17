import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Post } from "../models/post.model";

@Injectable()
export class PostsDao {
  constructor(
    @InjectRepository(Post)
    private readonly postRepo: Repository<Post>,
  ) {}

  // CREATE POST
  create(post: Partial<Post>) {
    return this.postRepo.create(post);
  }

  save(post: Post) {
    return this.postRepo.save(post);
  }

  // GET ALL POSTS
  findAll() {
    return this.postRepo.find({
      relations: {
        user: true,
      },
      order: {
        createdAt: "DESC",
      },
    });
  }

  // GET BY ID
  findById(id: number) {
    return this.postRepo.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });
  }

  // GET USER POSTS
  findByUserId(userId: number) {
    return this.postRepo.find({
      where: {
        userId,
      },
      relations: {
        user: true,
      },
      order: {
        createdAt: "DESC",
      },
    });
  }


   async update(id: number, data: Partial<Post>) {
    await this.postRepo.update(id, data);
    return this.findById(id);
  }

  // =====================
  // DELETE POST (DB ONLY)
  // =====================
  async delete(id: number) {
    return this.postRepo.delete(id);
  }

}