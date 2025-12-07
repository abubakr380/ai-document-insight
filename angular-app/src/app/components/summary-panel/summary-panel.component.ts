import { Component, EventEmitter, Input, Output } from '@angular/core';
import { SummaryQuestion } from '../../models/document.model';

@Component({
  selector: 'app-summary-panel',
  templateUrl: './summary-panel.component.html',
  styleUrls: ['./summary-panel.component.scss'],
})
export class SummaryPanelComponent {
  @Input() isOpen = false;
  @Input() questions: SummaryQuestion[] = [];
  @Input() isLoading = false;
  @Output() closePanel = new EventEmitter<void>();
}
