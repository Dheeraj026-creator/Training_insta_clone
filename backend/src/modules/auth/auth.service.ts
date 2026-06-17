import { Injectable } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
export class AuthService {
  constructor(private readonly jwtService: JwtService) {}
async generateTokens(user: any) {
  const payload = {
    id: user.id,
    email: user.email,
    username: user.username,
  };

  const accessToken =
    this.jwtService.sign(payload, {
      secret: process.env.JWT_SECRET,
      expiresIn: "15m",
    });

  const refreshToken =
    this.jwtService.sign(payload, {
      secret: process.env.JWT_REFRESH_SECRET,
      expiresIn: "7d",
    });

  return {
    accessToken,
    refreshToken,
  };
}
async refreshToken(refreshToken: string) {
  const payload = this.jwtService.verify(refreshToken, {
    secret: process.env.JWT_REFRESH_SECRET,
  });

  const accessToken = this.jwtService.sign(
    {
      id: payload.id,
      email: payload.email,
      username: payload.username,
    },
    {
      secret: process.env.JWT_SECRET,
      expiresIn: "15m",
    },
  );

  return {
    accessToken,
  };
}
}