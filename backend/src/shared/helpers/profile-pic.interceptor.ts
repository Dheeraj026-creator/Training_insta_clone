import { BadRequestException } from "@nestjs/common";

export const profilePicOptions = {
  limits: {
    fileSize: 20 * 1024 * 1024,
  },
  fileFilter: (
    req: any,
    file: any,
    cb: any,
  ) => {
    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
      "image/webp",
    ];

    if (
      !allowedTypes.includes(file.mimetype)
    ) {
      return cb(
        new BadRequestException(
          "Only JPG, JPEG, PNG and WEBP images are allowed",
        ),
        false,
      );
    }

    cb(null, true);
  },
};