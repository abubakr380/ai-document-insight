import { Component, EventEmitter, Input, Output } from "@angular/core";
import { CommonModule } from "@angular/common";
import { Document } from "@/types/document";

@Component({
  selector: "app-document-table",
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overflow-hidden rounded-xl border border-border/70 bg-white shadow">
      <table class="min-w-full divide-y divide-border/70 text-sm">
        <thead class="bg-muted/40 text-xs uppercase tracking-wide text-muted-foreground">
          <tr>
            <th class="px-4 py-3 text-left">Select</th>
            <th class="px-4 py-3 text-left">Title</th>
            <th class="px-4 py-3 text-left">Airworthiness</th>
            <th class="px-4 py-3 text-left">Engine series</th>
            <th class="px-4 py-3 text-left">Date</th>
            <th class="px-4 py-3 text-left">Author</th>
            <th class="px-4 py-3 text-left">Relevance</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-border/60">
          <tr
            *ngFor="let doc of documents"
            class="hover:bg-muted/30"
            (click)="documentClick.emit(doc)"
          >
            <td class="px-4 py-3" (click)="$event.stopPropagation()">
              <input
                type="checkbox"
                class="rounded border-border text-primary focus:ring-primary"
                [checked]="selectedIds.includes(doc.id)"
                (change)="toggleSelect.emit(doc.id)"
              />
            </td>
            <td class="px-4 py-3">
              <div class="font-medium text-foreground">{{ doc.title }}</div>
              <p class="text-xs text-muted-foreground">{{ doc.document_number }}</p>
            </td>
            <td class="px-4 py-3 text-xs">{{ doc.airworthiness_classification }}</td>
            <td class="px-4 py-3 text-xs">{{ doc.engine_series }}</td>
            <td class="px-4 py-3 text-xs">{{ doc.date }}</td>
            <td class="px-4 py-3 text-xs">{{ doc.author }}</td>
            <td class="px-4 py-3 text-xs">
              <span class="rounded-full bg-primary/10 px-2 py-1 font-semibold text-primary">
                {{ doc.relevance_score | number: "1.0-2" }}
              </span>
            </td>
          </tr>
        </tbody>
      </table>
      <div *ngIf="!documents.length" class="p-6 text-center text-sm text-muted-foreground">
        No documents match the current filters.
      </div>
    </div>
  `,
})
export class DocumentTableComponent {
  @Input() documents: Document[] = [];
  @Input() selectedIds: string[] = [];
  @Output() toggleSelect = new EventEmitter<string>();
  @Output() documentClick = new EventEmitter<Document>();
}
