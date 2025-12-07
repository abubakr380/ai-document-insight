import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DocumentItem } from '../../models/document.model';

@Component({
  selector: 'app-selected-documents-panel',
  templateUrl: './selected-documents-panel.component.html',
  styleUrls: ['./selected-documents-panel.component.scss'],
})
export class SelectedDocumentsPanelComponent {
  @Input() documents: DocumentItem[] = [];
  @Input() isLoading = false;
  @Output() removeDocument = new EventEmitter<string>();
  @Output() clearAll = new EventEmitter<void>();
  @Output() summarize = new EventEmitter<void>();
}
