import { integer, pgTable, serial, varchar } from "drizzle-orm/pg-core";
//@ts-ignore
import { terapeutas } from "./index";
// @ts-ignore
import { citas } from './index';
import { relations } from "drizzle-orm";



export const pacientes = pgTable('pacientes', {
    id: serial("id").primaryKey(),
    name: varchar(),
    dx: varchar().default('Por evaluar'),
    terapeutaId: integer('terapeutaId').references(() => terapeutas.id)
});

export const pacientesRelations = relations(pacientes, ({ one, many }) => ({
    terapeuta: one(terapeutas, {
        fields: [pacientes.terapeutaId],
        references: [terapeutas.id]
    }),
    citas: many(citas)
}));

/* export const citasRelations = relations(citas, ({ many }) => ({
    citas: many(citas)
})); */