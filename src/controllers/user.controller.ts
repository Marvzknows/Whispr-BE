import type { Request, Response } from "express";
import type { UserService } from "../services/user.service.js";
import { AppError } from "../utils/errors.js";

export class UserController {
  private readonly userService: UserService;

  constructor(userService: UserService) {
    this.userService = userService;
  }

  searchUsers = async (req: Request, res: Response) => {
    const { email } = req.query;

    if (typeof email !== "string") {
      throw new AppError(400, "email query parameter is required");
    }

    const users = await this.userService.searchByEmail(
      email,
      res.locals.userId,
    );

    res.set("Cache-Control", "no-store"); // no stale results while typing
    res.json({ users });
  };
}
