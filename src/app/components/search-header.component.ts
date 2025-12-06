import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: "app-search-header",
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <header
      class="flex items-center justify-between border-b border-border/60 bg-white/70 px-6 py-4 shadow-sm backdrop-blur supports-[backdrop-filter]:bg-white/60"
    >
      <div>
        <p class="text-sm font-medium text-primary">AI Document Insight</p>
        <h1 class="text-2xl font-semibold text-foreground">
          Document Search & Summarization
        </h1>
        <p class="text-sm text-muted-foreground">
          Explore maintenance procedures, inspection guidance, and engineering notes.
        </p>
      </div>
      <div class="flex items-center gap-3">
        <input
          class="w-72 rounded-lg border border-border/80 bg-white px-3 py-2 text-sm shadow-sm focus:border-primary focus:outline-none"
          type="text"
          placeholder="Search documents, authors, or numbers"
          [(ngModel)]="searchQuery"
          (ngModelChange)="onSearchChange.emit($event)"
        />
        <span
          class="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
        >
          {{ resultCount }} matches
        </span>
      </div>
    </header>
  `,
})
export class SearchHeaderComponent {
  @Input() searchQuery = "";
  @Input() resultCount = 0;
  @Output() onSearchChange = new EventEmitter<string>();
}
