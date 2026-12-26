import { isString, isEmpty } from "@nestjs/common/internal"
import { SECURE_KEY_SIZE } from "./constants.js"

export const validateEnv = (config: Record<string, any>) => {

    if (!isString(config.JWT_SECRET) || config.JWT_SECRET.length < SECURE_KEY_SIZE) {
        throw new Error(`JWT key is not proper, either not a string or length is less then ${SECURE_KEY_SIZE}`);
    }

    if (!isString(config.DATABASE_URL) || isEmpty(config.DATABASE_URL)) {
        throw new Error("Database URL is not proper, either not a string or missing.");
    }

    return config;
}

export const normalize = (email: string) => email.trim().normalize('NFC').toLowerCase();