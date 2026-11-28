# Cas d'utilisation — Site Aldaron (Offre et prix)

## Table des matières

- [Où trouver cette page](#où-trouver-cette-page)
- [À quoi sert cette page](#à-quoi-sert-cette-page)
- [Qui peut l'utiliser](#qui-peut-lutiliser)
- [Ce que l'on voit à l'écran](#ce-que-lon-voit-à-lécran)
- [Actions possibles](#actions-possibles)
- [Cas d'utilisation typiques](#cas-dutilisation-typiques)
- [Points d'attention / limites actuelles](#points-dattention--limites-actuelles)

---

## Où trouver cette page

Dans le menu de navigation, le lien **« Offre et prix »** (en anglais « Offer and pricing », en
malgache « Tolotra sy vidiny »). Elle est aussi proposée depuis l'accueil par le bouton
**« Voir l'offre et les prix »**. Le site existe en français, en anglais et en malgache : la page
s'ouvre dans la langue choisie par le visiteur.

## À quoi sert cette page

Elle explique, sans jargon, combien coûte un produit réalisé par Aldaron : un prix par écran selon le
support (web, mobile, back-office), un prix fixé à la signature, un déroulé en étapes et en
paiements, et les règles qui encadrent chaque projet. Elle sert à se faire une première idée du budget
avant de demander un devis.

## Qui peut l'utiliser

Tout visiteur, sans connexion ni compte.

## Ce que l'on voit à l'écran

De haut en bas, la page enchaîne les blocs suivants :

1. **L'en-tête** : le titre « Le prix de votre produit, écran par écran. », une phrase d'explication,
   deux boutons (**« Demander un devis »** et **« Estimer mon prix »**) et trois repères : à partir de
   1 500 €, prix fixe à la signature, 30 jours de correction de bugs.
2. **Tarifs** : trois cartes, chacune avec la liste de ce que son prix couvre. « Site ou application web »
   à partir de 1 500 €, « Mobile » à partir de 2 000 € (la carte mise en avant, en sombre) et
   « Back-office » à partir de 450 € (30 € par écran, 15 écrans minimum). Sous les cartes, le lien
   **« Voir plus »** descend jusqu'aux règles.
3. **Déroulé** : six étapes numérotées, du cadrage gratuit à la maintenance optionnelle, avec les
   moments de paiement (40 % à la signature, 30 % à la démonstration, 30 % à la mise en ligne).
4. **Simulateur de prix** : un bloc sombre et le bouton **« Ouvrir le simulateur »**.
5. **Exemples** : quatre cas types (première version d'un SaaS, MVP avec back-office simple, application
   mobile avec back-office complexe, produit web et mobile avec paiement), chacun avec son contenu et son
   prix. Ce sont les mêmes que les exemples en un clic du simulateur.
6. **Options** : ce qui s'ajoute au prix des écrans (maquettes si elles ne sont pas fournies, paiement en
   ligne, discussion instantanée), chacune avec son prix.
7. **Règles** : huit cartes (prix fixe, paiement en 3 échéances, minimum de commande, interface riche,
   design, maintenance, propriété du code, frais externes).
8. **Parlez-nous de votre produit** : un dernier bouton vers la page de contact.

Sur téléphone, les cartes passent sur une colonne ; sur tablette, sur deux ; sur ordinateur, sur trois.

## Actions possibles

### Changer la devise

Les prix sont écrits en euros. Le sélecteur de devise de l'en-tête permet de les voir en dollars ou en
ariary : tous les montants de la page sont alors convertis, au taux du jour, et le choix est conservé
d'une visite à l'autre.

### Estimer son prix

Les boutons **« Estimer mon prix »** et **« Ouvrir le simulateur »** ouvrent le simulateur de prix.

### Demander un devis

Les boutons **« Demander un devis »** ouvrent la page de contact.

## Cas d'utilisation typiques

- Un fondateur veut savoir à partir de quel budget il peut lancer son produit : il lit les trois repères
  de l'en-tête et le minimum de commande.
- Un visiteur compare son besoin aux quatre exemples pour situer son budget.
- Un visiteur à Madagascar affiche les prix en ariary pour les comparer à son budget.

## Points d'attention / limites actuelles

- Les prix affichés sont une indication : le prix ferme est fixé à la signature, après le cadrage.
- Les montants en dollars et en ariary sont une conversion approximative de l'euro : les taux viennent
  d'un service gratuit et sont rafraîchis au plus une fois toutes les 12 heures. Si ce service ne répond
  pas, des taux de secours sont utilisés et la mention « Taux indicatif » apparaît à côté du sélecteur de devise. Les ariary sont arrondis au millier.
- Le contenu de la page ne se modifie pas dans le back-office.
