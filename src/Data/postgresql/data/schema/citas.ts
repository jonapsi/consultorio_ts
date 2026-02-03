import { pgEnum, integer, pgTable, serial, boolean, timestamp, foreignKey, text } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
//@ts-ignore
import { terapeutas } from './index';
//@ts-ignore
import { pacientes } from './index';

export const estatusCita = pgEnum('estatusCita', [
    'por_confirmar',
    'confirmada',
    'en_progreso',
    'cancelada',
    'reagendada'
])

export const citas = pgTable('citas', {
    id: serial('id').primaryKey(),
    createAt: timestamp().notNull().defaultNow(),
    terapeutaId: integer().references(() => terapeutas.id),
    pacienteId: integer().references(() => pacientes.id),
    nota: text(),
    estatus: estatusCita().notNull().default('por_confirmar'),
    next_week: boolean().default(true)

});



export const citasRelaciones = relations(citas, ({ one }) => ({
    terapeuta: one(terapeutas, {
        fields: [citas.terapeutaId],
        references: [terapeutas.id]
    }),
    paciente: one(pacientes, {
        fields: [citas.terapeutaId],
        references: [pacientes.id]
    })
}))