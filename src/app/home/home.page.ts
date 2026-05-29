import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonAvatar, IonLabel, IonSpinner, IonSearchbar, IonRefresher, IonRefresherContent } from '@ionic/angular/standalone';
import { DataService } from '../services/data';
import { Digimon } from '../models/digimon.model';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonList, IonItem, IonAvatar, IonLabel, IonSpinner, IonSearchbar, IonRefresher, IonRefresherContent],
})
export class HomePage implements OnInit {
  digimons: Digimon[] = [];
  filtered: Digimon[] = [];
  loading = true;

  constructor(private dataService: DataService, private router: Router) {}

  ngOnInit() {
    this.loadData();
  }

  loadData(event?: any) {
    this.loading = true;
    this.dataService.getDigimons().subscribe({
      next: (data) => {
        this.digimons = data;
        this.filtered = [...this.digimons];
        this.loading = false;
        if (event) event.target.complete();
      },
      error: () => {
        this.loading = false;
        if (event) event.target.complete();
      },
    });
  }

  search(ev: any) {
    const term = (ev.target.value || '').toLowerCase();
    this.filtered = this.digimons.filter((d) =>
      d.name.toLowerCase().includes(term)
    );
  }

  goToDetail(id: number) {
    this.router.navigate(['/detail', id]);
  }

  handleRefresh(event: any) {
    this.loadData(event);
  }
}