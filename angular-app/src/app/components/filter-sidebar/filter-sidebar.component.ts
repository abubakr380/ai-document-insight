import { Component, EventEmitter, Input, OnChanges, Output, SimpleChanges } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { airworthinessOptions, engineSeriesOptions } from '../../data/mock-documents';
import { FilterState } from '../../models/document.model';

@Component({
  selector: 'app-filter-sidebar',
  templateUrl: './filter-sidebar.component.html',
  styleUrls: ['./filter-sidebar.component.scss'],
})
export class FilterSidebarComponent implements OnChanges {
  @Input() filters!: FilterState;
  @Output() filtersChange = new EventEmitter<FilterState>();
  @Output() clearFilters = new EventEmitter<void>();

  readonly airworthiness = airworthinessOptions;
  readonly engineSeries = engineSeriesOptions;

  form: FormGroup = this.fb.group({
    search: [''],
    airworthiness: [[]],
    engineSeries: [[]],
    dateFrom: [''],
    dateTo: [''],
    author: [''],
  });

  constructor(private fb: FormBuilder) {
    this.form.valueChanges.subscribe((value) => {
      const next: FilterState = {
        search: value.search || '',
        airworthiness: value.airworthiness || [],
        engineSeries: value.engineSeries || [],
        dateFrom: value.dateFrom || '',
        dateTo: value.dateTo || '',
        author: value.author || '',
      };
      this.filtersChange.emit(next);
    });
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['filters']?.currentValue) {
      this.form.patchValue({ ...this.filters }, { emitEvent: false });
    }
  }

  resetFilters(): void {
    this.clearFilters.emit();
    this.form.reset({
      search: '',
      airworthiness: [],
      engineSeries: [],
      dateFrom: '',
      dateTo: '',
      author: '',
    });
  }
}
