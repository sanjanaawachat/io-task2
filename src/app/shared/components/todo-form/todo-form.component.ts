import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { NgForm} from '@angular/forms';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.css']
})
export class TodoFormComponent implements OnInit , OnChanges{
@ViewChild('todoForm')todoForm!:NgForm;
@Input()editObj!:Itodo
@Output()emitnewobj:EventEmitter<Itodo>=new EventEmitter<Itodo>();
@Output()emitupdateobj:EventEmitter<Itodo>=new EventEmitter<Itodo>();
isInEditmode: boolean=false;

constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
   if(!!changes['editObj'].currentValue){
    this.todoForm.form.patchValue(this.editObj);
    this.isInEditmode=true;
   }
  }

  ngOnInit(): void {

  }
onAddTodo(){
  let newObj:Itodo={
    ...this.todoForm.value,
    id:Date.now().toString()
  }
console.log(newObj);
this.emitnewobj.emit(newObj);
this.todoForm.reset();

}

onupdatetodo(){
  let updatedObj:Itodo={
    id:this.editObj.id,
    ...this.todoForm.value,
    
  }
this.emitupdateobj.emit(updatedObj);
this.isInEditmode=false;
}


}
