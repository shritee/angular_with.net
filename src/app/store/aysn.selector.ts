import { createFeatureSelector, createSelector } from "@ngrx/store";
import { CategoryState } from "./async.reducer";

export const selectCategoryState = createFeatureSelector<CategoryState>('category')
export const selectCategory = createSelector(selectCategoryState,(state:any)=>
    state.category
)
export const selectLoading = createSelector(selectCategoryState,(state:any)=>state.loading)