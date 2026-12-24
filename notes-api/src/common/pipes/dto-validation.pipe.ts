import { ArgumentMetadata, Injectable, PipeTransform, Type } from "@nestjs/common";


type ValidatableDto = Type<unknown> & {
  validate?: (value: unknown) => void;
};

@Injectable()
export class DtoValidation implements PipeTransform {
    
    transform(value: any, metadata: ArgumentMetadata) {
        const metaType = metadata.metatype as ValidatableDto | undefined;

        if (metaType !== undefined && typeof metaType.validate === 'function') {
            metaType?.validate(value);
        }

        return value;
    }
    
}