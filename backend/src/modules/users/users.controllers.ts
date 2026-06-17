import { Controller, Post, Body, BadRequestException, UseGuards, Req } from "@nestjs/common";
import { UsersService } from "./users.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { VerifyOtpDto } from "./dto/verify-otp.dto";
import { ResendOtpDto } from "./dto/resend-otp.dto";
import { Get, Param,Put,Delete, ParseIntPipe } from "@nestjs/common";
import {
  UploadedFile,
  UseInterceptors,
  
} from "@nestjs/common";
import { LoginDto } from "./dto/login.dto";
import { FileInterceptor } from "@nestjs/platform-express";
import { UpdateUserDto } from "./dto/update-user.dto";
import { JwtAuthGuard } from "../auth/jwt-auth.guard";
import { profilePicOptions } from "src/shared/helpers/profile-pic.interceptor";
@Controller("users")
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

@Post("register")
@UseInterceptors(
  FileInterceptor(
    "profilePic",
    profilePicOptions,
  ),
)
createUser(
  @Body() dto: CreateUserDto,
  @UploadedFile() profilePic?: any,
) {
  return this.usersService.createUser(
    dto,
    profilePic,
  );
}
@Get("me")
@UseGuards(JwtAuthGuard)
getMe(@Req() req: any) {
  console.log(req.user);

  return this.usersService.getMe(
    req.user.id,
  );
}
@Get(":id")
getUserById(
  @Param("id", ParseIntPipe) id: number,
) {
  return this.usersService.getUserById(id);
}
@Post("resend-otp")
resendOtp(@Body() dto: ResendOtpDto) {
  return this.usersService.resendOtp(
    dto.email,
  );
}
  // VERIFY OTP
  @Post("verify-otp")
  verifyOtp(@Body() dto: VerifyOtpDto) {
    return this.usersService.verifyOtp(dto);
  }
  @Post("login")
login(@Body() dto: LoginDto) {
 
  return this.usersService.login(dto);
}
@Post("refresh")
refreshToken(
  @Body("refreshToken")
  refreshToken: string,
) {
  return this.usersService.refreshToken(
    refreshToken,
  );
}

@Put(":id")
@UseInterceptors(
  FileInterceptor(
    "profilePic",
    profilePicOptions,
  ),
)
updateUser(
  @Param("id", ParseIntPipe)
  id: number,

  @Body()
  dto: UpdateUserDto,

  @UploadedFile()
  profilePic?: any,
) {
  return this.usersService.updateUser(
    id,
    dto,
    profilePic,
  );
}
@Delete(":id")
deleteUser(
  @Param("id", ParseIntPipe)
  id: number,
) {
  return this.usersService.deleteUser(
    id,
  );
}
@UseGuards(JwtAuthGuard)
@Post("logout")
logout(@Req() req: any) {
  return this.usersService.logout(req.user.id);
}
}