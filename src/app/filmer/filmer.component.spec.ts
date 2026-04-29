import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FilmerComponent } from './filmer.component';

describe('FilmerComponent', () => {
  let component: FilmerComponent;
  let fixture: ComponentFixture<FilmerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FilmerComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(FilmerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
