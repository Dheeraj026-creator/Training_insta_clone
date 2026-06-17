import { Injectable, NotFoundException, ConflictException } from "@nestjs/common";
import { UsersDao } from "src/database/sql/dao/users.dao";
import { CreateUserDto } from "./dto/create-user.dto";
import { VerifyOtpDto } from "./dto/verify-otp.dto";
import * as bcrypt from "bcrypt";
import { MailService } from "../mail/mail.service";
import { generateOtp } from "src/utils/otp.util";
import { AzureService } from "../azure/azure.service";
import { LoginDto } from "./dto/login.dto";
import { AuthService } from "../auth/auth.service";
import { UpdateUserDto } from "./dto/update-user.dto";
import { FollowsDao } from "src/database/sql/dao/follows.dao";

@Injectable()
export class UsersService {
  constructor(
    private readonly usersDao: UsersDao,private readonly followsDao: FollowsDao,
    private readonly mailService: MailService,  private readonly azureService: AzureService, private readonly authService: AuthService,
      
  ) {}
async getUserById(id: number) {
  const user = await this.usersDao.findById(id);

  if (!user) {
    throw new NotFoundException("User not found");
  }

  let profilePic: string | null = null;

  if (user.profilePic) {
    profilePic =this.azureService.generateSasUrl(
        user.profilePic,
      );
  }

  return {
    ...user,
    profilePic,
  };
}
  // REGISTER USER
async createUser(
  dto: CreateUserDto,
  profilePic?: any,
) {
  const existingEmail = await this.usersDao.findByEmail(
    dto.email,
  );

  const existingUsername =
    await this.usersDao.findByUsername(
      dto.username,
    );

  if (
    existingUsername &&
    existingUsername.isVerified
  ) {
    throw new ConflictException(
      "Username already exists",
    );
  }

  const hashedPassword = await bcrypt.hash(
    dto.password,
    10,
  );

  const otp = generateOtp();

  const otpExpiresAt = new Date(
    Date.now() + 5 * 60 * 1000,
  );

  let profilePicUrl: string | null = null;

  // Upload image to Azure if provided
  if (profilePic) {
    profilePicUrl =
      await this.azureService.uploadFile(
        profilePic,
      );
  }

  // Existing Email
  if (existingEmail) {
    if (existingEmail.isVerified) {
      throw new ConflictException(
        "Email already exists",
      );
    }

    await this.usersDao.update(
      existingEmail.id,
      {
        ...dto,
        profilePic: profilePicUrl ?? undefined,
        password: hashedPassword,
        otp,
        otpExpiresAt,
        isVerified: false,
      },
    );

    await this.mailService.sendOtpEmail(
      dto.email,
      otp,
    );

    return {
      message:
        "Account updated. New OTP sent to email.",
    };
  }

  // New User
  const user = await this.usersDao.create({
    ...dto,
    profilePic: profilePicUrl ?? undefined,
    password: hashedPassword,
    otp,
    otpExpiresAt,
    isVerified: false,
  });

  await this.mailService.sendOtpEmail(
    dto.email,
    otp,
  );

  return {
    message: "OTP sent to email",
    userId: user.id,
  };
}
  // VERIFY OTP
  async verifyOtp(dto: VerifyOtpDto) {
    const user = await this.usersDao.findByEmail(dto.email);

    if (!user) {
      throw new NotFoundException("User not found");
    }

    if (user.isVerified) {
      return { message: "User already verified" };
    }

    if (user.otp !== dto.otp) {
      throw new ConflictException("Invalid OTP");
    }

if (!user.otpExpiresAt || new Date() > user.otpExpiresAt) {
  throw new ConflictException("OTP expired or invalid");
}
    await this.usersDao.update(user.id, {
      isVerified: true,
      otp: null,
      otpExpiresAt: null,
    });

    return {
      message: "Email verified successfully",
    };
  }async resendOtp(email: string) {
  const user = await this.usersDao.findByEmail(email);

  if (!user) {
    throw new NotFoundException("User not found");
  }

  if (user.isVerified) {
    throw new ConflictException(
      "User is already verified",
    );
  }

  const otp = generateOtp();

  const otpExpiresAt = new Date(
    Date.now() + 5 * 60 * 1000,
  );

  await this.usersDao.update(user.id, {
    otp,
    otpExpiresAt,
  });

  await this.mailService.sendOtpEmail(
    email,
    otp,
  );

  return {
    message: "New OTP sent successfully",
  };
}async uploadProfilePic(
  file: any,
) {
  const imageUrl =
    await this.azureService.uploadFile(
      file,
    );

  return {
    imageUrl,
  };
}
async login(dto: LoginDto) {
  const user = await this.usersDao.findByEmail(dto.email);
console.log("JWT SECRET:", process.env.JWT_SECRET);
  if (!user) {
    throw new NotFoundException("User not found");
  }

  if (!user.isVerified) {
    throw new ConflictException("Please verify OTP first");
  }

  const isMatch = await bcrypt.compare(dto.password, user.password);

  if (!isMatch) {
    throw new ConflictException("Invalid credentials");
  }

const tokens =
  await this.authService.generateTokens(user);

// SAVE refresh token in DB
await this.usersDao.update(user.id, {
  refreshToken: tokens.refreshToken,
});

return {
  message: "Login successful",
  ...tokens,
};
}
async updateUser(
  id: number,
  dto: UpdateUserDto,
  profilePic?: any,
) {
  const user =
    await this.usersDao.findById(id);

  if (!user) {
    throw new NotFoundException(
      "User not found",
    );
  }

  let profilePicUrl: string | undefined;

  if (profilePic) {
    profilePicUrl =
      await this.azureService.uploadFile(
        profilePic,
      );
  }

  const updatedUser =
    await this.usersDao.update(id, {
      ...dto,
      ...(profilePicUrl && {
        profilePic: profilePicUrl,
      }),
    });

  return {
    message:
      "Profile updated successfully",
    user: updatedUser,
  };
}
async getMe(userId: number) {
  const user = await this.usersDao.findById(userId);

  if (!user) {
    throw new NotFoundException("User not found");
  }

  let profilePic: string | null = null;

  if (user.profilePic) {
    profilePic = this.azureService.generateSasUrl(
      user.profilePic,
    );
  }

  const followersCount =
    await this.followsDao.countFollowers(user.id);

  const followingCount =
    await this.followsDao.countFollowing(user.id);

  return {
    ...user,
    profilePic,
    followersCount,
    followingCount,
  };
}
async refreshToken(
  refreshToken: string,
) {
  return this.authService.refreshToken(
    refreshToken,
  );
}
async deleteUser(id: number) {
  const user =
    await this.usersDao.findById(id);

  if (!user) {
    throw new NotFoundException(
      "User not found",
    );
  }

  await this.usersDao.delete(id);

  return {
    message:
      "Account deleted successfully",
  };
}async logout(userId: number) {
  await this.usersDao.update(userId, {
    refreshToken: null,
  });

  return {
    message: "Logged out successfully",
  };
}
}