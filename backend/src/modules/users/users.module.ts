import { Module, forwardRef } from "@nestjs/common"; // <-- 1. Import forwardRef
import { TypeOrmModule } from "@nestjs/typeorm";
import { User } from "src/database/sql/models/user.model";
import { UsersController } from "./users.controllers";
import { UsersService } from "./users.service";
import { UsersDao } from "src/database/sql/dao/users.dao";
import { MailModule } from "../mail/mail.module";
import { AzureModule } from "../azure/azure.module";
import { AuthModule } from "../auth/auth.module";
import { FollowsDao } from "src/database/sql/dao/follows.dao";
import { Follow } from "src/database/sql/models/follow.model";

@Module({
  imports: [
    TypeOrmModule.forFeature([User,Follow]),
    MailModule,
    AzureModule,
    AuthModule,
  ],
  controllers: [UsersController],
  providers: [UsersService, UsersDao,  FollowsDao],
})
export class UsersModule {}