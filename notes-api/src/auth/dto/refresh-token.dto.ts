import { BadRequestException } from "@nestjs/common";
import { isEmpty, isString, isUndefined } from "lodash";

export class RefreshTokenDto {
    refresh_token!: string;

    static validate(value: unknown): void {
        if (isEmpty(value) || isUndefined(value)) {
            throw new BadRequestException("token is missing.")
        }

        const payload = value as Record<"refresh_token", string>

        if (isEmpty(payload.refresh_token) || !isString(payload.refresh_token) || payload.refresh_token.trim().length < 2) {
            throw new BadRequestException("Invalid token");
        }
    }
}