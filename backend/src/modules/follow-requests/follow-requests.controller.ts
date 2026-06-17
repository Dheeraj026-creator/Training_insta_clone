import {
  Controller,
  Post,
  Get,
  Patch,
  Req,
  Param,
  UseGuards,
  ParseIntPipe,
} from "@nestjs/common";

import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { FollowRequestsService } from "./follow-requests.service";

@Controller("follow-requests")
export class FollowRequestsController {
  constructor(
    private readonly followRequestsService: FollowRequestsService,
  ) {}

  @Post(":receiverId")
  @UseGuards(JwtAuthGuard)
  sendRequest(
    @Req() req: any,
    @Param(
      "receiverId",
      ParseIntPipe,
    )
    receiverId: number,
  ) {
    return this.followRequestsService.sendRequest(
      req.user.id,
      receiverId,
    );
  }

  @Get("my-requests")
  @UseGuards(JwtAuthGuard)
  getMyRequests(
    @Req() req: any,
  ) {
    return this.followRequestsService.getMyRequests(
      req.user.id,
    );
  }

  @Patch(":id/accept")
  @UseGuards(JwtAuthGuard)
  acceptRequest(
    @Req() req: any,
    @Param(
      "id",
      ParseIntPipe,
    )
    id: number,
  ) {
    return this.followRequestsService.acceptRequest(
      req.user.id,
      id,
    );
  }

  @Patch(":id/reject")
  @UseGuards(JwtAuthGuard)
  rejectRequest(
    @Req() req: any,
    @Param(
      "id",
      ParseIntPipe,
    )
    id: number,
  ) {
    return this.followRequestsService.rejectRequest(
      req.user.id,
      id,
    );
  }
}