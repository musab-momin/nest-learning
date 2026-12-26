import { Injectable } from "@nestjs/common";
import { NotesRepository } from "./notes.respository.js";
import { UpdateNote, type CreateNote } from "./notes.types.js";

@Injectable()
export class NotesService{

    constructor(
        private readonly notesRepo: NotesRepository
    ){}

    async getNotes(userId: string) {
        return await this.notesRepo.getAllNotes(userId);
    }

    async getSingleNote(userId: string, id: string) {
        return await this.notesRepo.getSingleNote(userId, id);
    }

    async createNote(userId: string, payload: CreateNote) {
        return await this.notesRepo.createNote(userId, payload);
    }

    async updateNote(userId: string, id: string, payload: UpdateNote) {
        return await this.notesRepo.updateNote(userId, id, payload);
    }

    async deleteNote(userId: string, id: string) {
        return await this.notesRepo.deleteNote(userId, id);
    }
}