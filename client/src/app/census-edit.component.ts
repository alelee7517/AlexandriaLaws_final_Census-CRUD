
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CensusService } from './services/census.service';

@Component({
  selector: 'app-census-edit',
  templateUrl: './census-edit.component.html',
  styleUrls: ['./census-edit.component.css']
})
export class CensusEditComponent implements OnInit {

  censusId = '';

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
    private route: ActivatedRoute,
    private router: Router,
    private censusService: CensusService
  ) { }

  ngOnInit(): void {
    this.censusId = this.route.snapshot.paramMap.get('id') || '';

    this.censusService.getCensus().subscribe({
      next: (records) => {
        const record = records.find(item => item._id === this.censusId);

        if (record) {
          this.census = {
            householdSize: record.householdSize,
            street: record.street,
            city: record.city,
            state: record.state,
            zipCode: record.zipCode,
            year: record.year,
            censusTaker: record.censusTaker
          };
        } else {
          alert('Census record not found.');
          this.router.navigate(['/']);
        }
      },
      error: (err) => {
        console.error('Error loading Census record:', err);
      }
    });
  }

  updateCensus(): void {
    this.censusService.updateCensus(this.censusId, this.census).subscribe({
      next: () => {
        alert('Census record updated successfully.');
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Error updating Census record:', err);
      }
    });
  }

  cancel(): void {
    this.router.navigate(['/']);
  }
}
