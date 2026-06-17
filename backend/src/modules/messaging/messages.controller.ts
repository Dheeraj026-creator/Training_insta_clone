import {
  Controller,
  Post,
  Get,
  Body,
  Param,
  Req,
  UseGuards,
  ParseIntPipe,
} from "@nestjs/common";

import { MessagesService } from "./messages.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("messages")
export class MessagesController {
  constructor(private readonly messagesService: MessagesService) {}

  // SEND MESSAGE (REST)
  @Post()
  @UseGuards(JwtAuthGuard)
  sendMessage(
    @Req() req: any,
    @Body("receiverId") receiverId: number,
    @Body("text") text: string,
  ) {
    return this.messagesService.sendMessage(
      req.user.id,
      receiverId,
      text,
    );
  }

  // GET MESSAGES
  @Get(":conversationId")
  @UseGuards(JwtAuthGuard)
  getMessages(
    @Param("conversationId", ParseIntPipe)
    conversationId: number,
  ) {
    return this.messagesService.getMessages(conversationId);
  }
}