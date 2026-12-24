# Tobiishi's words, in English and French

Made from `src/strings.ts`, `src/play-words.ts`, the challenge packs in `src/challenges.ts` and the vocabulary in `src/tags.data.ts`; a test holds this list to the source.

**The French has not yet been reviewed by a native reader.** If a line reads wrongly or unnaturally, please
open a *Fix a translation* issue with the string's name.

| Name | English | French |
| --- | --- | --- |
| `title` | Peg Solitaire | Solitaire à billes |
| `instructions` | Choose a peg, then an empty hole two spaces away. Jump over one peg to remove it. Leave one peg; if a hole is marked, finish there. | Choisissez une bille, puis un trou vide situé deux cases plus loin. Sautez par-dessus une bille pour la retirer. Terminez avec une seule bille; si un trou est marqué, elle doit s'y trouver. |
| `newChallenge` | New challenge | Nouveau défi |
| `undo` | Undo | Annuler |
| `restart` | Restart | Recommencer |
| `hint` | Hint | Indice |
| `remaining` | pegs left. | billes restantes. |
| `won` | Solved — one peg remains! | Résolu — il ne reste qu'une bille! |
| `stuck` | No jumps remain. Undo a move to try another path. | Plus aucun saut possible. Annulez un coup pour essayer un autre chemin. |
| `selected` | Selected | Sélectionnée |
| `peg` | Peg | Bille |
| `hole` | Empty hole | Trou vide |
| `target` | goal | arrivée |
| `limit` | No hint found within the search budget. | Aucun indice trouvé dans les limites de la recherche. |
| `impossible` | This position cannot reach the goal. | Cette position ne permet pas d'atteindre le trou d'arrivée. |
| `move` | Jump made. | Saut effectué. |
| `change` | Board | Plateau |
| `material` | Pieces | Matériau des billes |
| `help` | Hints use a bounded search; they can take a moment on a full board. | Les indices reposent sur une recherche limitée; ils peuvent prendre un moment sur un plateau plein. |
| `shape_english` | English cross | Plateau anglais |
| `shape_triangle` | Triangle | Triangle |
| `shape_european` | European challenge | Défi européen |
| `shape_diamond` | Diamond challenge | Défi en losange |
| `shape_heart` | Heart challenge | Défi en cœur |
| `shape_star` | Star challenge | Défi en étoile |
| `shape_hexagon` | Hexagon challenge | Défi hexagonal |
| `shape_wide` | Wide challenge · 9 × 5 | Défi en largeur · 9 × 5 |
| `shape_tall` | Tall challenge · 5 × 9 | Défi en hauteur · 5 × 9 |
| `customBoard` | Custom board | Plateau personnalisé |
| `material_stone` | stone | pierre |
| `material_wood` | wood | bois |
| `material_glass` | glass | verre |
| `playOut` | Play it out | Jouer la suite |
| `pause` | Pause | Pause |
| `resume` | Play | Lire |
| `stepForward` | Step forward | Avancer d’un coup |
| `stepBack` | Step back | Reculer d’un coup |
| `stop` | Stop | Arrêter |
| `speed` | Speed | Vitesse |
| `searching` | Looking for a way to finish… | Recherche d’une fin possible… |
| `cancelSearch` | Stop searching | Arrêter la recherche |
| `cannot` | The goal cannot be reached from here. | Impossible d’atteindre le but à partir d’ici. |
| `goBack` | Go back to where it can still be won | Revenir là où c’est encore possible |
| `ranOut` | The search ran out before it found a way. There may still be one. | La recherche s’est arrêtée avant de trouver une fin. Il en existe peut-être une. |
| `noWayBack` | No earlier position can be won. | Aucune position précédente ne permet de gagner. |
| `solvedTitle` | Solved! | Résolu ! |
| `oneJump` | 1 jump | 1 saut |
| `jumps` | {n} jumps | {n} sauts |
| `withHelp` | with help | avec aide |
| `withoutHelp` | without help | sans aide |
| `playAgain` | Play again | Rejouer |
| `oneLeft` | {n} peg left, and no jump remains. | Il reste {n} bille et aucun saut n’est possible. |
| `left` | {n} pegs left, and no jump remains. | Il reste {n} billes et aucun saut n’est possible. |

## Challenge packs and their goals

| Pack | English | French |
| --- | --- | --- |
| `english` | Crossroads | Carrefour |
| `english.centre` | Centre | Centre |
| `english.north` | North crossing | Croisement nord |
| `english.west` | West crossing | Croisement ouest |
| `triangle` | Three Peaks | Trois sommets |
| `triangle.middle` | Middle row | Rangée du milieu |
| `triangle.west` | West slope | Pente ouest |
| `triangle.east` | East slope | Pente est |
| `european` | European Crossings | Croisements européens |
| `european.centre` | Centre | Centre |
| `european.north` | North crossing | Croisement nord |
| `european.west` | West crossing | Croisement ouest |
| `diamond` | Diamond Routes | Routes du losange |
| `diamond.centre` | Centre | Centre |
| `diamond.north` | North path | Chemin nord |
| `diamond.west` | West path | Chemin ouest |
| `heart` | Heart Steps | Sentiers du cœur |
| `heart.centre` | Heart centre | Centre du cœur |
| `heart.north` | North lobe | Lobe nord |
| `heart.west` | West lobe | Lobe ouest |
| `star` | Star Points | Pointes de l'étoile |
| `star.centre` | Centre | Centre |
| `star.north` | North arm | Bras nord |
| `star.south` | South arm | Bras sud |
| `hexagon` | Hexagon Paths | Chemins hexagonaux |
| `hexagon.centre` | Centre | Centre |
| `hexagon.north` | North path | Chemin nord |
| `hexagon.west` | West path | Chemin ouest |
| `wide` | Long Table | Longue table |
| `wide.centre` | Centre | Centre |
| `wide.north` | North lane | Allée nord |
| `wide.west` | West lane | Allée ouest |
| `tall` | Narrow Garden | Jardin étroit |
| `tall.centre` | Centre | Centre |
| `tall.north` | North lane | Allée nord |
| `tall.west` | West lane | Allée ouest |

## Catalogue tags

| Tag | English | French | Search terms (French) |
| --- | --- | --- | --- |
| `peg-solitaire` | Peg solitaire | Solitaire à billes | jeu du solitaire |
| `square-lattice` | Square lattice | Grille carrée | quadrillage carré |
| `triangular-lattice` | Triangular lattice | Grille triangulaire | réseau triangulaire, six directions |
| `shaped-board` | Shaped board | Plateau de forme découpée | plateau découpé |
| `triangular-board` | Triangular board | Plateau triangulaire | plateau en triangle |
| `cross-board` | Cross board | Plateau en croix | plateaux en croix |
| `wide-board` | Wide board | Plateau large | rectangle horizontal |
| `tall-board` | Tall board | Plateau haut | rectangle vertical |
| `centre-goal` | Centre goal | Arrivée au centre | objectif central, finir au centre |
| `off-centre-goal` | Off-centre goal | Arrivée décentrée | objectif décentré |
| `short-solve` | Short solve | Solution courte | peu de sauts |
| `easy` | Easy | Facile | 3 sauts, trois sauts |
| `medium` | Medium | Intermédiaire | 6 sauts, six sauts |
| `hard` | Hard | Difficile | 9 sauts, neuf sauts |
