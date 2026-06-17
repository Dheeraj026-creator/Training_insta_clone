import {
  Controller,
  Post,
  Get,
  Body,
  Req,
  UseGuards,
  Param,
  ParseIntPipe,
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Delete,
  Put,
} from "@nestjs/common";
import { PostsService } from "./posts.service";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { FileInterceptor } from "@nestjs/platform-express";
import { profilePicOptions } from "src/shared/helpers/profile-pic.interceptor";
import { CreatePostDto } from "./dto/create-post.dto";
import { UpdatePostDto } from "./dto/update-post.dto";
@Controller("posts")
export class PostsController {
  constructor(private readonly postsService: PostsService) {}


@Post()
@UseGuards(JwtAuthGuard)
@UseInterceptors(
  FileInterceptor(
    "image",
    profilePicOptions,
  ),
)
createPost(
  @Req() req: any,
  @Body() dto: CreatePostDto,
  @UploadedFile() image?: any,
) {
  return this.postsService.createPost(
    req.user.id,
    image,
    dto.caption,
  );
}

  // GET ALL POSTS
  @Get()
  getAllPosts() {
    return this.postsService.getAllPosts();
  }
@UseGuards(JwtAuthGuard)
@Get("my-posts")
getMyPosts(@Req() req: any) {
    //console.log(req.user)
  return this.postsService.getMyPosts(req.user.id);
}
  // GET SINGLE POST
  @Get(":id")
  getPost(@Param("id", ParseIntPipe) id: number) {
    return this.postsService.getPostById(id);
  }

@UseGuards(JwtAuthGuard)
@Put(":id")
@UseInterceptors(
  FileInterceptor(
    "image",
    profilePicOptions,
  ),
)
updatePost(
  @Req() req: any,
  @Param("id", ParseIntPipe)
  id: number,

  @Body()
  dto: UpdatePostDto,

  @UploadedFile()
  image?: any,
) {
  return this.postsService.updatePost(
    req.user.id,
    id,
    image,
    dto.caption,
  );
}
@UseGuards(JwtAuthGuard)
@Delete(":id")
deletePost(
  @Req() req: any,
  @Param("id", ParseIntPipe) id: number,
) {
  return this.postsService.deletePost(
    req.user.id,
    id,
  );
}
}