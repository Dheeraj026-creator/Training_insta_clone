import { TypeOrmModule } from "@nestjs/typeorm";
import { ConfigModule, ConfigService } from "@nestjs/config";

import { User } from "../models/user.model";
import { Post } from "../models/post.model";
import { Comment } from "../models/comment.model";
import { FollowRequest } from "../models/follow-request.model";
import { Conversation } from "../models/conversation.model";
import { Message } from "../models/message.model";
import { Like } from "src/database/sql/models/like.model";
import { Follow } from "../models/follow.model";

entities: [
  User,
  Post,
  Comment,
  Like,
]

export const DatabaseConnection = TypeOrmModule.forRootAsync({
  imports: [ConfigModule],

  inject: [ConfigService],

  useFactory: (configService: ConfigService) => ({
    type: "postgres",

    url: configService.get<string>("DATABASE_URL"),

    ssl: {
      rejectUnauthorized: false,
    },

    entities: [
      User,
      Post,
      Comment,
      FollowRequest,
      Conversation,
      Message,
      Like,
      Follow,
    ],

    synchronize: true,

    logging: true,
  }),
});