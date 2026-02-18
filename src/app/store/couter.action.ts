import { createAction } from "@ngrx/store";

export const increment = createAction('[Counter] increment the count');
export const decrement = createAction('[Counter] decrement the count');