import { BadRequestException } from "@nestjs/common";
import lodash from "lodash";
import { EMAIL_REGEX, REQUIRED_PASSWORD_SIZE } from "../../utils/constants.js";

const { isArray, isEmpty, isNull, isString, isUndefined } = lodash;

export class SignInDto {
    email!: string;
    password!: string;



    static validate(value: unknown): void {

        if (isNull(value) || isUndefined(value) || isEmpty(value) || isArray(value)) {
            throw new BadRequestException("User can not be empty")
        }

        const payload = value as Record<string, string>

        const allowedFields = ["email", "password"]
        const extraFields = Object.keys(payload).filter((key) => !allowedFields.includes(key));

        if (extraFields.length) {
            throw new BadRequestException("Bad Request");
        }

        if (isEmpty(payload.email) || !isString(payload.email)) {
            throw new BadRequestException("email is required and must be in string format");
        }

        if (!EMAIL_REGEX.test(payload.email)) {
            throw new BadRequestException("email is not valid")
        }

        if (isEmpty(payload.password) || !isString(payload.password)) {
            throw new BadRequestException("password is required")
        }
    }
}