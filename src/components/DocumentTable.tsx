import { FileText, Eye, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Document } from "@/types/document";
import { cn } from "@/lib/utils";

interface DocumentTableProps {
  documents: Document[];
  selectedIds: string[];
  onSelectDocument: (id: string) => void;
  onDocumentClick: (document: Document) => void;
}

export function DocumentTable({
  documents,
  selectedIds,
  onSelectDocument,
  onDocumentClick,
}: DocumentTableProps) {
  const getCategoryVariant = (classification: string) => {
    if (classification.includes("A")) return "categoryA";
    if (classification.includes("B")) return "categoryB";
    return "categoryC";
  };

  const handleSelectAll = () => {
    if (selectedIds.length === documents.length) {
      documents.forEach((doc) => onSelectDocument(doc.id));
    } else {
      documents.forEach((doc) => {
        if (!selectedIds.includes(doc.id)) {
          onSelectDocument(doc.id);
        }
      });
    }
  };

  if (documents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center mb-4">
          <FileText className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium text-foreground mb-1">No documents found</h3>
        <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card shadow-card overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50 hover:bg-muted/50">
            <TableHead className="w-12">
              <Checkbox
                checked={selectedIds.length === documents.length && documents.length > 0}
                onCheckedChange={handleSelectAll}
                aria-label="Select all"
              />
            </TableHead>
            <TableHead className="font-semibold">Title</TableHead>
            <TableHead className="font-semibold">Document #</TableHead>
            <TableHead className="font-semibold">Author</TableHead>
            <TableHead className="font-semibold">Date</TableHead>
            <TableHead className="font-semibold">Airworthiness</TableHead>
            <TableHead className="font-semibold">Engine Series</TableHead>
            <TableHead className="font-semibold text-center">Relevance</TableHead>
            <TableHead className="w-12"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {documents.map((doc, index) => (
            <TableRow
              key={doc.id}
              className={cn(
                "cursor-pointer transition-colors",
                selectedIds.includes(doc.id) && "bg-primary/5"
              )}
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <TableCell onClick={(e) => e.stopPropagation()}>
                <Checkbox
                  checked={selectedIds.includes(doc.id)}
                  onCheckedChange={() => onSelectDocument(doc.id)}
                  aria-label={`Select ${doc.title}`}
                />
              </TableCell>
              <TableCell className="font-medium max-w-xs">
                <div className="flex items-center gap-2">
                  {selectedIds.includes(doc.id) && (
                    <CheckCircle2 className="h-4 w-4 text-primary shrink-0" />
                  )}
                  <span className="truncate">{doc.title}</span>
                </div>
              </TableCell>
              <TableCell className="font-mono text-sm text-muted-foreground">
                {doc.document_number}
              </TableCell>
              <TableCell className="text-muted-foreground">{doc.author}</TableCell>
              <TableCell className="text-muted-foreground">
                {new Date(doc.date).toLocaleDateString()}
              </TableCell>
              <TableCell>
                <Badge variant={getCategoryVariant(doc.airworthiness_classification)} className="text-[10px]">
                  {doc.airworthiness_classification}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant="muted" className="text-[10px] font-mono">
                  {doc.engine_series}
                </Badge>
              </TableCell>
              <TableCell className="text-center">
                <div className="flex items-center justify-center gap-1.5">
                  <div className="w-16 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{
                        width: `${doc.relevance_score * 100}%`,
                        backgroundColor: `hsl(${doc.relevance_score * 120}, 70%, 45%)`,
                      }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground w-8">
                    {(doc.relevance_score * 100).toFixed(0)}%
                  </span>
                </div>
              </TableCell>
              <TableCell>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={(e) => {
                    e.stopPropagation();
                    onDocumentClick(doc);
                  }}
                >
                  <Eye className="h-4 w-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
