import { FileText, Calendar, User, Hash, Plane, Settings2, ExternalLink, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Document } from "@/types/document";

interface DocumentPreviewPanelProps {
  document: Document | null;
  onClose: () => void;
}

export function DocumentPreviewPanel({ document, onClose }: DocumentPreviewPanelProps) {
  if (!document) {
    return (
      <div className="flex h-full flex-col items-center justify-center text-center p-6 bg-muted/20">
        <div className="mx-auto h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <FileText className="h-8 w-8 text-muted-foreground" />
        </div>
        <p className="text-sm font-medium text-muted-foreground">No document selected</p>
        <p className="text-xs text-muted-foreground/70 mt-1">
          Click the view button on a document to preview it here
        </p>
      </div>
    );
  }

  const getCategoryVariant = (classification: string) => {
    if (classification.includes("A")) return "categoryA";
    if (classification.includes("B")) return "categoryB";
    return "categoryC";
  };

  return (
    <div className="flex h-full flex-col bg-card">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 px-4 py-3 border-b border-border/50">
        <div className="flex items-start gap-3 min-w-0">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
            <FileText className="h-5 w-5 text-primary" />
          </div>
          <div className="min-w-0">
            <h3 className="text-sm font-semibold text-foreground leading-tight truncate">
              {document.title}
            </h3>
            <p className="text-xs text-muted-foreground font-mono mt-0.5">
              {document.document_number}
            </p>
          </div>
        </div>
        <Button variant="ghost" size="icon" className="shrink-0 h-8 w-8" onClick={onClose}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      <ScrollArea className="flex-1">
        {/* PDF Preview placeholder */}
        <div className="p-4">
          <div className="aspect-[8.5/11] bg-muted/30 rounded-lg border border-border/50 flex flex-col items-center justify-center">
            <div className="text-center space-y-2 p-4">
              <div className="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center">
                <FileText className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs font-medium text-foreground">Cover Preview</p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  PDF loads here
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Metadata */}
        <div className="px-4 pb-4 space-y-3">
          <h4 className="text-xs font-semibold text-muted-foreground uppercase tracking-wide">
            Details
          </h4>

          <div className="grid gap-3 text-sm">
            <div className="flex items-center gap-2">
              <User className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <span className="text-foreground">{document.author}</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <span className="text-foreground">
                {new Date(document.date).toLocaleDateString()}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Plane className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <Badge variant={getCategoryVariant(document.airworthiness_classification)} className="text-xs">
                {document.airworthiness_classification}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <Settings2 className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
              <Badge variant="muted" className="font-mono text-xs">
                {document.engine_series}
              </Badge>
            </div>

            <div className="flex items-center gap-2">
              <span className="h-3.5 w-3.5 flex items-center justify-center text-[10px] text-muted-foreground">%</span>
              <div className="flex items-center gap-2 flex-1">
                <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full"
                    style={{ width: `${document.relevance_score * 100}%` }}
                  />
                </div>
                <span className="text-xs font-mono text-muted-foreground">
                  {(document.relevance_score * 100).toFixed(0)}%
                </span>
              </div>
            </div>
          </div>

          {document.excerpt && (
            <div className="pt-3 border-t border-border/50">
              <h4 className="text-xs font-medium text-muted-foreground mb-1.5">Excerpt</h4>
              <p className="text-xs text-foreground/80 leading-relaxed">
                {document.excerpt}
              </p>
            </div>
          )}

          <Button variant="outline" className="w-full mt-3" size="sm">
            <ExternalLink className="h-3.5 w-3.5 mr-2" />
            Open Full Document
          </Button>
        </div>
      </ScrollArea>
    </div>
  );
}