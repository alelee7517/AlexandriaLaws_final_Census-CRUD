import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CensusService } from './services/census.service';

@Component({
  selector: 'app-census-list',
  templateUrl: './census-list.component.html',
  styleUrls: ['./census-list.component.css']
})
export class CensusListComponent implements OnInit {

  censusRecords: any[] = [];

  constructor(
    private censusService: CensusService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.loadCensus();
  }

  loadCensus(): void {
    this.censusService.getCensus().subscribe({
      next: (records) => {
        this.censusRecords = records;
      },
      error: (err) => console.error(err)
    });
  }

  editCensus(record: any): void {
    this.router.navigate(['/census-edit', record._id]);
  }

  deleteCensus(id: string): void {
    if (confirm('Are you sure you want to delete this Census record?')) {
      this.censusService.deleteCensus(id).subscribe({
        next: () => this.loadCensus(),
        error: (err) => console.error(err)
      });
    }
  }
}