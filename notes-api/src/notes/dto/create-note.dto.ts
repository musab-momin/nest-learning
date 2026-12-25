import { BadRequestException } from "@nestjs/common";

export class CreateNoteDto {
    title!: string;
    body?: string;


    static validate(value: unknown): void {
        if (!value || typeof value !== "object" || Array.isArray(value)) {
            throw new BadRequestException("Invalid request body");
        }

        const payload = value as Record<string, unknown>;

        if (typeof payload.title !== "string" || !payload.title.trim()) {
            throw new BadRequestException("Title is required");
        }

        if (!Object(payload).hasOwnProperty('body')) {
            throw new BadRequestException("Body is required");
        }

        if (payload.body !== undefined && typeof payload.body !== 'string') {
            throw new BadRequestException("Body must be a string");
        }
    }
}