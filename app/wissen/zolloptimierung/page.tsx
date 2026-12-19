import Link from "next/link"
import { Ratgeber } from "@/components/site/wissen"
import { Zollvergleich } from "@/components/site/zollvergleich"
import { artikelMeta } from "@/lib/wissen"
import { quellen } from "@/lib/quellen"

const slug = "zolloptimierung"
export const metadata = artikelMeta(slug)

export default function Seite() {
  return (
    <Ratgeber
      slug={slug}
      einleitung="Welche Einfuhren sollten Sie zuerst prüfen? Beginnen Sie mit einem Artikel, den Sie regelmäßig einkaufen und für den tatsächlich Zoll anfällt. Zwei gut vergleichbare Sendungen reichen oft für die erste Frage."
      kurz={[
        "Wählen Sie denselben Artikel in derselben Ausführung aus.",
        "Trennen Sie den Einfluss von Zollwert, Zollsatz und zusätzlichen Abgaben.",
        "Rechnen Sie erst dann mit weiteren Sendungen, wenn Sie den Grund für die Differenz kennen.",
      ]}
      quellen={[quellen.taric, quellen.uzk]}
    >
      <h2>Wann lohnt sich ein zweiter Blick?</h2>
      <p>
        Nehmen Sie aus der Buchhaltung die Artikel mit hohen wiederkehrenden Zollbeträgen. Ein teures Produkt mit einem
        Zollsatz von null fällt bei dieser Auswahl weiter nach hinten. Ein günstiges Bauteil kann dagegen interessant
        sein, wenn Sie es jede Woche in großen Mengen beziehen.
      </p>
      <p>
        Sortieren Sie die Einfuhren eines Artikels nach Datum und legen Sie zwei Bescheide mit abweichenden Sätzen
        nebeneinander. Vergleichen Sie die Warenmerkmale, das Ursprungsland, die angemeldete Präferenz und den am
        jeweiligen Tag geltenden Tarif. Eine andere Lieferadresse erklärt den Ursprung allein nicht.
      </p>
      <h2>Was macht ein anderer Zollsatz aus?</h2>
      <p>
        Bei einem fiktiven Zollwert von 50.000 € ergeben 4,5 % einen Zollbetrag von 2.250 €. Mit 3 % wären es 1.500 €.
        Die Differenz von 750 € zeigt, welchen Betrag es zu klären gilt. Welcher Satz zutrifft, kann der Rechner nicht
        entscheiden.
      </p>
      <Zollvergleich />
      <p>
        Tragen Sie für den Vergleich den <Link href="/wissen/zollwertberechnung">Zollwert</Link> der Position ein. Der
        Rechner berücksichtigt weder Einfuhrumsatzsteuer noch feste Beträge je Stück, Mindestzölle oder zusätzliche
        Maßnahmen. Beide Zollbeträge werden einzeln auf Cent gerundet.
      </p>
      <h2>Welche weiteren Sendungen gehören dazu?</h2>
      <p>
        Angenommen, der Einkauf hat den Lieferanten im Juli gewechselt. Von zwölf Einfuhren stammen fünf vom neuen
        Lieferanten. Fehlt bei diesen fünf ein Nachweis, vergleichen Sie zunächst nur diese Gruppe. Den Unterschied aus
        einer Lieferung zwölfmal anzusetzen würde die Prüfung verfälschen.
      </p>
      <p>
        Halten Sie das Ergebnis je Position fest. Trennen Sie plausible Unterschiede, offene Nachweise und belegte
        Abweichungen. Bei wechselnden Warennummern hilft ein
        <Link href="/wissen/sap-zolltarifnummer"> Blick in den Materialstamm</Link>. Bei einem möglichen Erstattungsfall
        kommt es auf die <Link href="/wissen/zoll-erstattung-beantragen">Belege und Fristen</Link> an.
      </p>
    </Ratgeber>
  )
}
