import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SearchHeaderComponent } from './components/search-header/search-header.component';
import { FilterSidebarComponent } from './components/filter-sidebar/filter-sidebar.component';
import { DocumentTableComponent } from './components/document-table/document-table.component';
import { SelectedDocumentsPanelComponent } from './components/selected-documents-panel/selected-documents-panel.component';
import { SummaryPanelComponent } from './components/summary-panel/summary-panel.component';
import { DocumentPreviewModalComponent } from './components/document-preview-modal/document-preview-modal.component';

@NgModule({
  declarations: [
    AppComponent,
    SearchHeaderComponent,
    FilterSidebarComponent,
    DocumentTableComponent,
    SelectedDocumentsPanelComponent,
    SummaryPanelComponent,
    DocumentPreviewModalComponent,
  ],
  imports: [BrowserModule, FormsModule, AppRoutingModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
