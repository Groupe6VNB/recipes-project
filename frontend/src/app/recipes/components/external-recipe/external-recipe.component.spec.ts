import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ExternalRecipeComponent } from './external-recipe.component';

describe('ExternalRecipeComponent', () => {
  let component: ExternalRecipeComponent;
  let fixture: ComponentFixture<ExternalRecipeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ExternalRecipeComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ExternalRecipeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
