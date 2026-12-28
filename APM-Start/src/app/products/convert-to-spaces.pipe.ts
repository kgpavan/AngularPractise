import {Pipe, PipeTransform} from '@angular/core';

 @Pipe({
    standalone: false,
     name:'convertToSpaces'
 })
export class ConvertToSpaces implements PipeTransform{
    transform(value:string,character:string):string{
        return value.replace(character, ' ');
    }
}