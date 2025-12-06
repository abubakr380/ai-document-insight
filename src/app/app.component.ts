import { Component, signal, computed } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";
import { Document, FilterState, SummaryQuestion } from "@/types/document";
import { mockDocuments, summaryQuestions } from "@/data/mockDocuments";
import { SearchHeaderComponent } from "./components/search-header.component";
import { FilterSidebarComponent } from "./components/filter-sidebar.component";
import { DocumentTableComponent } from "./components/document-table.component";
import { SelectedDocumentsPanelComponent } from "./components/selected-documents-panel.component";
import { SummaryPanelComponent } from "./components/summary-panel.component";
import { DocumentPreviewModalComponent } from "./components/document-preview-modal.component";

const initialFilters: FilterState = {
  search: "",
  airworthiness: [],
  engineSeries: [],
  dateFrom: "",
  dateTo: "",
  author: "",
};

@Component({
  selector: "app-root",
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SearchHeaderComponent,
    FilterSidebarComponent,
    DocumentTableComponent,
    SelectedDocumentsPanelComponent,
    SummaryPanelComponent,
    DocumentPreviewModalComponent,
  ],
  template: `
    <div class="flex h-screen flex-col bg-background">
      <app-search-header
        [searchQuery]="filters().search"
        [resultCount]="filteredDocuments().length"
        (onSearchChange)="updateFilters({ search: $event })"
      />

      <div class="flex flex-1 overflow-hidden">
        <app-filter-sidebar
          [filters]="filters()"
          (filtersChange)="filters.set($event)"
          (onClearFilters)="resetFilters()"
        />

        <main class="flex-1 overflow-y-auto p-6 pb-32">
          <app-document-table
            [documents]="filteredDocuments()"
            [selectedIds]="selectedIds()"
            (toggleSelect)="toggleDocumentSelection($event)"
            (documentClick)="previewDocument.set($event)"
          />
        </main>
      </div>

      <app-selected-documents-panel
        [documents]="selectedDocuments()"
        [isLoading]="isGenerating()"
        (summarize)="generateSummary()"
        (remove)="toggleDocumentSelection($event)"
        (clearAll)="selectedIds.set([])"
      />

      <app-summary-panel
        [isOpen]="isSummaryOpen()"
        [questions]="questions()"
        (onClose)="isSummaryOpen.set(false)"
      />

      <app-document-preview-modal
        [document]="previewDocument()"
        (onClose)="previewDocument.set(null)"
      />
    </div>
  `,
})
export class AppComponent {
  filters = signal<FilterState>({ ...initialFilters });
  selectedIds = signal<string[]>([]);
  previewDocument = signal<Document | null>(null);
  isSummaryOpen = signal(false);
  isGenerating = signal(false);
  questions = signal<SummaryQuestion[]>([]);

  filteredDocuments = computed(() => {
    const currentFilters = this.filters();
    return mockDocuments.filter((doc) => {
      if (currentFilters.search) {
        const searchLower = currentFilters.search.toLowerCase();
        const matchesSearch =
          doc.title.toLowerCase().includes(searchLower) ||
          doc.author.toLowerCase().includes(searchLower) ||
          doc.document_number.toLowerCase().includes(searchLower) ||
          doc.excerpt?.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      if (
        currentFilters.airworthiness.length > 0 &&
        !currentFilters.airworthiness.includes(doc.airworthiness_classification)
      ) {
        return false;
      }

      if (
        currentFilters.engineSeries.length > 0 &&
        !currentFilters.engineSeries.includes(doc.engine_series)
      ) {
        return false;
      }

      if (
        currentFilters.author &&
        !doc.author.toLowerCase().includes(currentFilters.author.toLowerCase())
      ) {
        return false;
      }

      if (currentFilters.dateFrom) {
        if (new Date(doc.date) < new Date(currentFilters.dateFrom)) {
          return false;
        }
      }
      if (currentFilters.dateTo) {
        if (new Date(doc.date) > new Date(currentFilters.dateTo)) {
          return false;
        }
      }

      return true;
    });
  });

  selectedDocuments = computed(() =>
    mockDocuments.filter((doc) => this.selectedIds().includes(doc.id))
  );

  updateFilters(partial: Partial<FilterState>) {
    this.filters.update((prev) => ({ ...prev, ...partial }));
  }

  resetFilters() {
    this.filters.set({ ...initialFilters });
  }

  toggleDocumentSelection(id: string) {
    this.selectedIds.update((prev) =>
      prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]
    );
  }

  async generateSummary() {
    if (!this.selectedIds().length) return;
    this.isGenerating.set(true);
    this.isSummaryOpen.set(true);

    const initialQuestions: SummaryQuestion[] = summaryQuestions.map((q, i) => ({
      id: `q-${i}`,
      question: q,
      answer: "",
      isLoading: false,
      isComplete: false,
    }));
    this.questions.set(initialQuestions);

    const mockAnswers = [
      "Based on the selected documents, the key maintenance requirements include regular inspection intervals, component replacement schedules, and adherence to manufacturer specifications. Each document outlines specific procedures for their respective engine systems.",
      "Critical safety precautions include: lockout/tagout procedures, proper PPE usage, verification of system depressurization, and following hot work permits when applicable. Always ensure proper grounding of equipment.",
      "Recommended inspection intervals vary by component: 500 flight hours for visual inspections, 1000 hours for detailed inspections, and major overhauls at 5000-10000 hours depending on the engine series.",
      "Required tools include calibrated torque wrenches, borescope equipment, dial indicators, specialized engine lifting fixtures, and manufacturer-approved measuring devices. All tools must be within calibration dates.",
      "Common failure modes include: bearing wear, blade tip erosion, seal degradation, and fuel nozzle coking. Early detection through vibration monitoring and performance trending is recommended.",
      "Technicians must hold appropriate A&P certificates with specific engine type ratings. Some procedures require Inspector Authorization (IA) approval. Training records must be current.",
    ];

    for (let i = 0; i < mockAnswers.length; i++) {
      this.questions.update((prev) =>
        prev.map((q, idx) => (idx === i ? { ...q, isLoading: true } : q))
      );

      const answer = mockAnswers[i];
      let currentAnswer = "";

      for (let j = 0; j < answer.length; j++) {
        await new Promise((resolve) => setTimeout(resolve, 15));
        currentAnswer += answer[j];
        const streamedAnswer = currentAnswer;
        this.questions.update((prev) =>
          prev.map((q, idx) =>
            idx === i ? { ...q, answer: streamedAnswer } : q
          )
        );
      }

      this.questions.update((prev) =>
        prev.map((q, idx) =>
          idx === i ? { ...q, isLoading: false, isComplete: true } : q
        )
      );

      await new Promise((resolve) => setTimeout(resolve, 200));
    }

    this.isGenerating.set(false);
  }
}
