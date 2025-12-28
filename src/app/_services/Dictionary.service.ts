import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { DictDef } from '../_models/DictDef';
import { DropdownOption } from '../_models/DropdownOption';
import { environment } from '../../environments/environment.development';


// 🔹 nowy typ języka
export type Lang = 'PL' | 'EN';


@Injectable({ providedIn: 'root' })
export class DictionaryService {

  baseUrl = environment.apiUrl + '/DictDef';

  private readonly _dicts = signal<DictDef[]>([]);

  // 🔥 grupowanie po nameDict
  groupedByName = computed(() => {
    const map = new Map<string, DictDef[]>();

    for (const d of this._dicts()) {
      if (d.deleted) continue;

      if (!map.has(d.nameDict)) {
        map.set(d.nameDict, []);
      }

      map.get(d.nameDict)!.push(d);
    }

    // sortowanie po order
    map.forEach(list =>
      list.sort((a, b) => a.order - b.order)
    );

    return map;
  });

  constructor(private http: HttpClient) { }

  load(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.http.get<DictDef[]>(this.baseUrl).subscribe({
        next: data => {
          this._dicts.set(data);
          resolve();
        },
        error: err => reject(err)
      });
    });
  }

  // 📦 szybki dostęp
  getByName(nameDict: string): DictDef[] {
    return this.groupedByName().get(nameDict) ?? [];
  }

  // 🔤 tłumaczenie
  translate(nameDict: string, valueEN: string): string {
    return this.getByName(nameDict)
      .find(d => d.valueEN === valueEN)?.valuePL ?? valueEN;
  }


  getDropdownOptions(
    nameDict: string,
    lang: Lang = 'PL' // <- zamiast 'PL' | 'EN'
  ): DropdownOption[] {

    return this.getByName(nameDict).map(d => ({
      label: lang === 'PL' ? d.valuePL : d.valueEN,
      value: d.numberDict
    }));
  }


  getLabelByNumber(
    nameDict: string,
    numberDict: number,
    lang: Lang = 'PL' // <- zamiast 'PL' | 'EN'
  ): string {
    return (
      this.getByName(nameDict)
        .find(d => d.numberDict === numberDict)
      ?.[lang === 'PL' ? 'valuePL' : 'valueEN']
      ?? numberDict.toString()
    );
  }


}
// słowniki z bazy

// CustomerType
// DriverStatus
// EmployeeStatus
// MaintenanceType
// OrderStatus
// PermissionType
// ShipmentStatus
// ShipmentType
// TrackingEventType
// VehicleStatus
// VehicleType
