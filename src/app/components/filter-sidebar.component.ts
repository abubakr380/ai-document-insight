import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { FilterState } from "@/types/document";
import { airworthinessOptions, engineSeriesOptions } from "@/data/mockDocuments";

@Component({
  selector: "app-filter-sidebar",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <aside
      class="w-80 border-r border-border/70 bg-sidebar-background/60 p-4 shadow-inner backdrop-blur supports-[backdrop-filter]:bg-white/40"
    >
      <div class="flex items-center justify-between">
        <h2 class="text-sm font-semibold text-foreground">Filters</h2>
        <button
          class="text-xs font-medium text-primary underline"
          type="button"
          (click)="onClearFilters.emit()"
        >
          Clear all
        </button>
      </div>

      <div class="mt-4 space-y-6 text-sm text-foreground">
        <div>
          <p class="font-medium mb-2">Airworthiness</p>
          <label
            *ngFor="let option of airworthiness"
            class="mb-2 flex items-center gap-2"
          >
            <input
              type="checkbox"
              class="rounded border-border text-primary focus:ring-primary"
              [checked]="filters.airworthiness.includes(option)"
              (change)="toggleArrayValue('airworthiness', option)"
            />
            <span>{{ option }}</span>
          </label>
        </div>

        <div>
          <p class="font-medium mb-2">Engine series</p>
          <label
            *ngFor="let option of engineSeries"
            class="mb-2 flex items-center gap-2"
          >
            <input
              type="checkbox"
              class="rounded border-border text-primary focus:ring-primary"
              [checked]="filters.engineSeries.includes(option)"
              (change)="toggleArrayValue('engineSeries', option)"
            />
            <span>{{ option }}</span>
          </label>
        </div>

        <div class="grid grid-cols-2 gap-3">
          <div>
            <p class="font-medium mb-1">Date from</p>
            <input
              type="date"
              class="w-full rounded border border-border/80 bg-white px-2 py-1 text-xs"
              [(ngModel)]="filters.dateFrom"
              (ngModelChange)="filtersChange.emit(structuredClone(filters))"
            />
          </div>
          <div>
            <p class="font-medium mb-1">Date to</p>
            <input
              type="date"
              class="w-full rounded border border-border/80 bg-white px-2 py-1 text-xs"
              [(ngModel)]="filters.dateTo"
              (ngModelChange)="filtersChange.emit(structuredClone(filters))"
            />
          </div>
        </div>

        <div>
          <p class="font-medium mb-1">Author</p>
          <input
            type="text"
            class="w-full rounded border border-border/80 bg-white px-2 py-1 text-xs"
            placeholder="Search author"
            [(ngModel)]="filters.author"
            (ngModelChange)="filtersChange.emit(structuredClone(filters))"
          />
        </div>
      </div>
    </aside>
  `,
})
export class FilterSidebarComponent {
  @Input() filters: FilterState = {
    search: "",
    airworthiness: [],
    engineSeries: [],
    dateFrom: "",
    dateTo: "",
    author: "",
  };
  @Output() filtersChange = new EventEmitter<FilterState>();
  @Output() onClearFilters = new EventEmitter<void>();

  airworthiness = airworthinessOptions;
  engineSeries = engineSeriesOptions;

  toggleArrayValue(key: "airworthiness" | "engineSeries", value: string) {
    const updated = structuredClone(this.filters);
    const target = updated[key];
    if (target.includes(value)) {
      updated[key] = target.filter((v) => v !== value);
    } else {
      updated[key] = [...target, value];
    }
    this.filtersChange.emit(updated);
  }
}
