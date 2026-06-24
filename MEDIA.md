# Médias à fournir (visuels des projets)

Les images actuelles sont des **placeholders** générés automatiquement (fond coloré + nom du projet).
Remplace-les par tes vrais visuels en **gardant exactement le même nom de fichier et le même chemin**.
Format recommandé : **`.webp`** (plus léger). Tu peux convertir un PNG/JPG en webp avec
[squoosh.app](https://squoosh.app) ou `cwebp`.

> Astuce : il suffit d'écraser le fichier placeholder par ton image (même nom). Aucun code à modifier.

## Pour chaque projet : 2 fichiers

| Projet | Vignette (liste / accueil) | Image du cas d'étude |
| --- | --- | --- |
| CMA CGM | `src/assets/thumbnails/cma-cgm.webp` | `src/assets/images/projects/cma-cgm/cma-cgm-0.webp` |
| RAG Reranking | `src/assets/thumbnails/rag-reranking.webp` | `src/assets/images/projects/rag-reranking/rag-reranking-0.webp` |
| Station Météo Connectée | `src/assets/thumbnails/station-meteo.webp` | `src/assets/images/projects/station-meteo/station-meteo-0.webp` |
| Traitement du Signal | `src/assets/thumbnails/traitement-signal.webp` | `src/assets/images/projects/traitement-signal/traitement-signal-0.webp` |
| Coffre-fort Arduino | `src/assets/thumbnails/coffre-fort.webp` | `src/assets/images/projects/coffre-fort/coffre-fort-0.webp` |
| Base de Données Agence | `src/assets/thumbnails/bdd-agence.webp` | `src/assets/images/projects/bdd-agence/bdd-agence-0.webp` |
| Site PHP CRUD | `src/assets/thumbnails/site-php-crud.webp` | `src/assets/images/projects/site-php-crud/site-php-crud-0.webp` |

### Dimensions conseillées
- **Vignette** : ~1000×750 px (ratio 4:3).
- **Image du cas d'étude** : ~1600×1000 px (ratio 16:10).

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
- Station Météo → `github.com/osmvision/syst-me-embarqu-`
- Site PHP CRUD → `github.com/osmvision/vide-grenier`

Ces liens se modifient dans `src/content/projects/en|fr/<slug>.ts` (champs `source` et `live`).
