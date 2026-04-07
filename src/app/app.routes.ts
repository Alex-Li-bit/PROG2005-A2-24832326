import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home';
import { AddItemComponent } from './pages/add-item/add-item';
import { HotItemsComponent } from './pages/hot-items/hot-items';
import { AboutComponent } from './pages/about/about';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'add', component: AddItemComponent },
  { path: 'hot', component: HotItemsComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];