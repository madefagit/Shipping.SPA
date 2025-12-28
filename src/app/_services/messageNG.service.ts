import { Injectable } from '@angular/core';
import { MessageService } from 'primeng/api';

@Injectable({
  providedIn: 'root'
})
export class MessageNGService {

  constructor(private msgService: MessageService) { }


  success(heading: string, message: string) {
    this.wywolanie('success', heading, message)
  }

  error(heading: string, message: string) {
    this.wywolanie('error', heading, message)
  }

  info(heading: string, message: string) {
    this.wywolanie('info', heading, message)
  }

  warn(heading: string, message: string) {
    this.wywolanie('warn', heading, message)
  }

  private wywolanie(severity: string, heading: string, message: string) {
    this.msgService.add({ severity: severity, summary: heading, detail: message, life: 3000 });
  }

}
