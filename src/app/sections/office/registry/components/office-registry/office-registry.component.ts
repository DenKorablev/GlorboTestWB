import { CommonModule } from '@angular/common';
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ChangeColorDirective, COLOR_TOKEN } from '../../../shared/directives/change-color.directive';
import { OfficeService } from '../../../shared/services/office.service';
import { OfficeRegistryItemComponent } from '../office-registry-item/office-registry-item.component';

@Component({
    selector: 'app-office-registry',
    imports: [CommonModule, OfficeRegistryItemComponent, ChangeColorDirective],
    templateUrl: './office-registry.component.html',
    styleUrl: './office-registry.component.scss',
    changeDetection: ChangeDetectionStrategy.OnPush,
    providers: [OfficeService, { provide: COLOR_TOKEN, useValue: 'red' }],
})
export default class OfficeRegistryComponent {
    public color: string = inject(COLOR_TOKEN);
    public items$ = inject(OfficeService, { self: true }).getOfficeView$();
}
