import { Body, Controller, Delete, Get, Param, Patch, Post } from "@nestjs/common";
import { NotesService } from "./notes.service.js";
import { CreateNoteDto } from "./dto/create-note.dto.js";
import { UpdateNoteDto } from "./dto/update-note.dto.js";

@Controller("notes")
export class NotesController {

    constructor(
        private readonly notesService: NotesService
    ) {}

    @Get()
    getNotes() {
        return this.notesService.getNotes();
    }

    @Get(":id")
    getSingleNote(@Param("id") id: string){
        return this.notesService.getSingleNote(id);
    }

    @Post()
    createNote(@Body() payload: CreateNoteDto) {
        return this.notesService.createNote(payload);
    }

    @Patch(":id")
    updateNote(@Param("id") id: string, @Body() payload: UpdateNoteDto) {
        return this.notesService.updateNote(id, payload);
    }

    @Delete(":id") 
    deleteNote(@Param("id") id: string) {
        return this.notesService.deleteNote(id);
    }
}