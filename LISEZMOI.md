# Site Spectre Esport

## Voir le site
Double-cliquer sur `index.html`.

## Changer le contenu
Ouvrir `donnees.js` avec le Bloc-notes : lien Discord, membres, résultats, postes, sponsors. Enregistrer, puis
recharger la page (`F5`). Les exemples sont dans le fichier. Pour un sponsor, seul un lien `https://` est cliquable.

Le calendrier (`calendrier.js`) est écrit par le bot Discord (`/match ajouter`) : ne pas le modifier à la main.
Le bot le publie directement sur GitHub : faire `git pull` avant de modifier le site depuis ce dossier.

## Mettre en ligne gratuitement (GitHub Pages)
1. Créer un compte sur https://github.com.
2. Créer un dépôt public, par exemple `spectre-esport`.
3. « Add file » puis « Upload files » : envoyer `index.html`, `style.css`, `site.js`, `donnees.js` et le
   dossier `images`.
4. « Settings » puis « Pages » : source « Deploy from a branch », branche `main`, dossier `/ (root)`, « Save ».
5. L'adresse sera `https://VOTRE-NOM.github.io/spectre-esport/`.

Tout ce qui est envoyé est public. Ne publier le pseudo d'un membre qu'avec son accord.
