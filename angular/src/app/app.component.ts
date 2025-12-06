import { Component } from '@angular/core';
import { FilterState, DocumentItem, SummaryQuestion } from './models/document.model';
import { mockDocuments, summaryQuestions } from './data/mock-documents';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'AI Document Insight';
  filters: FilterState = {
    search: '',
    airworthiness: [],
    engineSeries: [],
    dateFrom: '',
    dateTo: '',
    author: '',
  };

  selectedIds: string[] = [];
  previewDocument: DocumentItem | null = null;
  isSummaryOpen = false;
  isGenerating = false;
  questions: SummaryQuestion[] = [];

  get filteredDocuments(): DocumentItem[] {
    return mockDocuments.filter((doc) => {
      if (this.filters.search) {
        const searchLower = this.filters.search.toLowerCase();
        const matchesSearch =
          doc.title.toLowerCase().includes(searchLower) ||
          doc.author.toLowerCase().includes(searchLower) ||
          doc.document_number.toLowerCase().includes(searchLower) ||
          (doc.excerpt || '').toLowerCase().includes(searchLower);
        if (!matchesSearch) {
          return false;
        }
      }

      if (
        this.filters.airworthiness.length > 0 &&
        !this.filters.airworthiness.includes(doc.airworthiness_classification)
      ) {
        return false;
      }

      if (
        this.filters.engineSeries.length > 0 &&
        !this.filters.engineSeries.includes(doc.engine_series)
      ) {
        return false;
      }

      if (
        this.filters.author &&
        !doc.author.toLowerCase().includes(this.filters.author.toLowerCase())
      ) {
        return false;
      }

      if (this.filters.dateFrom) {
        if (new Date(doc.date) < new Date(this.filters.dateFrom)) {
          return false;
        }
      }
      if (this.filters.dateTo) {
        if (new Date(doc.date) > new Date(this.filters.dateTo)) {
          return false;
        }
      }

      return true;
    });
  }

  get selectedDocuments(): DocumentItem[] {
    return mockDocuments.filter((doc) => this.selectedIds.includes(doc.id));
  }

  onSearchChange(search: string) {
    this.filters = { ...this.filters, search };
  }

  onFilterChange(filters: FilterState) {
    this.filters = { ...filters };
  }

  clearFilters() {
    this.filters = {
      search: '',
      airworthiness: [],
      engineSeries: [],
      dateFrom: '',
      dateTo: '',
      author: '',
    };
  }

  toggleSelect(id: string) {
    this.selectedIds = this.selectedIds.includes(id)
      ? this.selectedIds.filter((i) => i !== id)
      : [...this.selectedIds, id];
  }

  clearSelection() {
    this.selectedIds = [];
  }

  openPreview(doc: DocumentItem) {
    this.previewDocument = doc;
  }

  closePreview() {
    this.previewDocument = null;
  }

  async summarize() {
    this.isGenerating = true;
    this.isSummaryOpen = true;
    this.questions = summaryQuestions.map((question, index) => ({
      id: `q-${index}`,
      question,
      answer: '',
      isLoading: false,
      isComplete: false,
    }));

    const mockAnswers = [
      'Based on the selected documents, the key maintenance requirements include regular inspection intervals, component replacement schedules, and adherence to manufacturer specifications. Each document outlines specific procedures for their respective engine systems.',
      'Critical safety precautions include: lockout/tagout procedures, proper PPE usage, verification of system depressurization, and following hot work permits when applicable. Always ensure proper grounding of equipment.',
      'Recommended inspection intervals vary by component: 500 flight hours for visual inspections, 1000 hours for detailed inspections, and major overhauls at 5000-10000 hours depending on the engine series.',
      'Required tools include calibrated torque wrenches, borescope equipment, dial indicators, specialized engine lifting fixtures, and manufacturer-approved measuring devices. All tools must be within calibration dates.',
      'Common failure modes include: bearing wear, blade tip erosion, seal degradation, and fuel nozzle coking. Early detection through vibration monitoring and performance trending is recommended.',
      'Technicians must hold appropriate A&P certificates with specific engine type ratings. Some procedures require Inspector Authorization (IA) approval. Training records must be current.',
    ];

    for (let i = 0; i < mockAnswers.length; i++) {
      this.questions = this.questions.map((q, idx) =>
        idx === i ? { ...q, isLoading: true, answer: '' } : q
      );

      const answer = mockAnswers[i];
      let streamed = '';
      for (let char of answer) {
        // simulate streaming
        await new Promise((resolve) => setTimeout(resolve, 8));
        streamed += char;
        this.questions = this.questions.map((q, idx) =>
          idx === i ? { ...q, answer: streamed } : q
        );
      }

      this.questions = this.questions.map((q, idx) =>
        idx === i ? { ...q, isLoading: false, isComplete: true } : q
      );
      await new Promise((resolve) => setTimeout(resolve, 120));
    }

    this.isGenerating = false;
  }
}
