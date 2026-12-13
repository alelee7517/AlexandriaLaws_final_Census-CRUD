
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CensusService } from './services/census.service';

@Component({
  selector: 'app-census-create',
  templateUrl: './census-create.component.html',
  styleUrls: ['./census-create.component.css']
})
export class CensusCreateComponent {

  census = {
    householdSize: 0,
    street: '',
    city: '',
    state: '',
    zipCode: '',
    year: new Date().getFullYear(),
    censusTaker: ''
  };

  constructor(
    private censusService: CensusService,
    private router: Router
  ) { }

  addCensus(): void {
    this.censusService.addCensus(this.census).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error adding Census record:', err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
