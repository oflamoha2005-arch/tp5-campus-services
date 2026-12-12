# tp5-campus-services

TP5 guide - CampusServices : navigation avec Expo Router.

## Lancer le projet

    npm install
    npx expo start

Puis ouvrir le projet dans Expo Go.

## Structure

    src/app/_layout.tsx            pile globale (Stack)
    src/app/(tabs)/_layout.tsx     onglets Accueil, Services, Infos
    src/app/(tabs)/index.tsx       accueil avec le bouton Voir les services
    src/app/(tabs)/services.tsx    liste des services (FlatList)
    src/app/(tabs)/infos.tsx       onglet Infos
    src/app/services/[id].tsx      fiche detail, route dynamique
    src/data/services.ts           les trois services (donnees locales)
    src/components/CarteService.tsx  carte reutilisable avec son lien
