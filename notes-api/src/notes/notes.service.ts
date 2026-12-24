import { Injectable } from "@nestjs/common";
import { NotesRepository } from "./notes.respository.js";
import { UpdateNote, type CreateNote } from "./notes.types.js";

@Injectable()
export class NotesService{

    constructor(
        private readonly notesRepo: NotesRepository
    ){}

    async getNotes() {
        return await this.notesRepo.getAllNotes();
    }

    async getSingleNote(id: string) {
        return await this.notesRepo.getSingleNote(id);
    }

    async createNote(payload: CreateNote) {
        return await this.notesRepo.createNote(payload);
    }

    async updateNote(id: string, payload: UpdateNote) {
        return await this.notesRepo.updateNote(id, payload);
    }

    async deleteNote(id: string) {
        return await this.notesRepo.deleteNote(id);
    }
}