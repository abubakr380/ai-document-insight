import { Injectable } from '@angular/core';
import { BehaviorSubject, combineLatest, map, of } from 'rxjs';
import { FilterState, DocumentItem } from '../models/document.model';
import { mockDocuments } from '../data/mock-documents';

const initialFilters: FilterState = {
  search: '',
  airworthiness: [],
  engineSeries: [],
  dateFrom: '',
  dateTo: '',
  author: '',
};

@Injectable({ providedIn: 'root' })
export class DocumentStoreService {
  private readonly documents$ = of(mockDocuments);
  private readonly filtersSubject = new BehaviorSubject<FilterState>(initialFilters);
  private readonly selectedIdsSubject = new BehaviorSubject<string[]>([]);
  private readonly previewSubject = new BehaviorSubject<DocumentItem | null>(null);

  readonly filters$ = this.filtersSubject.asObservable();
  readonly selectedIds$ = this.selectedIdsSubject.asObservable();
  readonly preview$ = this.previewSubject.asObservable();

  readonly filteredDocuments$ = combineLatest([this.documents$, this.filters$]).pipe(
    map(([docs, filters]) => this.applyFilters(docs, filters))
  );

  readonly selectedDocuments$ = combineLatest([this.documents$, this.selectedIds$]).pipe(
    map(([docs, ids]) => docs.filter((doc) => ids.includes(doc.id)))
  );

  get currentFilters(): FilterState {
    return this.filtersSubject.value;
  }

  updateFilters(filters: FilterState): void {
    this.filtersSubject.next({ ...filters });
  }

  clearFilters(): void {
    this.filtersSubject.next({ ...initialFilters });
  }

  toggleSelection(id: string): void {
    const current = this.selectedIdsSubject.value;
    const exists = current.includes(id);
    this.selectedIdsSubject.next(
      exists ? current.filter((item) => item !== id) : [...current, id]
    );
  }

  clearSelection(): void {
    this.selectedIdsSubject.next([]);
  }

  setPreview(document: DocumentItem | null): void {
    this.previewSubject.next(document);
  }

  private applyFilters(docs: DocumentItem[], filters: FilterState): DocumentItem[] {
    return docs.filter((doc) => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          doc.title.toLowerCase().includes(searchLower) ||
          doc.author.toLowerCase().includes(searchLower) ||
          doc.document_number.toLowerCase().includes(searchLower) ||
          doc.excerpt?.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      if (filters.airworthiness.length && !filters.airworthiness.includes(doc.airworthiness_classification)) {
        return false;
      }

      if (filters.engineSeries.length && !filters.engineSeries.includes(doc.engine_series)) {
        return false;
      }

      if (filters.author && !doc.author.toLowerCase().includes(filters.author.toLowerCase())) {
        return false;
      }

      if (filters.dateFrom && new Date(doc.date) < new Date(filters.dateFrom)) {
        return false;
      }

      if (filters.dateTo && new Date(doc.date) > new Date(filters.dateTo)) {
        return false;
      }

      return true;
    });
  }
}
