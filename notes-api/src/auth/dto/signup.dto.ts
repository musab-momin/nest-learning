import { BadRequestException } from "@nestjs/common";
import lodash from 'lodash';
import { EMAIL_REGEX, REQUIRED_PASSWORD_SIZE } from "../../utils/constants.js";

const { isNull, isUndefined, isEmpty, isArray, isString } = lodash
export class SignUpDto {
    name!: string;
    email!: string;
    password!: string;



    static validate(value: unknown): void {

        if (isNull(value) || isUndefined(value) || isEmpty(value) || isArray(value)) {
            throw new BadRequestException("User can not be empty")
        }

        const payload = value as Record<string, string>

        const allowedFields = ["name", "email", "password"]
        const extraFields = Object.keys(payload).filter((key) => !allowedFields.includes(key));

        if (extraFields.length) {
            throw new BadRequestException("User requires name, email and password only");
        }

        if (isEmpty(payload.name) || !isString(payload.name)) {
            throw new BadRequestException("User must have a name in string format");
        }

        if (isEmpty(payload.email) || !isString(payload.email)) {
            throw new BadRequestException("User must have a email in string format");
        }

        if (!EMAIL_REGEX.test(payload.email)) {
            throw new BadRequestException("User must have a valid email")
        }

        if (isEmpty(payload.password) || !isString(payload.password) || payload.password.length < REQUIRED_PASSWORD_SIZE) {
            throw new BadRequestException(`User must have a password on minimum ${REQUIRED_PASSWORD_SIZE} size`)
        }
    }
}