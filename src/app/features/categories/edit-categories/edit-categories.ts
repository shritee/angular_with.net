import { Component, effect, inject, input, OnInit } from '@angular/core';
import { CategoryServices } from '../../services/category-services';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-categories',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-categories.html',
  styleUrl: './edit-categories.css',
})
export class EditCategories{
id = input<string>();
categoryService = inject(CategoryServices);
fb = inject(FormBuilder);
private readonly categoryDetails = this.categoryService.getCategoriesById(this.id);
isLoading = this.categoryDetails.isLoading;
category = this.categoryDetails.value ;
error = this.categoryDetails.error;
editForm = this.fb.group({
  name: [''],
  urlHandle: [''] })

effectRef = effect(()=>{
    this.editForm.patchValue({
    name: this.category()?.name,
    urlHandle: this.category()?.urlHandle
  })
  });
  name :string = "shritee"
}
