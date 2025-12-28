import { Component, computed, inject } from '@angular/core';
import { User } from '../../_models/user';
import { UserService } from '../../_services/user.service';
import { MessageNGService } from '../../_services/messageNG.service';
import { TableModule } from 'primeng/table';
import { SelectModule } from 'primeng/select';
import { DictionaryService } from '../../_services/Dictionary.service';
import { DropdownOption } from '../../_models/DropdownOption';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [
    TableModule,
    SelectModule,
    FormsModule,
  ],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css']
})
export class EmployeeList {

  users: User[] = [];
  private dictService = inject(DictionaryService);

  // opcje select dla statusu
  employeeStatusOptions: DropdownOption[] = [];
  permissionTypeOptions: DropdownOption[] = [];
  departmentOptions: DropdownOption[] = [];

        

  constructor(
    private userService: UserService,
    private msgService: MessageNGService,
  ) { }

  ngOnInit(): void {
    this.dictService.load().then(() => {
      this.employeeStatusOptions = this.dictService.getDropdownOptions('EmployeeStatus');
      this.permissionTypeOptions = this.dictService.getDropdownOptions('PermissionType');
      this.departmentOptions = this.dictService.getDropdownOptions('Department');
    });
    this.loadUsers();
  }



  loadUsers() {
    this.userService.getUsers().subscribe({
      next: (users: User[]) => {
        this.users = users;
        //console.log(this.users);
      },
      error: (error) => {
        this.msgService.error('Error', 'Nie można załadować użytkowników');
        //console.error(error);
      }
    });
  }


  // aktualizacja statusu użytkownika
  updateEmployeeStatus(user: User, newStatus: number) {
    user.employeeStatus = newStatus;
    // tutaj możesz wysłać update do backendu
    // np. this.userService.updateStatus(user.id, newStatus).subscribe();
  }

   updatePermissionType(user: User, newStatus: number) {
    user.permissionType = newStatus;
    // tutaj możesz wysłać update do backendu
    // np. this.userService.updateStatus(user.id, newStatus).subscribe();
  }





}