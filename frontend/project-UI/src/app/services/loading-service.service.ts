import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoadingServiceService {
  private isLoadingSubject = new BehaviorSubject<boolean>(false); // Inicijalno stanje je "nije učitavanje"
  
  public isLoading$: Observable<boolean> = this.isLoadingSubject.asObservable(); // Za prikaz loadera

  showLoader(): void {
    this.isLoadingSubject.next(true); // Prikaži loader
  }

  hideLoader(): void {
    this.isLoadingSubject.next(false); // Sakrij loader
  }
}
