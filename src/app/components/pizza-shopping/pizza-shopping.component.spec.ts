import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PizzaShoppingComponent } from './pizza-shopping.component';

describe('PizzaShoppingComponent', () => {
  let component: PizzaShoppingComponent;
  let fixture: ComponentFixture<PizzaShoppingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PizzaShoppingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PizzaShoppingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
