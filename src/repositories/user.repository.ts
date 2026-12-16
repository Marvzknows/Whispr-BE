import { prisma } from "../lib/prisma.js";
import { publicUserSelect } from "../lib/select.js";

export class UserRepository {
  searchByEmail(query: string, excludeId: string, limit: number) {
    return prisma.user.findMany({
      where: {
        id: { not: excludeId },
        email: { contains: query, mode: "insensitive" },
      },
      select: publicUserSelect,
      orderBy: { email: "asc" },
      take: limit,
    });
  }
}
