import { createReducer, on } from "@ngrx/store";
import { CategoryDataType } from "./model";
import { loadCategory, loadCategorySuccess } from "./async.action";

export interface CategoryState {
    category:CategoryDataType[],
    loading:boolean
}
export const initialState:CategoryState = {
    category:[],
    loading:false
}

export const categoryReducer = createReducer( initialState,
    on(loadCategory,(state:any)=>({
        ...state,
        loading:true
    })),
    on(loadCategorySuccess,(state:any,{category})=>({
        ...state,
        category,
        loading:false
    }))
)