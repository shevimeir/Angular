import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Mamager } from './mamager';

describe('Mamager', () => {
  let component: Mamager;
  let fixture: ComponentFixture<Mamager>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Mamager],
    }).compileComponents();

    fixture = TestBed.createComponent(Mamager);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
