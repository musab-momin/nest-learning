import { Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";
import { Note, UpdateNote } from "./notes.types.js";
import { type CreateNote } from "./notes.types.js";

@Injectable()
export class NotesRepository {

    constructor(
        private readonly dbService: DatabaseService
    ) {}

    async getAllNotes(userId: string) {
        const result = await this.dbService.query<Note>("SELECT id, title, body, created_at, updated_at FROM notes WHERE owner_id=$1", [userId]);
        return result.rows;
    }

    async getSingleNote(userId: string, id: string) {
        const result = await this.dbService.query<Note>("SELECT id, title, body, created_at, updated_at FROM notes WHERE owner_id=$1 AND id=$2", [userId, id]);
        return result.rows[0];
    }

    async createNote(userId: string, payload: CreateNote) {
        const result = await this.dbService.query<Note>("INSERT INTO notes (title, body, owner_id) VALUES ($1, $2, $3) RETURNING *", [payload.title, payload.body, userId])
        return result.rows[0];
    }

    async updateNote(userId: string, id: string, payload: UpdateNote) {
        const record = await this.dbService.query("Select id from notes where id = $1", [id]);
        if (record.rowCount === 0) {
            throw new NotFoundException("note does not exist.")
        }

        const hasTitle = payload.title !== undefined;
        const hasBody = payload.body !== undefined;

        const fields: string [] = [];
        const values: unknown [] = [];
        
        if (hasTitle) {
            values.push(payload.title);
            fields.push(`title = $${values.length}`);
        }

        if (hasBody) {
            values.push(payload.body);
            fields.push(`body = $${values.length}`);
        }

        values.push(id);
        values.push(userId);
        
        fields.push(`updated_at = NOW()`);
        
        const result = await this.dbService.query(`UPDATE notes SET ${fields.join(", ")} WHERE id=$${values.length - 1} AND owner_id=$${values.length} RETURNING *`, [...values]);
        
        return result.rows[0];
    }

    async deleteNote(userId: string, id: string) {
        const result = await this.dbService.query<Note>("DELETE FROM notes WHERE id = $1 AND owner_id=$2", [id, userId]);
        return result.rows[0];
    }

}