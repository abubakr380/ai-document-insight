import { FileText, Calendar, User, Plane, Settings2, ExternalLink, CheckCircle2, Loader2, MessageSquare, Sparkles, StopCircle, GitCompare } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Document, SummaryQuestion, ComparisonData } from "@/types/document";
import { ComparisonTable } from "@/components/ComparisonTable";
import { cn } from "@/lib/utils";

interface RightPanelProps {
  questions: SummaryQuestion[];
  isGenerating: boolean;
  onStopGeneration: () => void;
  previewDocument: Document | null;
  comparisonData: ComparisonData | null;
  onStopComparison: () => void;
}

export function RightPanel({ questions, isGenerating, onStopGeneration, previewDocument, comparisonData, onStopComparison }: RightPanelProps) {
  const completedCount = questions.filter((q) => q.isComplete).length;
  const isAllComplete = completedCount === questions.length && questions.length > 0;

  const getCategoryVariant = (classification: string) => {
    if (classification.includes("A")) return "categoryA";
    if (classification.includes("B")) return "categoryB";
    return "categoryC";
  };

  return (
    <Tabs defaultValue="summary" className="flex h-full flex-col">
      <div className="border-b border-border/50 px-2">
        <TabsList className="w-full h-10 bg-transparent">
          <TabsTrigger value="summary" className="flex-1 data-[state=active]:bg-muted">
            <MessageSquare className="h-3.5 w-3.5 mr-1.5" />
            Summary
          </TabsTrigger>
          <TabsTrigger value="compare" className="flex-1 data-[state=active]:bg-muted">
            <GitCompare className="h-3.5 w-3.5 mr-1.5" />
            Compare
          </TabsTrigger>
          <TabsTrigger value="preview" className="flex-1 data-[state=active]:bg-muted">
            <FileText className="h-3.5 w-3.5 mr-1.5" />
            Preview
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="summary" className="flex-1 m-0 overflow-hidden">
        {questions.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center p-6 bg-muted/20">
            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <Sparkles className="h-8 w-8 text-primary" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">AI Summary</p>
            <p className="text-xs text-muted-foreground/70 mt-1 max-w-[200px]">
              Select documents and click "Summarise" to generate an AI analysis
            </p>
          </div>
        ) : (
          <div className="flex h-full flex-col bg-card">
            {/* Header with stop button */}
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border/50">
              <div className="flex items-center gap-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
                  <MessageSquare className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold">AI Summary</h3>
                  <p className="text-[10px] text-muted-foreground">
                    {isAllComplete
                      ? "Complete"
                      : `${completedCount}/${questions.length} questions`}
                  </p>
                </div>
              </div>
              {isGenerating && (
                <Button
                  variant="destructive"
                  size="sm"
                  onClick={onStopGeneration}
                  className="h-7 px-2 text-xs"
                >
                  <StopCircle className="h-3.5 w-3.5 mr-1" />
                  Stop
                </Button>
              )}
            </div>

            {/* Content */}
            <ScrollArea className="flex-1 px-4 py-3">
              <div className="space-y-4">
                {questions.map((q, index) => (
                  <div
                    key={q.id}
                    className={cn(
                      "rounded-lg border transition-all duration-300",
                      q.isComplete
                        ? "border-border/50 bg-secondary/30"
                        : q.isLoading
                        ? "border-primary/30 bg-primary/5"
                        : "border-border/30 bg-secondary/10"
                    )}
                  >
                    <div className="flex items-start gap-2 px-3 py-2 border-b border-border/30">
                      <div
                        className={cn(
                          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-medium",
                          q.isComplete
                            ? "bg-success/20 text-success"
                            : q.isLoading
                            ? "bg-primary/20 text-primary"
                            : "bg-muted text-muted-foreground"
                        )}
                      >
                        {q.isComplete ? (
                          <CheckCircle2 className="h-3 w-3" />
                        ) : q.isLoading ? (
                          <Loader2 className="h-3 w-3 animate-spin" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <p className="text-xs font-medium text-foreground leading-relaxed">
                        {q.question}
                      </p>
                    </div>

                    <div className="px-3 py-2">
                      {q.isLoading && !q.answer ? (
                        <div className="space-y-1.5">
                          <div className="h-3 w-3/4 rounded animate-shimmer" />
                          <div className="h-3 w-1/2 rounded animate-shimmer" />
                        </div>
                      ) : q.answer ? (
                        <p
                          className={cn(
                            "text-xs text-muted-foreground leading-relaxed whitespace-pre-wrap",
                            q.isLoading && "streaming-cursor"
                          )}
                        >
                          {q.answer}
                        </p>
                      ) : (
                        <p className="text-xs text-muted-foreground/50 italic">
                          Waiting...
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>
        )}
      </TabsContent>

      <TabsContent value="compare" className="flex-1 m-0 overflow-hidden">
        {!comparisonData ? (
          <div className="flex h-full flex-col items-center justify-center text-center p-6 bg-muted/20">
            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <GitCompare className="h-8 w-8 text-primary" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">Document Comparison</p>
            <p className="text-xs text-muted-foreground/70 mt-1 max-w-[200px]">
              Select 2+ documents and click "Compare" to generate a comparison table
            </p>
          </div>
        ) : (
          <ComparisonTable data={comparisonData} onStopGeneration={onStopComparison} />
        )}
      </TabsContent>

      <TabsContent value="preview" className="flex-1 m-0 overflow-hidden">
        {!previewDocument ? (
          <div className="flex h-full flex-col items-center justify-center text-center p-6 bg-muted/20">
            <div className="mx-auto h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <FileText className="h-8 w-8 text-primary" />
            </div>
            <p className="text-sm font-medium text-muted-foreground">Document Preview</p>
            <p className="text-xs text-muted-foreground/70 mt-1 max-w-[200px]">
              Click on a document to preview its details
            </p>
          </div>
        ) : (
          <div className="flex h-full flex-col bg-card">
            {/* Header */}
            <div className="flex items-start gap-3 px-4 py-3 border-b border-border/50">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                <FileText className="h-5 w-5 text-primary" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-semibold text-foreground leading-tight line-clamp-2">
                  {previewDocument.title}
                </h3>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">
                  {previewDocument.document_number}
                </p>
              </div>
            </div>

            <ScrollArea className="flex-1">
              <div className="px-4 py-4 space-y-4">
                {/* PDF Preview placeholder */}
                <div className="aspect-[8.5/11] bg-muted/30 rounded-lg border border-border/50 flex flex-col items-center justify-center">
                  <div className="text-center space-y-2 p-4">
                    <div className="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                      <FileText className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Cover Preview</p>
                      <p className="text-xs text-muted-foreground mt-0.5">PDF loads here</p>
                    </div>
                  </div>
                </div>

                {/* Metadata */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
                    Details
                  </h4>

                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="flex items-center gap-2">
                      <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <span className="text-foreground">{previewDocument.author}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <span className="text-foreground">
                        {new Date(previewDocument.date).toLocaleDateString()}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Plane className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <Badge variant={getCategoryVariant(previewDocument.airworthiness_classification)} className="text-xs">
                        {previewDocument.airworthiness_classification}
                      </Badge>
                    </div>

                    <div className="flex items-center gap-2">
                      <Settings2 className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                      <Badge variant="muted" className="font-mono text-xs">
                        {previewDocument.engine_series}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Relevance:</span>
                    <div className="flex items-center gap-2 flex-1">
                      <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden max-w-32">
                        <div
                          className="h-full bg-primary rounded-full"
                          style={{ width: `${previewDocument.relevance_score * 100}%` }}
                        />
                      </div>
                      <span className="text-xs font-mono text-muted-foreground">
                        {(previewDocument.relevance_score * 100).toFixed(0)}%
                      </span>
                    </div>
                  </div>

                  {previewDocument.excerpt && (
                    <div className="pt-3 border-t border-border/50">
                      <h4 className="text-xs font-medium text-muted-foreground mb-1.5">Excerpt</h4>
                      <p className="text-sm text-foreground/80 leading-relaxed">
                        {previewDocument.excerpt}
                      </p>
                    </div>
                  )}
                </div>

                <Button variant="outline" className="w-full" size="sm">
                  <ExternalLink className="h-3.5 w-3.5 mr-2" />
                  Open Full Document
                </Button>
              </div>
            </ScrollArea>
          </div>
        )}
      </TabsContent>
    </Tabs>
  );
}
