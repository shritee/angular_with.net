import { Component, inject } from '@angular/core';
import { CategoryServices } from '../services/category-services';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  service = inject(CategoryServices)
username = this.service.username
}
