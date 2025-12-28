import { TestBed } from '@angular/core/testing';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

import { DictionaryService } from './dictionary.service';
import { DictDef } from '../_models/DictDef';
import { environment } from '../../environments/environment.development';

describe('DictionaryService', () => {
  let service: DictionaryService;
  let httpMock: HttpTestingController;

  const mockDicts: DictDef[] = [
    {
      id: 1,
      nameDict: 'OrderStatus',
      numberDict: 1,
      valuePL: 'Nowe',
      valueEN: 'New',
      order: 2,
      deleted: false
    },
    {
      id: 2,
      nameDict: 'OrderStatus',
      numberDict: 2,
      valuePL: 'Zakończone',
      valueEN: 'Completed',
      order: 1,
      deleted: false
    },
    {
      id: 3,
      nameDict: 'OrderStatus',
      numberDict: 3,
      valuePL: 'Usunięte',
      valueEN: 'Deleted',
      order: 3,
      deleted: true
    }
  ];

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DictionaryService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(DictionaryService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should load dictionaries from API', async () => {
    const promise = service.load();

    const req = httpMock.expectOne(environment.apiUrl + '/DictDef');
    expect(req.request.method).toBe('GET');

    req.flush(mockDicts);

    await promise;

    expect(service.getByName('OrderStatus').length).toBe(2);
  });
});
