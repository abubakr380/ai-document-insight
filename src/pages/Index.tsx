import { useState, useMemo, useCallback } from "react";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { SearchHeader } from "@/components/SearchHeader";
import { FilterSidebar } from "@/components/FilterSidebar";
import { DocumentTable } from "@/components/DocumentTable";
import { SelectedDocumentsPanel } from "@/components/SelectedDocumentsPanel";
import { SummaryInlinePanel } from "@/components/SummaryInlinePanel";
import { DocumentPreviewPanel } from "@/components/DocumentPreviewPanel";
import { Document, FilterState, SummaryQuestion } from "@/types/document";
import { mockDocuments, summaryQuestions } from "@/data/mockDocuments";

const initialFilters: FilterState = {
  search: "",
  airworthiness: [],
  engineSeries: [],
  dateFrom: "",
  dateTo: "",
  author: "",
};

const Index = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [previewDocument, setPreviewDocument] = useState<Document | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [questions, setQuestions] = useState<SummaryQuestion[]>([]);
  const [showSummary, setShowSummary] = useState(false);

  // Filter documents
  const filteredDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => {
      if (filters.search) {
        const searchLower = filters.search.toLowerCase();
        const matchesSearch =
          doc.title.toLowerCase().includes(searchLower) ||
          doc.author.toLowerCase().includes(searchLower) ||
          doc.document_number.toLowerCase().includes(searchLower) ||
          doc.excerpt?.toLowerCase().includes(searchLower);
        if (!matchesSearch) return false;
      }

      if (filters.airworthiness.length > 0) {
        if (!filters.airworthiness.includes(doc.airworthiness_classification)) {
          return false;
        }
      }

      if (filters.engineSeries.length > 0) {
        if (!filters.engineSeries.includes(doc.engine_series)) {
          return false;
        }
      }

      if (filters.author) {
        if (!doc.author.toLowerCase().includes(filters.author.toLowerCase())) {
          return false;
        }
      }

      if (filters.dateFrom) {
        if (new Date(doc.date) < new Date(filters.dateFrom)) {
          return false;
        }
      }
      if (filters.dateTo) {
        if (new Date(doc.date) > new Date(filters.dateTo)) {
          return false;
        }
      }

      return true;
    });
  }, [filters]);

  const selectedDocuments = useMemo(() => {
    return mockDocuments.filter((doc) => selectedIds.includes(doc.id));
  }, [selectedIds]);

  const handleSelectDocument = useCallback((id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }, []);

  const handleClearSelection = useCallback(() => {
    setSelectedIds([]);
  }, []);

  const handleClearFilters = useCallback(() => {
    setFilters(initialFilters);
  }, []);

  const handleDocumentClick = useCallback((document: Document) => {
    setPreviewDocument(document);
  }, []);

  // Simulate streaming summary generation
  const handleSummarize = useCallback(async () => {
    setIsGenerating(true);
    setShowSummary(true);

    const initialQuestions: SummaryQuestion[] = summaryQuestions.map((q, i) => ({
      id: `q-${i}`,
      question: q,
      answer: "",
      isLoading: false,
      isComplete: false,
    }));
    setQuestions(initialQuestions);

    for (let i = 0; i < summaryQuestions.length; i++) {
      setQuestions((prev) =>
        prev.map((q, idx) =>
          idx === i ? { ...q, isLoading: true } : q
        )
      );

      const mockAnswers = [
        "Based on the selected documents, the key maintenance requirements include regular inspection intervals, component replacement schedules, and adherence to manufacturer specifications.",
        "Critical safety precautions include: lockout/tagout procedures, proper PPE usage, verification of system depressurization, and following hot work permits when applicable.",
        "Recommended inspection intervals vary by component: 500 flight hours for visual inspections, 1000 hours for detailed inspections, and major overhauls at 5000-10000 hours.",
        "Required tools include calibrated torque wrenches, borescope equipment, dial indicators, specialized engine lifting fixtures, and manufacturer-approved measuring devices.",
        "Common failure modes include: bearing wear, blade tip erosion, seal degradation, and fuel nozzle coking. Early detection through monitoring is recommended.",
        "Technicians must hold appropriate A&P certificates with specific engine type ratings. Some procedures require Inspector Authorization (IA) approval.",
      ];

      const answer = mockAnswers[i];
      let currentAnswer = "";

      for (let j = 0; j < answer.length; j++) {
        await new Promise((resolve) => setTimeout(resolve, 10));
        currentAnswer += answer[j];
        const streamedAnswer = currentAnswer;
        setQuestions((prev) =>
          prev.map((q, idx) =>
            idx === i ? { ...q, answer: streamedAnswer } : q
          )
        );
      }

      setQuestions((prev) =>
        prev.map((q, idx) =>
          idx === i ? { ...q, isLoading: false, isComplete: true } : q
        )
      );

      await new Promise((resolve) => setTimeout(resolve, 150));
    }

    setIsGenerating(false);
  }, []);

  return (
    <div className="flex h-screen flex-col bg-background">
      <SearchHeader
        searchQuery={filters.search}
        onSearchChange={(search) => setFilters((prev) => ({ ...prev, search }))}
        resultCount={filteredDocuments.length}
      />

      <div className="flex flex-1 overflow-hidden">
        <FilterSidebar
          filters={filters}
          onFilterChange={setFilters}
          onClearFilters={handleClearFilters}
        />

        <ResizablePanelGroup direction="horizontal" className="flex-1">
          {/* Main content - Document Table */}
          <ResizablePanel defaultSize={50} minSize={30}>
            <div className="flex flex-col h-full">
              <main className="flex-1 overflow-y-auto p-4 pb-24">
                <DocumentTable
                  documents={filteredDocuments}
                  selectedIds={selectedIds}
                  onSelectDocument={handleSelectDocument}
                  onDocumentClick={handleDocumentClick}
                />
              </main>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Summary Panel */}
          <ResizablePanel defaultSize={25} minSize={15}>
            <SummaryInlinePanel
              questions={questions}
              isVisible={showSummary || questions.length > 0}
            />
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Document Preview Panel */}
          <ResizablePanel defaultSize={25} minSize={15}>
            <DocumentPreviewPanel
              document={previewDocument}
              onClose={() => setPreviewDocument(null)}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <SelectedDocumentsPanel
        documents={selectedDocuments}
        onRemove={handleSelectDocument}
        onClearAll={handleClearSelection}
        onSummarize={handleSummarize}
        isLoading={isGenerating}
      />
    </div>
  );
};

export default Index;