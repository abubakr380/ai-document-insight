import { useState, useMemo, useCallback, useRef } from "react";
import {
  ResizablePanelGroup,
  ResizablePanel,
  ResizableHandle,
} from "@/components/ui/resizable";
import { SearchHeader } from "@/components/SearchHeader";
import { FilterSidebar } from "@/components/FilterSidebar";
import { DocumentTable } from "@/components/DocumentTable";
import { SelectedDocumentsPanel } from "@/components/SelectedDocumentsPanel";
import { RightPanel } from "@/components/RightPanel";
import { Document, FilterState, SummaryQuestion, ComparisonData, ComparisonColumn } from "@/types/document";
import { mockDocuments, summaryQuestions } from "@/data/mockDocuments";

const initialFilters: FilterState = {
  search: "",
  airworthiness: [],
  engineSeries: [],
  dateFrom: "",
  dateTo: "",
  author: "",
};

const comparisonQuestions = [
  "Key Focus",
  "Safety Level",
  "Maintenance Type",
  "Required Tools",
  "Time Estimate",
];

const Index = () => {
  const [filters, setFilters] = useState<FilterState>(initialFilters);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [previewDocument, setPreviewDocument] = useState<Document | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isComparing, setIsComparing] = useState(false);
  const [questions, setQuestions] = useState<SummaryQuestion[]>([]);
  const [comparisonData, setComparisonData] = useState<ComparisonData | null>(null);
  const stopGenerationRef = useRef(false);
  const stopComparisonRef = useRef(false);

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

  const handleStopGeneration = useCallback(() => {
    stopGenerationRef.current = true;
    setIsGenerating(false);
  }, []);

  const handleStopComparison = useCallback(() => {
    stopComparisonRef.current = true;
    setIsComparing(false);
  }, []);

  // Simulate streaming summary generation
  const handleSummarize = useCallback(async () => {
    stopGenerationRef.current = false;
    setIsGenerating(true);

    const initialQuestions: SummaryQuestion[] = summaryQuestions.map((q, i) => ({
      id: `q-${i}`,
      question: q,
      answer: "",
      isLoading: false,
      isComplete: false,
    }));
    setQuestions(initialQuestions);

    for (let i = 0; i < summaryQuestions.length; i++) {
      if (stopGenerationRef.current) break;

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
        if (stopGenerationRef.current) break;
        await new Promise((resolve) => setTimeout(resolve, 10));
        currentAnswer += answer[j];
        const streamedAnswer = currentAnswer;
        setQuestions((prev) =>
          prev.map((q, idx) =>
            idx === i ? { ...q, answer: streamedAnswer } : q
          )
        );
      }

      if (!stopGenerationRef.current) {
        setQuestions((prev) =>
          prev.map((q, idx) =>
            idx === i ? { ...q, isLoading: false, isComplete: true } : q
          )
        );
      }

      await new Promise((resolve) => setTimeout(resolve, 150));
    }

    setIsGenerating(false);
  }, []);

  // Simulate streaming comparison generation
  const handleCompare = useCallback(async () => {
    stopComparisonRef.current = false;
    setIsComparing(true);

    const docs = mockDocuments.filter((doc) => selectedIds.includes(doc.id));
    
    // Initialize comparison data
    const initialColumns: ComparisonColumn[] = comparisonQuestions.map((q, i) => ({
      id: `col-${i}`,
      question: q,
      cells: docs.map((doc) => ({
        documentId: doc.id,
        answer: "",
        isLoading: false,
        isComplete: false,
      })),
    }));

    setComparisonData({
      documents: docs,
      columns: initialColumns,
      isGenerating: true,
    });

    // Mock answers for each document and question
    const mockComparisonAnswers: Record<string, string[]> = {
      "Key Focus": [
        "Engine overhaul procedures",
        "- Turbine inspection\n- Blade replacement",
        "Fuel system maintenance",
        "Safety compliance audit",
        "- Performance testing\n- Calibration",
      ],
      "Safety Level": [
        "Critical - requires certification",
        "High priority",
        "- Category A\n- Immediate attention",
        "Standard maintenance",
        "Critical - ground aircraft",
      ],
      "Maintenance Type": [
        "Scheduled overhaul",
        "Corrective action",
        "- Preventive\n- Inspection-based",
        "Condition-based",
        "Emergency repair",
      ],
      "Required Tools": [
        "- Torque wrench\n- Borescope\n- Calibration kit",
        "Standard toolkit",
        "- Fuel testing kit\n- Pressure gauges",
        "Inspection equipment",
        "- Specialized fixtures\n- Dial indicators",
      ],
      "Time Estimate": [
        "8-12 hours",
        "2-4 hours",
        "4-6 hours",
        "1-2 hours",
        "6-8 hours",
      ],
    };

    // Generate answers column by column, row by row
    for (let colIdx = 0; colIdx < comparisonQuestions.length; colIdx++) {
      if (stopComparisonRef.current) break;

      const question = comparisonQuestions[colIdx];
      const answers = mockComparisonAnswers[question] || [];

      for (let rowIdx = 0; rowIdx < docs.length; rowIdx++) {
        if (stopComparisonRef.current) break;

        const doc = docs[rowIdx];
        const answer = answers[rowIdx % answers.length] || "N/A";

        // Set loading state
        setComparisonData((prev) => {
          if (!prev) return prev;
          return {
            ...prev,
            columns: prev.columns.map((col, ci) =>
              ci === colIdx
                ? {
                    ...col,
                    cells: col.cells.map((cell) =>
                      cell.documentId === doc.id
                        ? { ...cell, isLoading: true }
                        : cell
                    ),
                  }
                : col
            ),
          };
        });

        // Simulate streaming
        let currentAnswer = "";
        for (let charIdx = 0; charIdx < answer.length; charIdx++) {
          if (stopComparisonRef.current) break;
          await new Promise((resolve) => setTimeout(resolve, 15));
          currentAnswer += answer[charIdx];
          const streamedAnswer = currentAnswer;

          setComparisonData((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              columns: prev.columns.map((col, ci) =>
                ci === colIdx
                  ? {
                      ...col,
                      cells: col.cells.map((cell) =>
                        cell.documentId === doc.id
                          ? { ...cell, answer: streamedAnswer }
                          : cell
                      ),
                    }
                  : col
              ),
            };
          });
        }

        // Mark complete
        if (!stopComparisonRef.current) {
          setComparisonData((prev) => {
            if (!prev) return prev;
            return {
              ...prev,
              columns: prev.columns.map((col, ci) =>
                ci === colIdx
                  ? {
                      ...col,
                      cells: col.cells.map((cell) =>
                        cell.documentId === doc.id
                          ? { ...cell, isLoading: false, isComplete: true }
                          : cell
                      ),
                    }
                  : col
              ),
            };
          });
        }

        await new Promise((resolve) => setTimeout(resolve, 50));
      }
    }

    setComparisonData((prev) => (prev ? { ...prev, isGenerating: false } : prev));
    setIsComparing(false);
  }, [selectedIds]);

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
          <ResizablePanel defaultSize={65} minSize={40}>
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

          {/* Right Panel with Tabs */}
          <ResizablePanel defaultSize={35} minSize={20}>
            <RightPanel
              questions={questions}
              isGenerating={isGenerating}
              onStopGeneration={handleStopGeneration}
              previewDocument={previewDocument}
              comparisonData={comparisonData}
              onStopComparison={handleStopComparison}
            />
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>

      <SelectedDocumentsPanel
        documents={selectedDocuments}
        onRemove={handleSelectDocument}
        onClearAll={handleClearSelection}
        onSummarize={handleSummarize}
        onCompare={handleCompare}
        isLoading={isGenerating}
        isComparing={isComparing}
      />
    </div>
  );
};

export default Index;