import { ArgumentMetadata, HttpException, HttpStatus, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class ValidateuserPipe implements PipeTransform {
  transform(value: any, metadata: ArgumentMetadata) {
    console.log('Value:', value);
    console.log('Metadata:', metadata);
    const ageNumber = parseInt(value.age.toString(), 10);
    if(isNaN(ageNumber) || ageNumber <= 0){
        throw new HttpException("Invalid age provided. Age must be a positive number.", HttpStatus.BAD_REQUEST);
    }
    return { ...value, age: ageNumber };
  }
}
