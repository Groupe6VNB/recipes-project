import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { RecipeListComponent } from './components/recipe-list/recipe-list.component';
import { RecipeDetailComponent } from './components/recipe-detail/recipe-detail.component';
import { RecipeFormComponent } from './components/recipe-form/recipe-form.component';
import { ExternalRecipeComponent } from './components/external-recipe/external-recipe.component';

const routes: Routes = [
  {
    path: '',
    component: RecipeListComponent
  },
  {
    path: 'new',
    component: RecipeFormComponent
  },
  {
    path: 'external',
    component: ExternalRecipeComponent
  },
  {
    path: ':id',
    component: RecipeDetailComponent
  },
  {
    path: ':id/edit',
    component: RecipeFormComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RecipesRoutingModule {}
