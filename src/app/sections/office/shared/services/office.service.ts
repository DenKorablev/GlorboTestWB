import { inject, Injectable } from '@angular/core';
import { concatMap, map, Observable, of, switchMap, toArray } from 'rxjs';
import { OfficeContacts, OfficeView } from '../models/office.models';
import { OfficeApiService } from './office-api.service';

@Injectable()
export class OfficeService {
    private api = inject(OfficeApiService, { skipSelf: true });

    getOfficeView$(): Observable<OfficeView[]> {
        return this.api.list().pipe(
            concatMap((list) => list),
            concatMap((list) => {
                return this.api.getCoordinates(list.id).pipe(
                    map((coordinates) => ({ ...list, coordinates: coordinates.coordinates }))
             )
            }),
            toArray(),
            switchMap((list) => {
                const ids = list.map((l) => l.id);
                return this.api.listContacts(ids).pipe(
                    map((contacts) => {
                        return list.map((l) => {
                            const contact = contacts.find((c) => c.officeId === l.id) as OfficeContacts;
                            return {   ...l, phoneNumber: contact.phoneNumber };
                        })
                    })
                )
            }),
        )
    }
}
