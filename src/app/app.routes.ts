import { Routes } from '@angular/router';
import { Category } from './features/categories/category/category';
import { EditCategories } from './features/categories/edit-categories/edit-categories';

export const routes: Routes = [
    {path:'',component:Category,pathMatch:'full'},
    {path: 'categories',component: Category, pathMatch: 'full' },
    {path: 'edit-categories/:id',component: EditCategories, pathMatch: 'full' },
];
