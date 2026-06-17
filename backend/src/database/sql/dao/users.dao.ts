import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "../models/user.model";

@Injectable()
export class UsersDao {
  constructor(
    @InjectRepository(User)
    private userRepository: Repository<User>,
  ) {}

  create(userData: Partial<User>) {
    const user = this.userRepository.create(userData);
    return this.userRepository.save(user);
  }
A
  findAll() {
    return this.userRepository.find({
      select: {
        id: true,
        username: true,
        email: true,
        fullName: true,
        bio: true,
        profilePic: true,
        isPrivate: true,
        createdAt: true,
      },
    });
  }
findByUsername(username: string) {
  return this.userRepository.findOne({
    where: { username },
  });
}
  findById(id: number) {
    return this.userRepository.findOne({
      where: { id },
      select: {
        id: true,
        username: true,
        email: true,
        fullName: true,
        bio: true,
        profilePic: true,
        isPrivate: true,
        createdAt: true,
      },
    });
  }
async update(id: number, data: Partial<User>) {
  await this.userRepository.update(id, data);
  return this.findById(id);
}
  findByEmail(email: string) {
    return this.userRepository.findOne({
      where: { email },
    });
  }
  async delete(id: number) {
  await this.userRepository.delete(id);
}
}