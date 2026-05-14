import { Component, signal } from '@angular/core';
import {
  AsyncPipe, I18nPluralPipe, I18nSelectPipe, JsonPipe, KeyValuePipe, SlicePipe, TitleCasePipe,
  UpperCasePipe
} from '@angular/common';
import { Card } from "../../components/card/card.component";
import { interval, tap } from 'rxjs';

const client1 = {
  name: 'Carlos',
  gender: 'male',
  age: 30,
  address: '123 Main St, Anytown, USA'
}

const client2 = {
  name: 'Mary Jane',
  gender: 'female',
  age: 25,
  address: '456 Oak Ave, Somewhere, USA'
}

@Component({
  selector: 'app-uncommon-page',
  imports: [Card, I18nSelectPipe, I18nPluralPipe,
    SlicePipe, JsonPipe, UpperCasePipe, KeyValuePipe,
    TitleCasePipe, AsyncPipe],
  templateUrl: './uncommon-page.html',
})
export default class UncommonPageComponent {
  client = signal(client1);
  invitacionMap = {
    male: 'him',
    female: 'her',
  }

  changeClient() {
    if (this.client() === client1) {
      this.client.set(client2);
      return
    }

    this.client.set(client1);
  }

  /* i18nPural */
  clientsMap = signal({
    '=0': 'no clients waiting.',
    '=1': 'one client waiting.',
    other: '# clients waiting.'
  });
  clients = signal(['Maria', 'Pedro', 'Juan', 'Ana', 'Luis']);

  deleteClient() {
    this.clients.update((prev) => prev.slice(1))
  }

  /* KeyValuePipe */

  profile = {
    name: 'Carlos',
    age: 30,
    address: '123 Main St, Anytown, USA'
  }

  /* Async Pipe */
  promiseValue: Promise<string> = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Data loaded');
    }, 3500);
  });

  myObservableTimer = interval(2000).pipe(
    tap(value => console.log('Timer tick:', value))
  )
}
