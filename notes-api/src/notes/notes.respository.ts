import { Injectable, NotFoundException } from "@nestjs/common";
import { DatabaseService } from "../database/database.service.js";
import { Note, UpdateNote } from "./notes.types.js";
import { type CreateNote } from "./notes.types.js";

@Injectable()
export class NotesRepository {

    constructor(
        private readonly dbService: DatabaseService
    ) {}

    async getAllNotes() {
        const result = await this.dbService.query<Note>("SELECT id, title, body, created_at, updated_at FROM notes");
        return result.rows;
    }

    async getSingleNote(id: string) {
        const result = await this.dbService.query<Note>("SELECT id, title, body, created_at, updated_at FROM notes WHERE id = $1", [id]);
        return result.rows[0];
    }

    async createNote(payload: CreateNote) {
        const result = await this.dbService.query<Note>("INSERT INTO notes (title, body) VALUES ($1, $2) RETURNING *", [payload.title, payload.body])
        return result.rows[0];
    }

    async updateNote(id: string, payload: UpdateNote) {
        const record = await this.dbService.query("Select id from notes where id = $1", [id]);
        if (record.rowCount === 0) {
            throw new NotFoundException("note does not exist.")
        }

        const hasTitle = payload.title !== undefined;
        const hasBody = payload.body !== undefined;
        
        if (hasTitle && hasBody) {
            const result =  await this.dbService.query(
                "UPDATE notes SET title = $1, body = $2, updated_at = NOW() WHERE id = $3 RETURNING *", 
                [payload.title, payload.body, id])
            return result.rows[0];
            
        } else if (hasTitle) {
            const result = await this.dbService.query(
                "UPDATE notes SET title = $1, updated_at = NOW() WHERE id = $2 RETURNING *", 
                [payload.title, id])
            return result.rows[0];
        } else if (hasBody) {
            const result =  await this.dbService.query(
                "UPDATE notes SET body = $1, updated_at = NOW() WHERE id = $2 RETURNING *", 
                [payload.body, id])
            return result.rows[0];
        }
    }

    async deleteNote(id: string) {
        const result = await this.dbService.query<Note>("DELETE FROM notes WHERE id = $1", [id]);
        return result.rows[0];
    }

}