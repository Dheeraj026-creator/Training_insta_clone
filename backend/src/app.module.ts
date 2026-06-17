import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseConnection } from './database/sql/connection/postgres.connection';
import { UsersModule } from './modules/users/users.module';
import { AuthModule } from './modules/auth/auth.module';
import { PostsModule } from './modules/posts/posts.module';
import { CommentsModule } from './modules/comments/comments.module';
import { LikesModule } from './modules/likes/likes.module';
import { FollowRequestsModule } from './modules/follow-requests/follow-requests.module';
import { ConversationsModule } from './modules/conversations/conversations.module';
import { MessagesModule } from './modules/messaging/messages.module';



@Module({
  imports: [ ConfigModule.forRoot({
    isGlobal: true,
  }),
    DatabaseConnection,
    UsersModule, ConversationsModule,MessagesModule,
       AuthModule,LikesModule,      PostsModule,CommentsModule,FollowRequestsModule,
  ],
})
export class AppModule {}
