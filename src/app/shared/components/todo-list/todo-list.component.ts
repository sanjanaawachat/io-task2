import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Itodo } from '../../models/Itodo';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.css']
})
export class TodoListComponent implements OnInit {
  @Input()gettodolist!:Itodo[];
  @Output() emitremoveobj:EventEmitter<number>=new EventEmitter<number>();
  @Output() emitedittodoobj:EventEmitter<Itodo>=new EventEmitter<Itodo>();

constructor(private _matDialog: MatDialog) {}
  ngOnInit(): void {
  
  }

  ontodoremove(removeId: number) {
    let config = new MatDialogConfig();

    config.width = '400px';
    config.disableClose = true;

    let matRef = this._matDialog.open(GetConfirmComponent, config);

    matRef.afterClosed().subscribe((res: boolean) => {
      if (res) {
        this.emitremoveobj.emit(removeId);
      }
    });
  }
ontodoedit(todo:Itodo){
this.emitedittodoobj.emit(todo);
}
}
