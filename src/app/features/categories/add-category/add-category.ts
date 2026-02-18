import { Component, effect, ElementRef, OnInit, signal, ViewChild, ViewChildren } from '@angular/core';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CategoryServices } from '../../services/category-services';
import { form, FormField, maxLength, pattern, required, schema, validate } from '@angular/forms/signals';
import { concatMap, from, mergeMap, switchMap } from 'rxjs';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-add-category',
  imports: [FormsModule,ReactiveFormsModule,FormField],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
categoryFormModel = signal({name:'',urlHandle:''})
categoryForm = form(this.categoryFormModel,(schema)=>{
  required(schema.name,{message:"name is a required field"}),
  required(schema.urlHandle,{message:"urlHandle is a required field"}),
  pattern(schema.name,/^[a-zA-Z]*$/,{message:"invalid username"})
  maxLength(schema.name,5,{message:"max letter is 5"})
})
listofUser:any=[]
constructor(private fb:FormBuilder,private categoryService:CategoryServices) {
// this.categoryForm = this.fb.group({
//   name: ['',Validators.max(2)],
//   urlHandle: [''] })
effect(()=>{
  console.log(this.categoryForm.name());
  
})
}
  // ngOnInit(): void {
  //   // this.categoryForm.controls['name']?.valueChanges.pipe(switchMap((res:any)=>{
  //   //   return this.categoryService.getCategoriesById(res)
  //   // })).subscribe((data)=>{

  //   //   console.log(data)
  //   // }
  //   // )
  //   // this.categoryForm.controls['name']?.valueChanges.subscribe(res=>{
  //   //   console.log("valuechange",res)
  //   // })
  //   // from(['378AA871-A940-4E1C-8E60-08DE6D1C9A25','9B2D0158-6010-412D-4FD2-08DE6DF71D4F']).pipe(mergeMap((res:any)=>{
  //   //   return this.categoryService.getCategoriesById(res)
  //   // })).subscribe((data)=>{
  //   //   console.log(data.urlHandle)
  //   //   this.listofUser.push(data.urlHandle)
  //   // })
  //   // this.categoryService.getListOfCategories().pipe(mergeMap((res:any)=>{
  //   //   console.log(res)
  //   //   return this.categoryService.getCategoriesById(res[0].id)
  //   // })).subscribe(res=>{
  //   //   console.log(res)
  //   // })
    

  // }
@ViewChildren('categoryname') categoryname !: ElementRef
// submit(formValue:any){
//   console.log(this.listofUser);
  
// console.log(formValue,"formvalue");
// this.categoryService.addCategories(formValue).subscribe((res)=>{
//   console.log(res,"response from api");
// })
// }
submit(categoryForm:any){
console.log(categoryForm.value())
this.categoryService.addCategories(categoryForm.value()).subscribe((res)=>{
  console.log(res,"response from api");
})
}
}
