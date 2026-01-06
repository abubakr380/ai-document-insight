export interface Document {
  id: string;
  title: string;
  author: string;
  airworthiness_classification: string;
  engine_series: string;
  document_number: string;
  date: string;
  relevance_score: number;
  cover_image_url?: string;
  excerpt?: string;
}

export interface SummaryQuestion {
  id: string;
  question: string;
  answer: string;
  isLoading: boolean;
  isComplete: boolean;
}

export interface ComparisonCell {
  documentId: string;
  answer: string;
  isLoading: boolean;
  isComplete: boolean;
}

export interface ComparisonColumn {
  id: string;
  question: string;
  cells: ComparisonCell[];
}

export interface ComparisonData {
  documents: Document[];
  columns: ComparisonColumn[];
  isGenerating: boolean;
}

export interface FilterState {
  search: string;
  airworthiness: string[];
  engineSeries: string[];
  dateFrom: string;
  dateTo: string;
  author: string;
}
