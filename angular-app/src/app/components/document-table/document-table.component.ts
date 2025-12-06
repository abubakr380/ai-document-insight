import { Component, EventEmitter, Input, Output } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { DocumentItem } from '../../models/document.model';

@Component({
  selector: 'app-document-table',
  templateUrl: './document-table.component.html',
  styleUrls: ['./document-table.component.scss'],
})
export class DocumentTableComponent {
  @Input() set documents(value: DocumentItem[]) {
    this.dataSource.data = value || [];
  }

  @Input() selectedIds: string[] = [];
  @Output() selectDocument = new EventEmitter<string>();
  @Output() openDocument = new EventEmitter<DocumentItem>();

  readonly displayedColumns = ['select', 'title', 'author', 'airworthiness', 'engine', 'date', 'score'];
  readonly dataSource = new MatTableDataSource<DocumentItem>([]);

  toggleRow(event: Event, id: string): void {
    event.stopPropagation();
    this.selectDocument.emit(id);
  }

  rowClicked(doc: DocumentItem): void {
    this.openDocument.emit(doc);
  }

  isSelected(id: string): boolean {
    return this.selectedIds.includes(id);
  }
}
