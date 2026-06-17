import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Post } from "src/database/sql/models/post.model";
import { PostsController } from "./posts.controller";
import { PostsService } from "./posts.service";
import { AzureModule } from "../azure/azure.module";
import { PostsDao } from "src/database/sql/dao/posts.dao";

@Module({
  imports: [TypeOrmModule.forFeature([Post]),  AzureModule, ],
  controllers: [PostsController],
  providers: [PostsService,PostsDao],
})
export class PostsModule {}