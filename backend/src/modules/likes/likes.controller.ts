import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  Req,
  UseGuards,
  ParseIntPipe,
} from "@nestjs/common";

import { LikesService } from "./likes.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";

@Controller("likes")
export class LikesController {
  constructor(
    private readonly likesService: LikesService,
  ) {}

  @Post(":postId")
  @UseGuards(JwtAuthGuard)
  likePost(
    @Req() req: any,
    @Param("postId", ParseIntPipe)
    postId: number,
  ) {
    return this.likesService.likePost(
      req.user.id,
      postId,
    );
  }

  @Delete(":postId")
  @UseGuards(JwtAuthGuard)
  unlikePost(
    @Req() req: any,
    @Param("postId", ParseIntPipe)
    postId: number,
  ) {
    return this.likesService.unlikePost(
      req.user.id,
      postId,
    );
  }

  @Get("post/:postId")
  getLikes(
    @Param("postId", ParseIntPipe)
    postId: number,
  ) {
    return this.likesService.getLikes(
      postId,
    );
  }
}