import { Component, EventEmitter, inject, input, OnInit, output, OutputEmitterRef, signal, Signal } from '@angular/core';
import { AddCategory } from '../add-category/add-category';
import { CategoryServices } from '../../services/category-services';
import { Router, RouterLink } from "@angular/router";
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-category',
  imports: [AddCategory,JsonPipe],
  templateUrl: './category.html',
  styleUrl: './category.css',
})
export class Category implements OnInit{
private readonly categoryService = inject(CategoryServices);
router = inject(Router)
userList:any
firstname = signal("Angular")
skills = signal(['angular','react'])
username : OutputEmitterRef<string> = output()
username1 = input()

ngOnInit(): void {
  // this.categoryService.getUserList().subscribe({
  //   next:(res)=>{
  //     console.log(res);
  //     this.userList = res
      
  //   },error:(err)=>{
  //     console.log(err);
      
  //   }
  // })
  this.username.emit("")
  this.firstname.set("react")
}

  
// categoriesList = this.categoryService.getListOfCategories();
categoriesList = this.categoryService.getListofCategoriesusingToSignal();
// isLoading = this.categoriesList.isLoading;
// categories = this.categoriesList.value;
// error = this.categoriesList.error;
handleDeleteCategory(id:string){
  // this.categoryService.removeCategory(id).subscribe({
  //   next:((response)=>{
  //     console.log(response);
  //     this.categoriesList = this.categoryService.getListOfCategories()
  //   }),
  //   error:(()=>{
  //     console.log("something went wrong!")
  //   })
  // })
}
navigatetoEdit(id:any){
  // this.router.navigate([`/edit-categories/1`])
  this.router.navigateByUrl(`/edit-categories/${id}`)
}
addSkill(){
  this.skills.update((old)=>[...old,'css'])
}
}
