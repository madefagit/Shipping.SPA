import { Pipe, PipeTransform, inject } from '@angular/core';
import { DictionaryService } from '../_services/Dictionary.service';


@Pipe({
  name: 'dictLabel',
  standalone: true
})
export class DictLabelPipe implements PipeTransform {

  private dictService = inject(DictionaryService);

  transform(value: number, nameDict: string): string {
    return (
      this.dictService
        .getDropdownOptions(nameDict)
        .find(o => o.value === value)?.label ?? value.toString()
    );
  }
}
