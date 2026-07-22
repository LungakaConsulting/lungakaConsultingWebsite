import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter([
      {
        path: '',
        loadComponent: () => import('./app/pages/home/home.component').then(m => m.HomeComponent)
      },
      {
        path: 'about',
        loadComponent: () => import('./app/pages/about/about.component').then(m => m.AboutComponent)
      },
      {
        path: 'services',
        loadComponent: () => import('./app/pages/services/services.component').then(m => m.ServicesComponent)
      },
      {
        path: 'contact',
        loadComponent: () => import('./app/pages/contact/contact.component').then(m => m.ContactComponent)
      },
      {
        path: '**',
        redirectTo: ''
      }
    ])
  ]
});
