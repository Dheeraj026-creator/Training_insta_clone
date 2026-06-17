import {
  Injectable,
  BadRequestException,
  NotFoundException,
} from "@nestjs/common";

import { CommentsDao } from "src/database/sql/dao/comments.dao";
import { PostsDao } from "src/database/sql/dao/posts.dao";

@Injectable()
export class CommentsService {
  constructor(
    private readonly commentsDao: CommentsDao,
    private readonly postsDao: PostsDao,
  ) {}

  // =========================
  // CREATE COMMENT
  // =========================
  async createComment(
    userId: number,
    postId: number,
    text: string,
  ) {
    if (!text?.trim()) {
      throw new BadRequestException(
        "Comment text is required",
      );
    }

    const post =
      await this.postsDao.findById(postId);

    if (!post) {
      throw new NotFoundException(
        "Post not found",
      );
    }

    const comment = this.commentsDao.create({
  text,
  user: {
    id: userId,
  } as any,
  post: {
    id: postId,
  } as any,
});

    const savedComment =
      await this.commentsDao.save(comment);

    await this.postsDao.update(postId, {
      commentsCount:
        post.commentsCount + 1,
    });

    return {
      message:
        "Comment added successfully",
      comment: savedComment,
    };
  }

  // =========================
  // GET COMMENTS OF POST
  // =========================
  async getCommentsByPost(
    postId: number,
  ) {
    const post =
      await this.postsDao.findById(postId);

    if (!post) {
      throw new NotFoundException(
        "Post not found",
      );
    }

    return this.commentsDao.findByPostId(
      postId,
    );
  }

  // =========================
  // DELETE COMMENT
  // =========================
  async deleteComment(
    userId: number,
    commentId: number,
  ) {
    const comment =
      await this.commentsDao.findById(
        commentId,
      );

    if (!comment) {
      throw new NotFoundException(
        "Comment not found",
      );
    }

    if (comment.user.id !== userId) {
      throw new BadRequestException(
        "Not allowed to delete this comment",
      );
    }

    const post =
      await this.postsDao.findById(
        comment.post.id,
      );

    await this.commentsDao.delete(
      commentId,
    );

    if (post) {
      await this.postsDao.update(
        post.id,
        {
          commentsCount: Math.max(
            0,
            post.commentsCount - 1,
          ),
        },
      );
    }

    return {
      message:
        "Comment deleted successfully",
    };
  }
}