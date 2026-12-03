# Blazor WebAssembly – Présentation interactive

Une présentation web interactive consacrée à **Blazor WebAssembly**, au langage C# et à l'écosystème .NET 10.

Ce projet a été développé dans le cadre du cours d'IHM du Master MIASHS – parcours DCISS. Il permet de présenter les concepts fondamentaux de Blazor WebAssembly à travers des diapositives interactives, des illustrations, des schémas techniques et une démonstration en direct.

## Présentation du projet

L'application est construite avec Blazor WebAssembly et utilise des composants Razor pour organiser et afficher les diapositives.

Elle comprend **13 diapositives réparties en 5 chapitres**, couvrant notamment :

- Introduction à Blazor WebAssembly
- Les cibles applicatives et les technologies concurrentes
- Les outils et l'environnement .NET
- Les fondamentaux et l'architecture de Blazor
- Le fonctionnement d'une application Blazor WebAssembly
- Une démonstration interactive
- Les avantages, les limites et les références bibliographiques

## Fonctionnalités

### Navigation et présentation

- Navigation entre les 13 diapositives.
- Sommaire latéral organisé en cinq chapitres.
- Barre de progression indiquant l'avancement de la présentation.
- Navigation avec les boutons et les touches fléchées du clavier.
- Mode plein écran.
- Interface responsive adaptée aux différentes résolutions.

### Démonstration interactive

Une démonstration permet d'illustrer le principe :

**« Un clic, une mise à jour »**

L'interaction met en évidence la modification de l'état d'un composant et la mise à jour automatique de l'interface.

### Mode Présentateur et mode Affichage

L'application propose deux modes complémentaires pour les présentations sur deux écrans.

| Mode | Utilisation |
|---|---|
| Presenter Mode | Contrôle de la présentation depuis l'écran du laptop |
| Display Mode | Affichage de la présentation sur le projecteur |

Les deux fenêtres partagent le même contenu et synchronisent leur état grâce à l'API JavaScript `BroadcastChannel`.

La synchronisation concerne notamment :
- Le changement de diapositive.
- L'état de la démonstration interactive.

Les deux modes conservent la même interface de présentation, notamment le sommaire, la barre de progression et les fonctionnalités de navigation.

## Technologies utilisées

| Technologie | Utilisation |
|---|---|
| C# | Logique applicative |
| .NET 10 | Plateforme de développement |
| Blazor WebAssembly | Exécution de l'application dans le navigateur |
| Razor Components | Structure et rendu des composants |
| CSS | Mise en forme et responsive design |
| JavaScript Interop | Communication entre Blazor et les API du navigateur |
| BroadcastChannel API | Synchronisation entre les fenêtres |

## Structure du projet

```text
BlazorPresentation/
│
├── Components/
│   ├── PresentationShell.razor
│   └── PresentationShell.razor.css
│
├── Pages/
│   └── Home.razor
│
├── Properties/
│   └── launchSettings.json
│
├── wwwroot/
│   ├── css/
│   │   └── app.css
│   │
│   ├── js/
│   │   └── presentation-controls.js
│   │
│   └── index.html
│
├── App.razor
├── Program.cs
├── _Imports.razor
├── BlazorPresentation.csproj
└── README.md
```

## Installation et lancement

### Prérequis

- [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0)
- Un navigateur web moderne (Opera, Chrome, Edge ou Firefox).

### 1. Cloner le dépôt

```bash
git clone https://github.com/namdo203/BlazorPresentation.git
cd BlazorPresentation
```

### 2. Restaurer les dépendances

```bash
dotnet restore
```

### 3. Lancer l'application

```bash
dotnet run
```

L'application est alors accessible à l'adresse locale indiquée dans le terminal.

Pour utiliser le port 5099 :

```bash
dotnet run --urls http://localhost:5099
```

## Utilisation en présentation

Pour utiliser les deux modes avec un projecteur :

1. Connecter le projecteur à l'ordinateur.
2. Configurer Windows en mode **Étendre ces affichages** (`Win + P`).
3. Ouvrir une fenêtre du navigateur en mode Display sur l'écran du projecteur : http://localhost:5017/?mode=display
4. Ouvrir une seconde fenêtre en mode Presenter sur l'écran du laptop : http://localhost:5017/?mode=presenter
5. Utiliser Presenter Mode pour naviguer dans les diapositives.

Les changements effectués dans la fenêtre Presenter sont automatiquement répercutés dans la fenêtre Display.

## Compilation

Pour vérifier que le projet compile correctement :

```bash
dotnet build
```

## Références

- [Documentation officielle Blazor](https://learn.microsoft.com/aspnet/core/blazor/)
- [Documentation .NET](https://learn.microsoft.com/dotnet/)
- [Documentation C#](https://learn.microsoft.com/dotnet/csharp/)
- [MDN – WebAssembly](https://developer.mozilla.org/docs/WebAssembly)
- [MDN – Broadcast Channel API](https://developer.mozilla.org/docs/Web/API/Broadcast_Channel_API)

---

**Projet académique – Master MIASHS, parcours DCISS**

Développé avec C#, Blazor WebAssembly et .NET 10.