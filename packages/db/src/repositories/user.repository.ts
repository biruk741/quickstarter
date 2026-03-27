import { eq } from "drizzle-orm";

import { db, users } from "../index";

export const UserRepository = {
	async findById(id: string) {
		const result = await db.select().from(users).where(eq(users.id, id));
		return result[0] ?? null;
	},

	async findByEmail(email: string) {
		const result = await db
			.select()
			.from(users)
			.where(eq(users.email, email));
		return result[0] ?? null;
	},

	async findAll() {
		return db.select().from(users);
	},

	async update(id: string, data: Partial<typeof users.$inferInsert>) {
		const result = await db
			.update(users)
			.set({ ...data, updatedAt: new Date() })
			.where(eq(users.id, id))
			.returning();
		return result[0] ?? null;
	},

	async delete(id: string) {
		return db.delete(users).where(eq(users.id, id));
	},
};
