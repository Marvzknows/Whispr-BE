import type { UserRepository } from "../repositories/user.repository.js";

const MIN_QUERY_LENGTH = 3;
const MAX_QUERY_LENGTH = 254;
const MAX_RESULTS = 10;

// Escape LIKE wildcards so "%" and "_" are treated as plain characters
const escapeLike = (s: string) => s.replace(/[\\%_]/g, "\\$&");

export class UserService {
  constructor(private readonly users: UserRepository) {}

  async searchByEmail(rawQuery: string, me: string) {
    const q = rawQuery.trim().toLowerCase();

    if (q.length < MIN_QUERY_LENGTH || q.length > MAX_QUERY_LENGTH) return [];

    return this.users.searchByEmail(escapeLike(q), me, MAX_RESULTS);
  }
}
