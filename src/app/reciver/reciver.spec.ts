import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Reciver } from './reciver';

describe('Reciver', () => {
  let component: Reciver;
  let fixture: ComponentFixture<Reciver>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Reciver]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Reciver);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
