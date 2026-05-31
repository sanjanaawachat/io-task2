import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { SnackbarService } from '../../services/snackbar.service';

@Component({
  selector: 'app-todo-dashboard',
  templateUrl: './todo-dashboard.component.html',
  styleUrls: ['./todo-dashboard.component.css']
})
export class TodoDashboardComponent implements OnInit {
  oneditdata!:Itodo;
todoArr :Itodo[]= [
  {
    id: 1,
    title: 'Learn Angular',
    completed: false
  },
  {
    id: 2,
    title: 'Practice TypeScript',
    completed: true
  },
  {
    id: 3,
    title: 'Build Todo App',
    completed: false
  },
  {
    id: 4,
    title: 'Complete CRUD Operations',
    completed: true
  },
  {
    id: 5,
    title: 'Learn Input & Output Decorators',
    completed: false
  },
  {
    id: 6,
    title: 'Work with Angular Material',
    completed: true
  },
  {
    id: 7,
    title: 'Implement Edit Functionality',
    completed: false
  },
  {
    id: 8,
    title: 'Deploy Angular Project',
    completed: false
  }
];
  constructor(private _snackbarservice : SnackbarService) { }

  ngOnInit(): void {
  }
addtodoform(newObj:Itodo){
this.todoArr.unshift(newObj);
this._snackbarservice.opensnackbar(`todoitem is ${newObj.id} is added successfully!!!!!!!`);

}
onremovetodo(id:number){
let getIndex= this.todoArr.findIndex(t=>t.id===id);
console.log(getIndex);
this.todoArr.splice(getIndex,1);
this._snackbarservice.opensnackbar(`todoitem is ${id} is remove successfully!!!!!!!`);
}
onedittodoobj(edittodo:Itodo){
this.oneditdata=edittodo;
console.log(edittodo);

}
onupdatedtodo(updatedObj:Itodo){
let  getIndex= this.todoArr.findIndex(t=>t.id===updatedObj.id);
console.log(getIndex);
this.todoArr[getIndex]=updatedObj;
this._snackbarservice.opensnackbar(`todoitem is ${updatedObj.id} is updated successfully!!!!!!!`);
}
}
