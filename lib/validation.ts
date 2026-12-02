import { z } from "zod";
export const dateSchema = z.string();
export const trackerSchema = z.object({date:dateSchema,trackerBurn:z.number().finite().nonnegative().nullable()});
export const timeSchema = z.string();
export const dayStartTimeSchema = z.string().regex(/^([01]\d|2[0-3]):[0-5]\d$/, "Use a time in HH:MM format");
