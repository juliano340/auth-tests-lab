import bcrypt from "bcrypt";
import { prisma } from "../lib/prisma";
import { signToken } from "../lib/jwt";
import type { UserDTO, AuthResponse } from "@auth/shared";

export class AuthService {
  async register(data: {
    name: string;
    email: string;
    password: string;
  }): Promise<AuthResponse> {
    const existing = await prisma.user.findUnique({
      where: { email: data.email },
    });
    if (existing) {
      throw new Error("Email already in use");
    }

    const passwordHash = await bcrypt.hash(data.password, 10);

    const user = await prisma.user.create({
      data: { name: data.name, email: data.email, passwordHash },
    });

    const token = signToken({ userId: user.id });

    return { token, user: this.toDTO(user) };
  }

  async login(data: {
    email: string;
    password: string;
  }): Promise<AuthResponse> {
    const user = await prisma.user.findUnique({ where: { email: data.email } });
    if (!user) {
      throw new Error("Invalid email or password");
    }

    const valid = await bcrypt.compare(data.password, user.passwordHash);
    if (!valid) {
      throw new Error("Invalid email or password");
    }

    const token = signToken({ userId: user.id });

    return { token, user: this.toDTO(user) };
  }

  async getMe(userId: number): Promise<UserDTO> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      throw new Error("User not found");
    }

    return this.toDTO(user);
  }

  private toDTO(user: {
    id: number;
    name: string;
    email: string;
    createdAt: Date;
  }): UserDTO {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt.toISOString(),
    };
  }
}
