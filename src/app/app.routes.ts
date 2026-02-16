import { Routes } from '@angular/router';


export const routes: Routes = [
{ path: '', redirectTo: '/navigation', pathMatch: 'full' },
{ path:  },
{ path: 'components/page2', loadComponent: () => import('./components/page2-component/page2-component').then(m => m.Page2Component) },
{ path: 'components/page3', loadComponent: () => import('./components/page3-component/page3-component').then(m => m.Page3Component) },
{ path: '**', redirectTo: 'components/page1', pathMatch: 'full' },





];
