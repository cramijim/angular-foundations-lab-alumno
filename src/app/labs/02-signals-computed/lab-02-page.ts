import {
  ChangeDetectionStrategy,
  Component,
  computed,
  signal,
} from "@angular/core";

import { LabHeader } from "@shared/ui/lab-header/lab-header";

interface CartLine {
  readonly id: string;
  readonly name: string;
  readonly unitPrice: number;
  readonly quantity: number;
}

const TAX_RATE = 0.21;

const MIN_QUANTITY = 0;

@Component({
  imports: [LabHeader],
  templateUrl: "./lab-02-page.html",
  styleUrl: "./lab-02-page.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class Lab02Page {
  readonly lines = signal<readonly CartLine[]>([
    { id: "keyboard", name: "Teclado mecánico", unitPrice: 89.9, quantity: 1 },
    { id: "mouse", name: "Ratón ergonómico", unitPrice: 39.95, quantity: 2 },
  ]);

  readonly subtotal = computed(() => {
    let total: number = 0;
    this.lines().forEach((line) => {
      total = total + line.quantity * line.unitPrice;
    });
    return total;
  });

  readonly tax = computed(() => {
    const precio = this.subtotal();
    return precio * TAX_RATE;
  });
  readonly total = computed(() => {
    const totalPrecio = this.subtotal();
    const totalTax = this.tax();
    return totalPrecio + totalTax;
  });

  changeQuantity(id: string, delta: number): void {
    // TODO: genera un array nuevo y limita cada cantidad a un mínimo de cero.
    const updateArray = this.lines().map((line) => {
      if (line.id === id) {
        const nuevaSuma = {
          ...line,
          quantity: Math.max(MIN_QUANTITY, line.quantity + delta),
        };
        return nuevaSuma;
      }
      return line;
    });

    this.lines.set(updateArray);
  }
}
