import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FilterState } from '../../models/document.model';
import { airworthinessOptions, engineSeriesOptions } from '../../data/mock-documents';

@Component({
  selector: 'app-filter-sidebar',
  templateUrl: './filter-sidebar.component.html',
  styleUrls: ['./filter-sidebar.component.scss'],
})
export class FilterSidebarComponent {
  @Input() filters: FilterState;
  @Output() filtersChange = new EventEmitter<FilterState>();
  @Output() clearFilters = new EventEmitter<void>();

  airworthiness = airworthinessOptions;
  engines = engineSeriesOptions;

  constructor() {
    this.filters = {
      search: '',
      airworthiness: [],
      engineSeries: [],
      dateFrom: '',
      dateTo: '',
      author: '',
    };
  }

  toggleArrayValue(list: string[], value: string): string[] {
    return list.includes(value)
      ? list.filter((v) => v !== value)
      : [...list, value];
  }

  updateAuthor(value: string) {
    this.filtersChange.emit({ ...this.filters, author: value });
  }

  updateDate(key: 'dateFrom' | 'dateTo', value: string) {
    this.filtersChange.emit({ ...this.filters, [key]: value });
  }

  toggleAirworthiness(value: string) {
    this.filtersChange.emit({
      ...this.filters,
      airworthiness: this.toggleArrayValue(this.filters.airworthiness, value),
    });
  }

  toggleEngine(value: string) {
    this.filtersChange.emit({
      ...this.filters,
      engineSeries: this.toggleArrayValue(this.filters.engineSeries, value),
    });
  }
}
