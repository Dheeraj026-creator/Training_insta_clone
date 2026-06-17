import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from "@nestjs/common";

import { LikesDao } from "src/database/sql/dao/likes.dao";
import { PostsDao } from "src/database/sql/dao/posts.dao";

@Injectable()
export class LikesService {
  constructor(
    private readonly likesDao: LikesDao,
    private readonly postsDao: PostsDao,
  ) {}

  async likePost(
    userId: number,
    postId: number,
  ) {
    const post =
      await this.postsDao.findById(postId);

    if (!post) {
      throw new NotFoundException(
        "Post not found",
      );
    }

    const existingLike =
      await this.likesDao.findByUserAndPost(
        userId,
        postId,
      );

    if (existingLike) {
      throw new BadRequestException(
        "Post already liked",
      );
    }

    const like =
      this.likesDao.create({
        user: { id: userId } as any,
        post: { id: postId } as any,
      });

    await this.likesDao.save(like);

    await this.postsDao.update(postId, {
      likesCount: post.likesCount + 1,
    });

    return {
      message: "Post liked successfully",
    };
  }

  async unlikePost(
    userId: number,
    postId: number,
  ) {
    const existingLike =
      await this.likesDao.findByUserAndPost(
        userId,
        postId,
      );

    if (!existingLike) {
      throw new NotFoundException(
        "Like not found",
      );
    }

    const post =
      await this.postsDao.findById(postId);

    await this.likesDao.delete(
      existingLike.id,
    );

    await this.postsDao.update(postId, {
      likesCount: Math.max(
        0,
        post!.likesCount - 1,
      ),
    });

    return {
      message: "Post unliked successfully",
    };
  }

  async getLikes(postId: number) {
    return this.likesDao.findByPostId(
      postId,
    );
  }
}