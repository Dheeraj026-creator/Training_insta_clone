import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  UseGuards,
} from "@nestjs/common";

import { ConversationsService } from "./conversations.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("conversations")
export class ConversationsController {
  constructor(
    private readonly conversationsService: ConversationsService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard)
  createConversation(
    @Req() req: any,
    @Body("userId") userId: number,
  ) {
    return this.conversationsService.createConversation(
      req.user.id,
      userId,
    );
  }

  @Get()
  @UseGuards(JwtAuthGuard)
  getMyConversations(
    @Req() req: any,
  ) {
    return this.conversationsService.getMyConversations(
      req.user.id,
    );
  }
}