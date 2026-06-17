import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

import { FollowRequest } from "src/database/sql/models/follow-request.model";

import { FollowRequestsController } from "./follow-requests.controller";
import { FollowRequestsService } from "./follow-requests.service";

import { FollowRequestsDao } from "src/database/sql/dao/follow-requests.dao";
import { FollowsDao } from "src/database/sql/dao/follows.dao";
import { Follow } from "src/database/sql/models/follow.model";

@Module({
  imports: [
    TypeOrmModule.forFeature([
      FollowRequest, Follow,
    ]),
  ],
  controllers: [
    FollowRequestsController,
  ],
  providers: [
    FollowRequestsService,
    FollowRequestsDao, FollowsDao,
  ],
})
export class FollowRequestsModule {}