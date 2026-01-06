import { Loader2, CheckCircle2, StopCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { ComparisonData } from "@/types/document";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface ComparisonTableProps {
  data: ComparisonData;
  onStopGeneration: () => void;
}

export function ComparisonTable({ data, onStopGeneration }: ComparisonTableProps) {
  const { documents, columns, isGenerating } = data;

  // Format cell content - handle bullet points
  const formatCellContent = (content: string) => {
    if (!content) return null;
    
    // Check if content has bullet points (lines starting with - or •)
    const lines = content.split('\n');
    const hasBullets = lines.some(line => line.trim().startsWith('-') || line.trim().startsWith('•'));
    
    if (hasBullets) {
      return (
        <ul className="list-disc list-inside space-y-0.5 text-xs">
          {lines.map((line, i) => {
            const trimmed = line.trim();
            if (trimmed.startsWith('-') || trimmed.startsWith('•')) {
              return (
                <li key={i} className="text-muted-foreground">
                  {trimmed.replace(/^[-•]\s*/, '')}
                </li>
              );
            }
            if (trimmed) {
              return <span key={i} className="block text-muted-foreground">{trimmed}</span>;
            }
            return null;
          })}
        </ul>
      );
    }
    
    return <span className="text-xs text-muted-foreground">{content}</span>;
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header with stop button */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-border/50 shrink-0">
        <div className="flex items-center gap-3">
          <div>
            <h3 className="text-sm font-semibold">Document Comparison</h3>
            <p className="text-[10px] text-muted-foreground">
              {documents.length} documents • {columns.length} criteria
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

      {/* Comparison Table */}
      <ScrollArea className="flex-1">
        <div className="p-4">
          <div className="rounded-lg border border-border/50 overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/30">
                  <TableHead className="w-[180px] font-semibold text-xs sticky left-0 bg-muted/30">
                    Document
                  </TableHead>
                  {columns.map((col) => (
                    <TableHead key={col.id} className="min-w-[200px] font-semibold text-xs">
                      <div className="flex items-center gap-1.5">
                        {col.cells.every(c => c.isComplete) ? (
                          <CheckCircle2 className="h-3 w-3 text-success shrink-0" />
                        ) : col.cells.some(c => c.isLoading) ? (
                          <Loader2 className="h-3 w-3 animate-spin text-primary shrink-0" />
                        ) : null}
                        <span className="line-clamp-2">{col.question}</span>
                      </div>
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {documents.map((doc) => (
                  <TableRow key={doc.id}>
                    <TableCell className="font-medium text-xs sticky left-0 bg-card">
                      <div className="max-w-[160px]">
                        <p className="truncate text-foreground" title={doc.title}>
                          {doc.title}
                        </p>
                        <p className="text-[10px] text-muted-foreground font-mono">
                          {doc.document_number}
                        </p>
                      </div>
                    </TableCell>
                    {columns.map((col) => {
                      const cell = col.cells.find(c => c.documentId === doc.id);
                      return (
                        <TableCell key={col.id} className="align-top">
                          {cell?.isLoading && !cell.answer ? (
                            <div className="space-y-1">
                              <div className="h-2.5 w-3/4 rounded animate-shimmer" />
                              <div className="h-2.5 w-1/2 rounded animate-shimmer" />
                            </div>
                          ) : cell?.answer ? (
                            <div className={cn(cell.isLoading && "streaming-cursor")}>
                              {formatCellContent(cell.answer)}
                            </div>
                          ) : (
                            <span className="text-xs text-muted-foreground/50 italic">—</span>
                          )}
                        </TableCell>
                      );
                    })}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </ScrollArea>
    </div>
  );
}