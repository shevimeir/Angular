import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Secratery } from './secratery';

describe('Secratery', () => {
  let component: Secratery;
  let fixture: ComponentFixture<Secratery>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Secratery],
    }).compileComponents();

    fixture = TestBed.createComponent(Secratery);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
