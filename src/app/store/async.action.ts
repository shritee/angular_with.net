import { createAction, props } from "@ngrx/store";
import { CategoryDataType } from "./model";

export const loadCategory = createAction('[Category] load category');
export const loadCategorySuccess = createAction('[Category] load category success',props<{category:CategoryDataType[]}>());