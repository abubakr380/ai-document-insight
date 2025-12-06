import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { SummaryQuestion } from "@/types/document";

@Component({
  selector: "app-summary-panel",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      *ngIf="isOpen"
      class="fixed inset-0 z-30 flex items-center justify-center bg-black/40 p-6"
      (click)="onClose.emit()"
    >
      <div
        class="max-h-[80vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl"
        (click)="$event.stopPropagation()"
      >
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-medium text-primary">AI Summary</p>
            <h3 class="text-xl font-semibold text-foreground">
              Questions answered from selected documents
            </h3>
          </div>
          <button
            class="rounded-md border border-border/70 px-3 py-2 text-xs font-medium"
            type="button"
            (click)="onClose.emit()"
          >
            Close
          </button>
        </div>

        <div class="mt-4 space-y-4">
          <div
            *ngFor="let q of questions"
            class="rounded-lg border border-border/60 bg-muted/30 p-4 shadow-inner"
          >
            <p class="text-sm font-semibold text-foreground">{{ q.question }}</p>
            <p class="mt-2 whitespace-pre-line text-sm text-muted-foreground">
              {{ q.answer || (q.isLoading ? "Generating..." : "Waiting to start") }}
            </p>
            <div class="mt-2 text-xs text-primary" *ngIf="q.isLoading">Streaming answer…</div>
            <div class="mt-2 text-xs text-success" *ngIf="q.isComplete">Complete</div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class SummaryPanelComponent {
  @Input() isOpen = false;
  @Input() questions: SummaryQuestion[] = [];
  @Output() onClose = new EventEmitter<void>();
}
