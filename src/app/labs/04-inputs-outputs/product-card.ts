import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from "@angular/core";
import type { Product } from "@shared/domain/product.models";

@Component({
  selector: "app-product-card",
  templateUrl: "./product-card.html",
  styleUrl: "./product-card.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  readonly productoRecibido = input.required<Product>();
  readonly favoriteChange = output<void>();
  readonly favorite = input<boolean>(false);
  // TODO: define los inputs product/favorite y el output favoriteChange.
}
