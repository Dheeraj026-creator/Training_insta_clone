import {
  Injectable,
  BadRequestException,
  InternalServerErrorException,
  NotFoundException,
} from "@nestjs/common";
import { PostsDao } from "src/database/sql/dao/posts.dao";
import { AzureService } from "../azure/azure.service";

@Injectable()
export class PostsService {
  constructor(
    private readonly postsDao: PostsDao,
    private readonly azureService: AzureService,
  ) {}

  // =========================
  // CREATE POST
  // =========================
  async createPost(userId: number, image: any, caption?: string) {
    if (!userId) {
      throw new BadRequestException("User ID is required");
    }

    if (!image) {
      throw new BadRequestException("Image is required");
    }

    let imageUrl: string | null = null;

    try {
      imageUrl = await this.azureService.uploadFile(image);
    } catch (err) {
      throw new InternalServerErrorException("Image upload failed");
    }

    const postEntity = this.postsDao.create({
      image: imageUrl ?? undefined,
      caption: caption ?? undefined,
      userId,
    });

    const savedPost = await this.postsDao.save(postEntity);

    return {
      message: "Post created successfully",
      post: savedPost,
    };
  }

  // =========================
  // GET ALL POSTS
  // =========================
  async getAllPosts() {
    const posts = await this.postsDao.findAll();
    return this.formatPosts(posts);
  }

  // =========================
  // GET POST BY ID
  // =========================
  async getPostById(id: number) {
    const post = await this.postsDao.findById(id);

    if (!post) {
      throw new NotFoundException("Post not found");
    }

    return this.formatPost(post);
  }

  // =========================
  // GET MY POSTS
  // =========================
  async getMyPosts(userId: number) {
    const posts = await this.postsDao.findByUserId(userId);
    return this.formatPosts(posts);
  }

  // =========================
  // FORMAT HELPERS (SAS)
  // =========================
  private formatPosts(posts: any[]) {
    return posts.map((post) => this.formatPost(post));
  }

  private formatPost(post: any) {
    let imageUrl = post.image;

    if (post.image) {
      imageUrl = this.azureService.generateSasUrl(post.image);
    }

    let profilePic = post.user?.profilePic;

    if (profilePic) {
      profilePic = this.azureService.generateSasUrl(profilePic);
    }

    return {
      ...post,
      image: imageUrl,
      user: {
        ...post.user,
        profilePic,
      },
    };
  }
async updatePost(
  userId: number,
  postId: number,
  image?: any,
  caption?: string,
) {
  const post = await this.postsDao.findById(postId);

  if (!post) {
    throw new NotFoundException("Post not found");
  }

  if (post.user.id !== userId) {
    throw new BadRequestException(
      "Not allowed to edit this post",
    );
  }

  let imageUrl = post.image;

  if (image) {
    imageUrl =
      await this.azureService.uploadFile(image);
  }

  const updatedPost =
    await this.postsDao.update(postId, {
      caption: caption ?? post.caption,
      image: imageUrl,
    });

  return {
    message: "Post updated successfully",
    post: this.formatPost(updatedPost),
  };
}
async deletePost(
  userId: number,
  postId: number,
) {
  const post = await this.postsDao.findById(postId);

  if (!post) {
    throw new NotFoundException("Post not found");
  }

  if (post.user.id !== userId) {
    throw new BadRequestException(
      "Not allowed to delete this post",
    );
  }

  await this.postsDao.delete(postId);

  return {
    message: "Post deleted successfully",
  };
}
}