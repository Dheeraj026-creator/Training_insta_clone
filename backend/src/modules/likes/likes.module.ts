import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { Like } from "src/database/sql/models/like.model";
import { Post } from "src/database/sql/models/post.model";

import { LikesController } from "./likes.controller";
import { LikesService } from "./likes.service";

import { LikesDao } from "src/database/sql/dao/likes.dao";
import { PostsDao } from "src/database/sql/dao/posts.dao";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      Like,
      Post,
    ]),
  ],
  controllers: [LikesController],
  providers: [
    LikesService,
    LikesDao,
    PostsDao,
  ],
})
export class LikesModule {}