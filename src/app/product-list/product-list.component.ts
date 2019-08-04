import { Component } from '@angular/core';

import { productInventory } from '../products';
import { productInterface } from '../products';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  productList = productInventory;

  share() {
    window.alert('The product has been shared!');
  }

  onNotify(Product: productInterface) {
    window.alert('You will be notified when the product goes on sale - ' + Product.name);
  }
}


/*
Copyright Google LLC. All Rights Reserved.
Use of this source code is governed by an MIT-style license that
can be found in the LICENSE file at http://angular.io/license
*/