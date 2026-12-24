# Médias à fournir (visuels des projets)

Les images viennent des projets (captures, maquettes, diagrammes) ou sont des schémas dessinés pour ce site.
Pour en remplacer une, **garde exactement le même nom de fichier et le même chemin**.
Format recommandé : **`.webp`** (plus léger). Tu peux convertir un PNG/JPG en webp avec
[squoosh.app](https://squoosh.app) ou `cwebp`.

> Astuce : il suffit d'écraser le fichier par ton image (même nom). Aucun code à modifier.
> Les images avec du texte existent en deux versions : `-en.webp` et `-fr.webp`.

## Pour chaque projet : 2 fichiers

Vignettes : `src/assets/thumbnails/<slug>.webp`. Images : `src/assets/images/projects/<slug>/<slug>-0.webp`, `-1`, etc.

Slugs : `corner-to-coast`, `ceva`, `cma-cgm`, `station-embarquee`, `station-meteo`, `traitement-signal`, `coffre-fort`, `bdd-agence`, `site-php-crud`, `rag-reranking`.

### Dimensions conseillées
- **Vignette** : 1280×720 px (ratio 16:9).
- **Image du cas d'étude** : 1600×900 px (ratio 16:9).

## Ajouter plusieurs images à un projet
Tu peux ajouter d'autres images (`...-1.webp`, `...-2.webp`, etc.) dans le dossier du projet.
Pour qu'elles s'affichent, ajoute un bloc `media` dans **les deux** fichiers de contenu
(`src/content/projects/en/<slug>.ts` et `src/content/projects/fr/<slug>.ts`), par exemple :

```ts
import slugImage1 from "../../../assets/images/projects/<slug>/<slug>-1.webp";
// ...
{
  type: "media",
  props: { type: "image", src: slugImage1, alt: "…", caption: "…" },
},
```

## Autres visuels à personnaliser (optionnel)
- `public/meta/og-image.webp` et `public/meta/twitter-image.webp` — aperçu lors d'un partage de lien
  (réseaux sociaux). Actuellement ceux du modèle d'origine.
- `index.html` : remplacer l'URL de déploiement (`canonical` / `og:url`) par ton URL finale.

## Liens des projets à vérifier
Certains projets pointent vers un dépôt GitHub (`source`). Vérifie qu'ils correspondent bien :
- RAG Reranking → `github.com/osmvision/rag-reranking`
- Station Météo Embarquée → `github.com/osmvision/syst-me-embarqu-`
- Corner to Coast → `github.com/osmvision/CORNER-TO-COAST`

Ces liens se modifient dans `src/content/projects/en|fr/<slug>.ts` (champs `source` et `live`).
