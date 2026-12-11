import { Pipe, type PipeTransform } from "@angular/core";

@Pipe({ name: "stockLabel" })
export class StockLabelPipe implements PipeTransform {
  transform(stock: number): string {
    if (stock === 0) {
      return "Agotado";
    } else if (stock >= 1 && stock <= 5) {
      return "Últimas unidades";
    } else if (stock > 5) {
      return "Disponible";
    }

    return "Pendiente";
  }
}
