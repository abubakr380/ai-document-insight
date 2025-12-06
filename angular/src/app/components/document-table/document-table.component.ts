import { Component, EventEmitter, Input, Output } from '@angular/core';
import { DocumentItem } from '../../models/document.model';

@Component({
  selector: 'app-document-table',
  templateUrl: './document-table.component.html',
  styleUrls: ['./document-table.component.scss'],
})
export class DocumentTableComponent {
  @Input() documents: DocumentItem[] = [];
  @Input() selectedIds: string[] = [];
  @Output() toggleSelect = new EventEmitter<string>();
  @Output() preview = new EventEmitter<DocumentItem>();

  getInitials(name: string) {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('');
  }
}
