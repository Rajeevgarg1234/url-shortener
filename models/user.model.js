import { pgTable, uuid , varchar , text ,timestamp} from "drizzle-orm/pg-core"

export const userTable = pgTable('users',{
    id: uuid().primaryKey().defaultRandom(),
    firstname: varchar({ length:255 }).notNull().unique(),
    lastname: varchar({ length: 255 }),
    email: varchar({ length: 255 }).unique().notNull(),
    password: text().notNull(),
    salt: text().notNull(), 
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().$onUpdate(() => new Date()),
});

