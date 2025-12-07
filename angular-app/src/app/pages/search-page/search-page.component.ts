import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Observable } from 'rxjs';
import { DocumentItem, FilterState, SummaryQuestion } from '../../models/document.model';
import { DocumentStoreService } from '../../services/document-store.service';
import { SummaryService } from '../../services/summary.service';

@Component({
  selector: 'app-search-page',
  templateUrl: './search-page.component.html',
  styleUrls: ['./search-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SearchPageComponent {
  filters$: Observable<FilterState> = this.store.filters$;
  documents$: Observable<DocumentItem[]> = this.store.filteredDocuments$;
  selectedIds$: Observable<string[]> = this.store.selectedIds$;
  selectedDocuments$: Observable<DocumentItem[]> = this.store.selectedDocuments$;
  preview$: Observable<DocumentItem | null> = this.store.preview$;

  summaryQuestions$: Observable<SummaryQuestion[]> = this.summary.questions$;
  isSummaryOpen$: Observable<boolean> = this.summary.isOpen$;
  isGenerating$: Observable<boolean> = this.summary.isGenerating$;

  constructor(private store: DocumentStoreService, private summary: SummaryService) {}

  onSearchChange(search: string): void {
    const filters = { ...this.store.currentFilters, search };
    this.store.updateFilters(filters);
  }

  onFilterChange(filters: FilterState): void {
    this.store.updateFilters(filters);
  }

  clearFilters(): void {
    this.store.clearFilters();
  }

  toggleSelection(id: string): void {
    this.store.toggleSelection(id);
  }

  clearSelection(): void {
    this.store.clearSelection();
  }

  openPreview(doc: DocumentItem): void {
    this.store.setPreview(doc);
  }

  closePreview(): void {
    this.store.setPreview(null);
  }

  summarize(): void {
    this.summary.startStreaming();
  }

  closeSummary(): void {
    this.summary.closePanel();
  }
}
