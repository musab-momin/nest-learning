import { BadRequestException } from "@nestjs/common";

export class UpdateNoteDto {
    title?: string;
    body?: string;


    static validate(value: unknown): void {
        if (
            value === null ||
            typeof value !== 'object' ||
            Array.isArray(value) ||
            Object.keys(value).length === 0
        ) {
            throw new BadRequestException("Payload can not be empty");
        } 

        const payload = value as Record<string, unknown>

        if (payload.title === null || payload.title === "") {
            throw new BadRequestException("Title can not be null or empty");   
        }

        if (payload.body === null) {
            throw new BadRequestException("Body can not be null");
        }

        if (payload.title !== undefined && typeof payload.title !== "string") {
            throw new BadRequestException("Title must be a string");
        }

        if (payload.body !== undefined && typeof payload.body !== "string") {
            throw new BadRequestException("Body must be a string");
        }

        const allowedFields = ["title", "body"];
        const unknownFields = Object.keys(payload).filter(key => !allowedFields.includes(key));

        if (unknownFields.length) {
            throw new BadRequestException(`Unknown fields: ${unknownFields.join(', ')}`)
        }
    }
}