import {
  Controller,
  Post,
  Get,
  Delete,
  Body,
  Req,
  Param,
  UseGuards,
  ParseIntPipe,
} from "@nestjs/common";

import { CommentsService } from "./comments.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { CreateCommentDto } from "./dto/comments.dto";

@Controller("comments")
export class CommentsController {
  constructor(
    private readonly commentsService: CommentsService,
  ) {}

  // =========================
  // CREATE COMMENT
  // =========================
  @Post()
@UseGuards(JwtAuthGuard)
createComment(
  @Req() req: any,
  @Body("postId") postId: number,
  @Body() dto: CreateCommentDto,
) {
  return this.commentsService.createComment(
    req.user.id,
    postId,
    dto.text,
  );
}
  // =========================
  // GET COMMENTS OF A POST
  // =========================
  @Get("post/:postId")
  getCommentsByPost(
    @Param("postId", ParseIntPipe)
    postId: number,
  ) {
    return this.commentsService.getCommentsByPost(
      postId,
    );
  }

  // =========================
  // DELETE COMMENT
  // =========================
  @Delete(":id")
  @UseGuards(JwtAuthGuard)
  deleteComment(
    @Req() req: any,
    @Param("id", ParseIntPipe)
    id: number,
  ) {
    return this.commentsService.deleteComment(
      req.user.id,
      id,
    );
  }
}