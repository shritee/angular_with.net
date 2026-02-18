import { Component, effect, inject, OnInit, signal } from '@angular/core';
import { CategoryServices } from '../services/category-services';
import { FormsModule } from '@angular/forms';
import { select, Store } from '@ngrx/store';
import { decrement, increment } from '../../store/couter.action';
import { Appstore } from '../../store/counter.reducer';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-cresources',
  imports: [FormsModule,AsyncPipe],
  templateUrl: './cresources.html',
  styleUrl: './cresources.css',
})
export class Cresources implements OnInit {
firstName:any;
store = inject(Store<Appstore>)
categoryservice = inject(CategoryServices);
counter:any
constructor(){

}
  ngOnInit(): void {
      this.counter = this.store.pipe(select('count'))
  }

handleIncrement(){
  this.store.dispatch(increment())
}
handleDecrement(){
  this.store.dispatch(decrement())
}
}
