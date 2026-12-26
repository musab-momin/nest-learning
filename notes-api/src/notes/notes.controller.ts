import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { NotesService } from "./notes.service.js";
import { CreateNoteDto } from "./dto/create-note.dto.js";
import { UpdateNoteDto } from "./dto/update-note.dto.js";
import { CurrentUser } from "@nestjs/authentication";

@Controller("notes")
export class NotesController {

    constructor(
        private readonly notesService: NotesService
    ) {}

    @Get()
    getNotes(@CurrentUser("id") userId: string) {
        return this.notesService.getNotes(userId);
    }

    @Get(":id")
    getSingleNote(@CurrentUser("id") userId: string, @Param("id") id: string){
        return this.notesService.getSingleNote(userId, id);
    }

    @Post()
    createNote(@CurrentUser("id") userId: string, @Body() payload: CreateNoteDto) {
        return this.notesService.createNote(userId, payload);
    }

    @Patch(":id")
    updateNote(@CurrentUser("id") userId: string, @Param("id") id: string, @Body() payload: UpdateNoteDto) {
        return this.notesService.updateNote(userId, id, payload);
    }

    @Delete(":id") 
    deleteNote(@CurrentUser("id") userId: string, @Param("id") id: string) {
        return this.notesService.deleteNote(userId, id);
    }
}