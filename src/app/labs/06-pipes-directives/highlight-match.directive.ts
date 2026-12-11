import { computed, Directive, input } from "@angular/core";

@Directive({
  selector: "[appHighlightMatch]",
  host: {
    "[class.search-match]": "matches()",
  },
})
export class HighlightMatchDirective {
  readonly query = input("", { alias: "appHighlightMatch" });
  readonly text = input.required<string>({ alias: "appHighlightText" });

  readonly matches = computed(() => {
    const texto = this.text().toLowerCase();
    const busqueda = this.query().toLowerCase().trim();
    return busqueda.length > 0 && texto.includes(busqueda);
  });
}
