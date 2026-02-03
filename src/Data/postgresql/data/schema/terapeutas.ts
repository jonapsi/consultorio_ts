import { varchar, pgTable, serial, boolean } from "drizzle-orm/pg-core";
// @ts-ignore
import { pacientes } from "./index";
// @ts-ignore
import { citas } from './index';
import { relations } from "drizzle-orm";




export const terapeutas = pgTable('terapeutas', {
    id: serial("id").primaryKey(),
    name: varchar(),
    user_name: varchar(),
    password: varchar(),
    is_active: boolean().default(false),
    visible: boolean().default(true)
});

export const terapeutasRelations = relations(terapeutas, ({ many }) => ({
    pacientes: many(pacientes)
}));

export const citasRelaciones = relations(terapeutas, ({ many }) => ({
    citas: many(citas)
}));