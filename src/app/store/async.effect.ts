import { inject, Injectable } from "@angular/core";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import { CategoryServices } from "../features/services/category-services";
import { loadCategory, loadCategorySuccess } from "./async.action";
import { map, mergeMap } from "rxjs";

@Injectable()

export class CategoryEffect{
    private readonly action$ = inject(Actions);

    constructor(private readonly service: CategoryServices){}

   loadCategory$ = createEffect(() =>
    this.action$.pipe(
      ofType(loadCategory),
      mergeMap(() =>
        this.service.getListOfCategoriesNgrx().pipe(
          map((category: any) => loadCategorySuccess({ category }))
        )
      )
    )
  );
}