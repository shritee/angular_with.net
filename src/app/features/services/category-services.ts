import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, InputSignal, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { env } from '../../environment/environment';
import { Category } from '../models/catergory';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class CategoryServices {
  http = inject(HttpClient)
  username = signal('')

  setusername(name:any){
    console.log(name)
    this.username.set(name)
    console.log(this.username())
  }
  constructor() {}
  addCategories(categoryData: any):Observable<any> {
    return this.http.post(`${env.baseURL}/api/categories`, categoryData);
  }
  getListOfCategories(){
    return httpResource<Category[]>(()=>`${env.baseURL}/api/categories`);
  }
  getCategoriesById(id: InputSignal<string|undefined>){
    return httpResource<Category>(()=>`${env.baseURL}/api/categories/${id()}`);
  }
  removeCategory(id:string){
    return this.http.delete(`${env.baseURL}/api/categories/${id}`)
  }
  getListofCategoriesusingToSignal(){
    return toSignal(this.http.get(`${env.baseURL}/api/categories`),{initialValue:[]})
  }
// getListOfCategories(){
//     return this.http.get(`${env.baseURL}/api/categories`);
//   }
//   getCategoriesById(id:any):Observable<any>{
//     return this.http.get(`${env.baseURL}/api/categories/${id}`)
//   }
}
