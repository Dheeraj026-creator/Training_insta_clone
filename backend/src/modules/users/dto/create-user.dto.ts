import {
  IsEmail,
  IsOptional,
  IsString,
  MinLength,
  MaxLength,
  Matches,
  IsBoolean,
} from "class-validator";

export class CreateUserDto {
  // 🔥 STRONG USERNAME VALIDATION
  @IsString()
  @MinLength(3)
  @MaxLength(20)
  @Matches(/^(?=.*[a-zA-Z])[a-zA-Z0-9_]+$/, {
    message:
      "Username must contain letters and can only include letters, numbers, and underscores",
  })
  @Matches(/^(?![_]+$).*$/, {
    message: "Username cannot be only underscores",
  })
  username!: string;

  // 🔥 STRONG EMAIL VALIDATION
  @IsEmail({}, { message: "Invalid email format" })
  @Matches(/^[a-zA-Z0-9][a-zA-Z0-9._%+-]*@gmail\.com$/, {
    message: "Only valid Gmail addresses are allowed",
  })
  email!: string;

  // 🔥 PASSWORD STRENGTH
  @IsString()
  @MinLength(6)
  @MaxLength(30)
  @Matches(/^(?=.*[A-Za-z])(?=.*\d).+$/, {
    message: "Password must contain at least 1 letter and 1 number",
  })
  password!: string;

  // OPTIONAL FIELDS

  @IsOptional()
  @IsString()
  @MaxLength(100)
  fullName?: string;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  bio?: string;

  @IsOptional()
  @IsString()
  profilePic?: string;

  @IsOptional()
  @IsBoolean()
  isPrivate?: boolean;
}