import { Component } from '@angular/core';
import {
  Document,
  FilterState,
  SummaryQuestion,
} from './models/document';
import {
  airworthinessOptions,
  engineSeriesOptions,
  mockDocuments,
  summaryQuestions,
} from './data/mock-documents';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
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

  previewDocument: Document | null = null;
  selectedIds: string[] = [];
  isSummaryOpen = false;
  isGenerating = false;
  questions: SummaryQuestion[] = [];

  airworthinessOptions = airworthinessOptions;
  engineSeriesOptions = engineSeriesOptions;
  availableQuestions = summaryQuestions;

  get filteredDocuments(): Document[] {
    return mockDocuments.filter((doc) => {
      if (this.filters.search) {
        const searchLower = this.filters.search.toLowerCase();
        const matchesSearch =
          doc.title.toLowerCase().includes(searchLower) ||
          doc.author.toLowerCase().includes(searchLower) ||
          doc.document_number.toLowerCase().includes(searchLower) ||
          doc.excerpt?.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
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

  get selectedDocuments(): Document[] {
    return mockDocuments.filter((doc) => this.selectedIds.includes(doc.id));
  }

  toggleSelection(id: string): void {
    if (this.selectedIds.includes(id)) {
      this.selectedIds = this.selectedIds.filter((existing) => existing !== id);
    } else {
      this.selectedIds = [...this.selectedIds, id];
    }
  }

  clearSelection(): void {
    this.selectedIds = [];
  }

  clearFilters(): void {
    this.filters = {
      search: '',
      airworthiness: [],
      engineSeries: [],
      dateFrom: '',
      dateTo: '',
      author: '',
    };
  }

  updateAirworthiness(option: string, checked: boolean): void {
    if (checked) {
      this.filters = {
        ...this.filters,
        airworthiness: [...this.filters.airworthiness, option],
      };
    } else {
      this.filters = {
        ...this.filters,
        airworthiness: this.filters.airworthiness.filter((value) => value !== option),
      };
    }
  }

  updateEngineSeries(option: string, checked: boolean): void {
    if (checked) {
      this.filters = {
        ...this.filters,
        engineSeries: [...this.filters.engineSeries, option],
      };
    } else {
      this.filters = {
        ...this.filters,
        engineSeries: this.filters.engineSeries.filter((value) => value !== option),
      };
    }
  }

  openPreview(document: Document): void {
    this.previewDocument = document;
  }

  closePreview(): void {
    this.previewDocument = null;
  }

  async summarize(): Promise<void> {
    if (this.selectedIds.length === 0) {
      return;
    }

    this.isGenerating = true;
    this.isSummaryOpen = true;

    this.questions = this.availableQuestions.map((question, index) => ({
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

    for (let i = 0; i < this.questions.length; i++) {
      this.questions = this.questions.map((question, idx) =>
        idx === i ? { ...question, isLoading: true } : question
      );

      const answer = mockAnswers[i];
      let currentAnswer = '';

      for (const character of answer) {
        await this.delay(15);
        currentAnswer += character;
        const capturedAnswer = currentAnswer;
        this.questions = this.questions.map((question, idx) =>
          idx === i ? { ...question, answer: capturedAnswer } : question
        );
      }

      this.questions = this.questions.map((question, idx) =>
        idx === i
          ? { ...question, isLoading: false, isComplete: true }
          : question
      );

      await this.delay(200);
    }

    this.isGenerating = false;
  }

  closeSummary(): void {
    this.isSummaryOpen = false;
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
}
