import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DocumentItem } from '../../models/document.model';

@Component({
  selector: 'app-document-preview-modal',
  templateUrl: './document-preview-modal.component.html',
  styleUrls: ['./document-preview-modal.component.scss'],
})
export class DocumentPreviewModalComponent {
  @Input() document: DocumentItem | null = null;
  @Output() close = new EventEmitter<void>();
}
