import { Component, inject, OnInit, signal } from '@angular/core';
import { RxjsandobservablesService } from '../../../rxjsandobservables/service/rxjsandobservables';
import { ProgressB } from "../../../progress-bar/progress-b/progress-b";
import { BatchList } from "../../../batch-list/batch-list";
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-dashboard',
  imports: [ProgressB, BatchList,JsonPipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard implements OnInit{
  userService = inject(RxjsandobservablesService)
  count =signal<number>(70)
  users=signal<any>([])
  ngOnInit(): void {
    debugger
     this.userService.getUserData().subscribe(users => {
      this.users.set(users);
      console.log('User Data from Component 1:', users);
    });
  }

}
