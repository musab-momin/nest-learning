import { Module } from "@nestjs/common";
import { NotesController } from "./notes.controller.js";
import { NotesService } from "./notes.service.js";
import { NotesRepository } from "./notes.respository.js";


@Module({
    controllers: [NotesController],
    providers: [NotesService, NotesRepository]
})
export class NotesModule{}