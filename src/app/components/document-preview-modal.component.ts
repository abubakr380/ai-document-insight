import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Document } from "@/types/document";

@Component({
  selector: "app-document-preview-modal",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="document"
      class="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-6"
      (click)="onClose.emit()"
    >
      <div
        class="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl"
        (click)="$event.stopPropagation()"
      >
        <div class="flex items-start justify-between">
          <div>
            <p class="text-sm font-medium text-primary">{{ document?.document_number }}</p>
            <h3 class="text-xl font-semibold text-foreground">{{ document?.title }}</h3>
            <p class="text-sm text-muted-foreground">By {{ document?.author }}</p>
          </div>
          <button
            class="rounded-md border border-border/70 px-3 py-2 text-xs font-medium"
            type="button"
            (click)="onClose.emit()"
          >
            Close
          </button>
        </div>

        <div class="mt-4 grid grid-cols-2 gap-3 text-xs text-foreground">
          <p><span class="font-semibold">Airworthiness:</span> {{ document?.airworthiness_classification }}</p>
          <p><span class="font-semibold">Engine series:</span> {{ document?.engine_series }}</p>
          <p><span class="font-semibold">Date:</span> {{ document?.date }}</p>
          <p><span class="font-semibold">Relevance score:</span> {{ document?.relevance_score | number: '1.0-2' }}</p>
        </div>

        <div class="mt-4 rounded-lg border border-border/60 bg-muted/30 p-4 text-sm text-foreground">
          <p>{{ document?.excerpt }}</p>
        </div>
      </div>
    </div>
  `,
})
export class DocumentPreviewModalComponent {
  @Input() document: Document | null = null;
  @Output() onClose = new EventEmitter<void>();
}
