import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Document } from "@/types/document";

@Component({
  selector: "app-selected-documents-panel",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="fixed bottom-0 left-0 right-0 border-t border-border/70 bg-white/90 px-6 py-4 shadow-xl backdrop-blur"
    >
      <div class="flex items-start justify-between gap-4">
        <div>
          <p class="text-sm font-semibold text-foreground">Selected documents</p>
          <p class="text-xs text-muted-foreground">
            {{ documents.length }} chosen for summarization
          </p>
        </div>
        <div class="flex flex-1 flex-wrap gap-2">
          <span
            *ngFor="let doc of documents"
            class="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs text-primary"
          >
            {{ doc.title }}
            <button
              class="text-primary hover:underline"
              type="button"
              (click)="remove.emit(doc.id)"
            >
              ×
            </button>
          </span>
        </div>
        <div class="flex items-center gap-2">
          <button
            class="rounded-md border border-border/70 px-3 py-2 text-xs font-medium text-foreground hover:bg-muted"
            type="button"
            (click)="clearAll.emit()"
          >
            Clear
          </button>
          <button
            class="rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white shadow disabled:opacity-70"
            type="button"
            [disabled]="!documents.length || isLoading"
            (click)="summarize.emit()"
          >
            {{ isLoading ? "Generating..." : "Generate summary" }}
          </button>
        </div>
      </div>
    </div>
  `,
})
export class SelectedDocumentsPanelComponent {
  @Input() documents: Document[] = [];
  @Input() isLoading = false;
  @Output() summarize = new EventEmitter<void>();
  @Output() remove = new EventEmitter<string>();
  @Output() clearAll = new EventEmitter<void>();
}
