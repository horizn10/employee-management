import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { EMPLOYEES } from '../employee.mock';

@Component({
  selector: 'app-details',
  imports: [RouterLink, CurrencyPipe, DatePipe],
  templateUrl: './details.html',
  styleUrl: './details.css',
})
export class Details {
  private readonly route = inject(ActivatedRoute);

  readonly employee = toSignal(
    this.route.paramMap.pipe(
      map(params => EMPLOYEES.find(e => e.id === Number(params.get('id'))))
    )
  );
}