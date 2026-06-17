import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Comment } from "src/database/sql/models/comment.model";
import { Post } from "src/database/sql/models/post.model";

import { CommentsController } from "./comments.controller";
import { CommentsService } from "./comments.service";

import { CommentsDao } from "src/database/sql/dao/comments.dao";
import { PostsDao } from "src/database/sql/dao/posts.dao";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Comment,
      Post,
    ]),
  ],
  controllers: [
    CommentsController,
  ],
  providers: [
    CommentsService,
    CommentsDao,
    PostsDao,
  ],
})
export class CommentsModule {}