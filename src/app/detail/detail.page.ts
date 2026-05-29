import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSpinner, IonImg } from '@ionic/angular/standalone';
import { DataService } from '../services/data';
import { DigimonDetail } from '../models/digimon.model';

@Component({
  selector: 'app-detail',
  templateUrl: './detail.page.html',
  styleUrls: ['./detail.page.scss'],
  standalone: true,
  imports: [CommonModule, IonHeader, IonToolbar, IonTitle, IonContent, IonButtons, IonBackButton, IonCard, IonCardHeader, IonCardTitle, IonCardContent, IonSpinner, IonImg],
})
export class DetailPage implements OnInit {
  digimon?: DigimonDetail;
  loading = true;

  get descripcion(): string {
    if (!this.digimon?.descriptions?.length) return 'Sin descripción disponible.';
    const en = this.digimon.descriptions.find((d) => d.language === 'en_us');
    return en?.description || this.digimon.descriptions[0].description;
  }

  constructor(private route: ActivatedRoute, private dataService: DataService) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.dataService.getDigimonById(id).subscribe({
      next: (res) => {
        this.digimon = res;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      },
    });
  }
}