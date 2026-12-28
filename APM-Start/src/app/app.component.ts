import { Component } from '@angular/core';
import {ProductService} from './products/product.service';
@Component({
  standalone: false,
  selector: 'pm-root',
  template: `
        
  <div>
  <nav class='navbar navbar-expand-lg navbar-light bg-light'>
      <div class='container-fluid'>
          <a class='navbar-brand'>{{pageTitle}}</a>
          <ul class='navbar-nav'>
              <li class='nav-item'><a class='nav-link' [routerLink]="['/welcome']">Home</a></li>
              <li class='nav-item'><a class='nav-link' [routerLink]="['/products']">Product List</a></li>
          </ul>
      </div>
  </nav>
  <div class='container'>
      <router-outlet></router-outlet>
  </div>
</div>
  `
    ,


  styleUrls: ['./app.component.css'],
  providers : [ProductService]
})
export class AppComponent {
  pageTitle = 'ACME Product Management';
}