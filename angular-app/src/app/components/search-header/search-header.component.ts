import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-search-header',
  templateUrl: './search-header.component.html',
  styleUrls: ['./search-header.component.scss'],
})
export class SearchHeaderComponent {
  @Input() searchQuery = '';
  @Input() resultCount = 0;
  @Output() searchChange = new EventEmitter<string>();
}
