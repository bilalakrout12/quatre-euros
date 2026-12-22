/* Histoires écrites. Format :
   @id |a=actes |w=personnage |if=conditions |c (seulement en suite) |sc=décor
   texte
   > choix :: effets :: résultat
   > choix ?chance :: effets :: réussite // effets :: échec
   >{condition} choix réservé
   Effets : a argent (en secondes de revenus), i influence, p popularité, s soupçon, r titres,
   d+N@qui dette, n.nom±N relation, +trace, -trace, x1.1 revenus, b+N niveaux, >id suite différée,
   >>id suite immédiate, !chute, dig+N tunnel à creuser, duel=ok,ko,Nom */
const STORY = String.raw`
@intro |c |w=odette
Decazeville, un matin de brouillard. La mine a fermé en 2001, le magasin a baissé son rideau, et tu as quatre euros. Mémé Odette pose un café devant toi. « Ton grand-père est descendu au fond à quatorze ans. Toi, tu pourrais au moins remonter la rue. »
> « Je vais ramener de l’argent. » :: p+3 n.odette+10 :: Elle sourit. « Commence par la ferraille. La ville en est pleine. »
> « Un jour, tout ça sera à moi. » :: i+3 n.odette+5 :: Elle regarde le terril par la fenêtre. « Alors mange, d’abord. »

@o.cuivre |a=0 |w=bastien
Bastien a trouvé deux cents mètres de câble de cuivre derrière l’ancienne centrale. « Ça n’appartient à personne. Enfin, plus maintenant. »
> Charger la camionnette ?65 :: a+90 s+6 n.bastien+10 :: Le ferrailleur ne pose aucune question. Il ne lève même pas la tête. // s+16 n.bastien-5 :: Un gardien. Vous courez. La camionnette, elle, reste.
> Demander à la mairie :: i+3 p+4 n.bastien-5 :: On te donne l’autorisation, un formulaire, et une tape dans le dos.
> Le laisser aux anciens :: p+8 n.marcel+10 :: Marcel l’apprend. Il ne dit rien, mais il paie sa tournée.

@o.casque |a=0 |w=marcel
Marcel te tend son vieux casque. « J’étais au fond pendant la grande grève, soixante-six jours, à Noël. Un brocanteur m’en offre une fortune. Toi, tu m’en donnes quoi ? »
> Le payer au juste prix :: a-30 n.marcel+20 p+4 +loyal :: Il compte les billets, en rend la moitié. « Pour la prochaine fois. »
> Le revendre au double :: a+60 n.marcel-20 p-6 :: Le brocanteur jubile. Marcel change de trottoir.
> Lui dire de le garder :: n.marcel+25 p+6 >o.casque2 :: Il le remet sur l’étagère. « Je m’en souviendrai. »

@o.casque2 |c |w=marcel
Marcel est revenu, avec onze anciens derrière lui. « On t’a vu faire. Si tu te lances en politique un jour, on tracte. Gratuitement. »
> Accepter leur aide :: i+8 p+6 n.marcel+10 :: Onze casques, onze vélos, toute la vallée couverte en une nuit.
> Les embaucher plutôt :: b+4 a-20 p+8 :: Ils arrivent à six heures. Tu avais dit huit.

@o.buvette |a=0 |w=solange
Solange Vidal-Roche, héritière de la quincaillerie et présidente de tout, veut la buvette du stade. « Vends. Tu n’as ni le nom, ni les reins. »
> Refuser net :: p+7 n.solange-15 >o.solange2 :: Elle remet ses gants, un doigt après l’autre. « Bien. »
> Vendre cher :: a+80 p-5 n.solange+5 :: Elle paie sans discuter. C’est là que tu comprends que tu as demandé trop peu.
> Proposer une association :: i+5 n.solange+15 :: Elle te toise longuement. « Tu apprends vite. C’est embêtant. »

@o.solange2 |c |w=solange
Un contrôle sanitaire, un contrôle fiscal et un contrôle du bruit, le même matin. Solange passe devant la buvette, en souriant.
> Tout mettre aux normes :: a-50 s-10 p+4 :: L’inspecteur repart avec un sandwich. Payé, et facturé.
> Inviter la presse :: p+8 n.ines+10 n.solange-10 :: Inès titre : « Trois contrôles pour une friture ». La ville choisit son camp.
> Glisser une enveloppe ?60 :: s+8 i+3 :: Le dossier se perd entre deux tiroirs. // s+22 p-6 :: L’inspecteur est tout neuf. Il a encore des principes.

@o.terril |a=0 |w=bastien
Le terril est à louer pour un euro symbolique. Bastien veut une piste de moto, Mémé un potager.
> La piste de moto :: a+50 p+5 s+4 :: Du bruit, de la poussière, et une caisse pleine.
> Le potager partagé :: p+10 n.odette+10 :: Les tomates poussent sur le charbon. Elles ont un goût de victoire.
> Le louer dix fois :: a+80 s+12 :: Dix locataires pour un seul terril. Ils finiront par se croiser.

@o.loto |a=0
Le loto de la salle des fêtes. Le gros lot est un demi-cochon, et le speaker te doit de l’argent.
> Truquer le tirage ?55 :: a+60 s+7 :: Quine ! Le cochon est lourd, ta conscience moins. // p-12 s+8 :: Deux numéros 41 dans le sac. Trois cents personnes te regardent.
> Offrir le cochon :: a-20 p+11 :: On rejoue le cochon trois fois. On parle de toi trois semaines.
> Tenir le bar :: a+35 p+3 :: Personne n’est jamais ressorti d’un loto en ayant moins soif.

@o.hiver |a=0 |w=odette
Il fait moins douze. La moitié de la cité minière est sans chauffage. Mémé te regarde sans rien dire, ce qui est pire.
> Distribuer du bois :: a-40 p+14 n.odette+15 :: Tu montes soixante stères au quatrième sans ascenseur.
> Vendre du bois :: a+70 p-9 n.odette-15 :: Tu gagnes bien. Le café du matin est froid.
> Ouvrir la salle des fêtes :: i+5 p+7 :: Deux cents matelas, une belote géante, trois mariages au printemps.

@o.recruteur |a=0
Un homme en costume cherche des « jeunes motivés » pour garder un hangar la nuit, sans regarder dedans.
> Accepter ?60 :: a+110 s+9 >o.hangar :: Trois nuits, une fortune. Il pleuvait des camions. // s+24 !prison :: Les gendarmes, eux, ont regardé dedans.
> Regarder dedans d’abord :: i+4 >o.hangar :: Des cartons. Dedans, d’autres cartons. Au fond, un registre avec des noms.
> Passer ton chemin :: p+2 s-4 :: Tu dors mal, mais chez toi.

@o.hangar |c |w=cazals
Maître Cazals sonne chez toi à minuit. « Le hangar appartient à un de mes clients. Il aimerait savoir ce que vous avez vu. Il aimerait surtout que ce ne soit rien. »
> « Rien du tout. » :: a+70 s+5 n.cazals+15 :: Il pose une enveloppe et sa carte. Garde la carte.
> « Tout. J’ai une copie. » ?50 :: i+12 n.cazals+5 :: Il rit pour la première fois depuis 1998. « Vous irez loin. » // s+10 p-4 :: Le lendemain, ta porte n’a plus de serrure, et toi plus de copie.
> Tout donner à Inès :: p+10 n.ines+20 n.cazals-20 :: Le hangar fait la une. Cazals aussi, de dos.

@v.r0a |a=0 |if=r0 |w=marcel
Première assemblée de la coopérative. Trente-deux personnes, quarante avis. Marcel propose l’égalité des salaires, toi compris.
> Voter pour :: p+14 a-20 n.marcel+15 +coeur :: Mains levées, mains noires. Tu touches comme les autres, et tout le monde le sait.
> Demander le double pour toi :: a+40 p-8 n.marcel-10 :: On vote. Tu gagnes à une voix, la tienne.
> Tirer au sort chaque mois :: i+6 p+6 :: Le balayeur est patron en mars. Le chiffre d’affaires monte.

@v.r0b |a=0-1 |if=r0
Un fonds d’investissement veut racheter la coopérative. L’offre tient sur une page, le montant sur deux lignes.
> Refuser à l’unanimité :: p+12 i+4 :: On encadre la lettre au-dessus du bar.
> Vendre dans leur dos ?50 :: a+180 p-18 +traitre :: Tu signes un dimanche. Lundi, plus personne ne te serre la main. // p-20 s+12 :: La secrétaire du fonds est la nièce de Marcel. Tout le monde est la nièce de quelqu’un.
> Négocier une commande :: a+70 p+4 :: Ils voulaient l’usine. Ils repartent avec dix ans de contrats.

@v.c0a |a=0 |if=c0
Ton premier magasin tourne. Le voisin d’en face, soixante-dix ans, baisse ses prix pour te faire plier.
> Casser les tiens ?60 :: a+70 p-4 b+3 :: Il ferme en juin. Il te vend même son enseigne. // a-50 p-6 :: Il avait un oncle grossiste. Pas toi.
> Racheter son fonds :: a-60 b+6 p+4 :: Il pleure, puis te montre le bon côté de la caisse.
> Partager la rue :: p+9 i+3 :: Lui le pain, toi le reste. La rue revit.

@v.c0b |a=0-1 |if=c0 |w=solange
La chambre de commerce t’invite. Solange y préside. On te place à côté des cuisines.
> Prendre la parole quand même ?60 :: i+10 p+4 :: Ta voix tremble, tes chiffres non. On déplace ta chaise. // p-4 n.solange-5 :: Le micro était coupé. Tu as parlé onze minutes.
> Serrer toutes les mains :: i+7 :: Cinquante-trois mains, douze promesses, une vraie.
> Racheter les cuisines :: a-50 i+5 b+2 :: L’an prochain, c’est toi qui fais le plan de table.

@v.o0a |a=0 |if=o0 |w=bastien
Bastien connaît quelqu’un qui connaît un camion. Quarante machines à laver, sans facture ni carton.
> Tout prendre ?62 :: a+130 s+9 :: La vallée n’a jamais eu le linge aussi propre. // s+20 a-30 !prison :: Le camion avait un traceur, et le traceur avait des amis.
> En prendre quatre :: a+50 s+3 :: La prudence, c’est du vol qui dure.
> En donner la moitié :: a+40 p+10 s+6 :: On ne dénonce pas l’homme qui a offert la machine de Mémé.

@v.o0b |a=0-1 |if=o0 |w=cazals
Cazals te reçoit dans son étude. « Vous faites des choses illégales avec un talent d’amateur. Je propose de professionnaliser. »
> Le prendre à l’année :: a-60 s-20 n.cazals+20 :: Il range tes papiers. Certains disparaissent, d’autres apparaissent.
> Refuser, trop cher :: n.cazals-5 p+2 :: « On me trouve toujours moins cher après », dit-il en te raccompagnant.
> Lui proposer des parts :: i+8 n.cazals+15 s+4 +marionnette :: Il signe trop vite. Tu relis. Trop tard.

@m.fenetre |a=1 |w=marcel
Au conseil, on débat d’une plaque pour la grève de 1886, quand la foule a jeté l’ingénieur Watrin par la fenêtre. Les uns veulent honorer les mineurs, les autres la victime.
> Une plaque pour les deux :: p+9 i+3 :: Le texte fait quatre lignes. Il a fallu quatre mois.
> Pour les mineurs seulement :: p+6 n.marcel+15 n.solange-10 :: L’Internationale à la clarinette. Solange regarde le ciel.
> Condamner la fenêtre :: a+25 s+3 p-3 :: Tu fais murer la fenêtre, par sécurité. Personne ne comprend, tout le monde en parle.

@m.piscine |a=1
La piscine municipale fuit. Quatre cents mètres cubes par semaine. Le devis officiel est une insulte.
> Réparer toi-même :: p+13 a-25 :: Tu plonges en maillot tricolore. La fuite tient, la photo aussi.
> La fermer :: a+40 p-12 :: Les enfants se baignent dans la fontaine de la mairie. C’est légal, tu as vérifié.
> La vendre à un cousin ?55 :: a+110 s+10 :: Le bassin devient un spa. Le cousin devient riche. // s+20 p-10 :: Le cousin n’avait ni l’argent ni la discrétion.

@m.logements |a=1 |w=ines
Inès a la liste des logements attribués depuis un an. Elle remarque que tu connais beaucoup de monde sur cette liste.
> Rendre la liste publique :: s-14 p+6 n.ines+15 :: C’est gênant deux jours, puis c’est courageux.
> Inviter Inès à déjeuner ?50 :: s-8 n.ines+5 :: Elle mange, elle paie sa part, elle attend la suite. // s+14 n.ines-15 :: Elle publie aussi le menu.
> Accuser Solange ?55 :: n.solange-20 s-5 p+3 :: Elle avait fait pareil. Personne n’est surpris, sauf elle. // s+12 p-8 :: Elle avait gardé les originaux.

@m.jumelage |a=1 |w=karsk
Un certain Vorn, ambassadeur de Karsk, propose de jumeler Decazeville avec sa capitale. Il offre un orgue, une statue et « une amitié sans délai de remboursement ».
> Accepter tout :: a+80 i+5 n.karsk+25 s+4 >m.statue :: L’orgue joue faux. La statue te ressemble un peu.
> Accepter l’orgue seulement :: p+6 n.karsk+8 :: Vorn note quelque chose dans un petit carnet rouge.
> Refuser poliment :: p+3 n.karsk-10 :: Il s’incline. « Nous avons de la patience, et des avions. »

@m.statue |c |w=karsk
La statue de Karsk bourdonne. L’employé municipal y a trouvé un micro, une antenne et un sandwich.
> La garder, et parler faux :: i+9 n.karsk+5 :: Pendant des mois, Karsk croit que la fouace est un missile.
> Tout révéler :: p+10 n.karsk-25 n.ines+10 :: Vorn est « consterné ». Il réclame quand même le sandwich.
> Lui demander un loyer :: a+90 s+8 n.karsk+10 :: Il paie, sans même négocier. C’est inquiétant.

@m.trou |a=1 |w=anselme
Un moine, Frère Anselme, s’est installé au fond de la mine à ciel ouvert. Il dit que le trou est « une oreille tournée vers le haut ». Les pèlerins affluent.
> Vendre des bougies :: a+70 p+3 :: Trois parfums : cire, charbon, éternité.
> Descendre l’écouter :: i+4 n.anselme+20 >m.trou2 :: Il te prend la main. « Tu iras très loin. Trop, sans doute. »
> Le déloger :: p-8 s-3 n.anselme-20 :: Il remonte seul, sans un mot, et te bénit. C’est très agaçant.

@m.trou2 |c |w=anselme
Anselme t’attend au bord du trou, à l’aube. « J’ai rêvé de toi. Il y avait des étoiles, et elles te devaient de l’argent. »
> « Garde ça pour toi. » :: s-6 n.anselme+5 :: Il hoche la tête. Les rêves aussi ont besoin d’avocats.
> « Raconte-le partout. » :: p+12 s+5 n.anselme+15 :: En une semaine, trois villages te touchent la veste pour guérir.
> « Combien d’étoiles ? » :: i+8 :: « Toutes », dit-il. Et il se met à pleuvoir.

@m.budget |a=1
Il manque un zéro dans le budget. Personne ne sait lequel.
> Augmenter les impôts :: a+80 p-13 :: On t’applaudit au conseil, on te klaxonne au feu rouge.
> Supprimer les réceptions :: p+8 i-3 :: Plus de petits fours. Trois adjoints démissionnent aussitôt.
> Rajouter un zéro ailleurs ?55 :: a+140 s+10 :: L’équilibre est parfait. C’est ça qui est suspect. // s+24 !scandale :: La trésorerie avait, elle aussi, appris à compter.

@m.maire_sortant |a=1 |w=solange
Solange, ta rivale à la mairie, te propose un pacte : tu te retires, elle t’offre le poste d’adjoint aux cimetières.
> « Prépare plutôt ta valise. » :: p+6 n.solange-15 :: Elle sourit. Tu sauras un jour ce que coûte ce sourire.
> Accepter, puis trahir ?60 :: i+13 +traitre :: Tu signes à midi, tu te présentes à quatorze heures. // p-14 i-4 :: Elle avait daté l’accord de la veille.
> Accepter et tenir parole :: i+6 n.solange+20 +loyal :: Les cimetières n’ont jamais été aussi bien tenus. Même les morts en parlent.

@v.r1a |a=1 |if=r1 |w=marcel
Conseil municipal au fond de la galerie. L’ascenseur tombe en panne. Vous voilà bloqués à deux cents mètres avec le budget.
> Voter le budget dans le noir :: i+9 p+8 :: Adopté à l’unanimité. Personne n’a vu qui votait contre.
> Chanter en attendant :: p+12 n.marcel+10 :: On vous entend jusqu’à Firmi.
> Creuser une sortie :: b+5 a-20 :: Vous tombez sur une veine oubliée. Du charbon, et du beau.

@v.r1b |a=1-2 |if=r1
Les anciens réclament la réouverture d’un puits. Le ministère dit non, le climat dit non, le cœur dit oui.
> Rouvrir pour l’honneur ?55 :: p+16 a+50 s+6 :: Un seul wagon remonte. Mille personnes pleurent. // s+14 p-6 a-40 :: Effondrement partiel. Aucun blessé, sauf ta réputation.
> Un musée vivant :: p+9 b+4 :: Les anciens jouent leur propre rôle. Ils râlent mieux que des acteurs.
> Dire la vérité :: p+3 i+5 +juste :: « C’est fini, les gars. » Silence. Puis Marcel applaudit le premier.

@v.v1a |a=1 |if=v1
Des ingénieurs proposent de noyer la mine pour y faire un lac et une centrale. La maquette est superbe. Il y a de minuscules canards.
> Construire :: a-60 x1.12 p+6 :: Deux ans plus tard, de vrais canards. Personne ne les avait commandés.
> Vendre l’idée ailleurs :: a+100 i+3 :: Douze communes achètent la maquette. Une seule a un trou.
> Consulter les habitants :: p+10 i+4 :: 94 % de oui. Les 6 % restants sont des pêcheurs de la concurrence.

@v.v1b |a=1-2 |if=v1
Tes jardins sur friche sont si réussis qu’un laboratoire veut breveter la tomate du terril.
> Garder la tomate libre :: p+13 +juste :: Tu envoies des graines à qui en veut. On t’en renvoie.
> Vendre le brevet :: a+140 p-9 n.odette-20 :: Mémé doit désormais payer pour planter ses propres tomates.
> Créer un label :: a+60 i+5 :: « Terril d’Origine Contrôlée ». Ça se vend trois fois plus cher, à Tokyo.

@v.c1a |a=1 |if=c1
Ton consultant propose de facturer chaque service : sourire au guichet, option ; réponse au téléphone, premium.
> Tout facturer :: a+110 p-12 :: Le formulaire de plainte coûte trois euros. C’est ton best-seller.
> Un abonnement familial :: a+60 p+2 :: « Mairie Plus ». Résiliable par courrier recommandé, le 29 février.
> Virer le consultant :: p+10 a-20 :: Il t’envoie la facture de son licenciement.

@v.c1b |a=1-2 |if=c1
Une multinationale veut rebaptiser la ville. « Decazeville » passerait à « DecaZ’ », avec un logo.
> Accepter un an :: a+190 p-14 :: Les panneaux changent la nuit. Au matin, ils sont tous à l’envers.
> Refuser :: p+13 :: Les gens se tatouent l’ancien nom. Même les dentistes.
> Faire monter les enchères ?55 :: a+260 p-8 :: Trois marques se battent. Tu signes avec celle qui coulera avant de payer les panneaux. // a-40 i-3 :: Elles se parlaient entre elles.

@v.o1a |a=1 |if=o1
Une file de quarante personnes devant ton bureau. Chacune veut un petit quelque chose. Chacune vote.
> Dire oui à tous :: i+12 s+10 :: Tu promets le même emploi à neuf personnes. Il est très convoité.
> Dire oui à la moitié :: i+7 s+4 p-3 :: L’autre moitié revient avec sa mère.
> Tenir un registre :: i+9 s+7 >v.o1b :: Nom, faveur, date, dette. Un très joli cahier noir.

@v.o1b |c |w=ines
Le cahier noir a disparu de ton tiroir. À sa place, la carte de visite d’Inès.
> Négocier avec Inès ?50 :: n.ines+15 s+4 i+4 :: Elle te rend le cahier contre un plus gros poisson. Tu en connais plusieurs. // s+20 p-12 !scandale :: La une de demain comporte quarante noms. Le tien est en gras.
> Dire que c’est un roman :: a+40 p+5 s+8 :: « Faveurs », premier roman. Trois mille exemplaires. Critique mitigée.
> Tout assumer :: s-10 p-8 +incorruptible :: Tu lis toi-même la liste au micro. On ne savait pas que c’était possible.

@v.x1a |a=1 |if=x1 |w=bastien
Tu as parlé aux juges. Bastien, dont le nom était sur la liste, vient te voir. Il a maigri.
> Lui demander pardon :: n.bastien+20 p+4 :: Il s’assoit. Vous ne dites rien pendant une heure, et c’est réglé.
> Lui trouver un travail :: a-40 n.bastien+15 b+3 :: Il tient la caisse. Au centime près. C’est vexant.
> « C’était toi ou moi. » :: i+7 n.bastien-40 +balance :: « Je sais », dit-il. C’est la dernière fois qu’il te tutoie.

@v.x1b |a=1-2 |if=x1
Tes anciens associés t’envoient un colis. Il fait tic-tac.
> L’ouvrir ?70 :: a+60 p+4 :: Une horloge comtoise. Avec un mot : « Le temps passe. » // p+8 a-60 :: Un pétard. La mairie sent la poudre, ta légende commence.
> Appeler les démineurs :: s-8 i+3 :: Ils font sauter une horloge du XIXe siècle. Elle était à l’heure.
> Le renvoyer :: i+6 s+5 :: Il revient. Tu le renvoies. Cela dure encore, à ce jour.

@d.fromage |a=2
Guerre du fromage : deux vallées revendiquent le même bleu. Les tracteurs se font face sur le pont.
> Goûter les deux :: p+9 i+3 :: Tu déclares l’égalité, puis tu dors dix-sept heures.
> Couper la poire en deux :: p-4 a+50 :: Tu crées un troisième bleu et tu leur fais concurrence.
> Laisser les vaches trancher ?50 :: p+16 :: La vache traverse le pont, lentement. Toute la France regarde en direct. // p-8 :: Elle s’arrête au milieu. Elle y est encore.

@d.viaduc |a=2
Un viaduc de deux kilomètres ou douze écoles ? La maquette du viaduc a de petites lumières.
> Le viaduc :: a+60 i+5 p-6 b+4 :: Il est magnifique. Il relie une forêt à une autre.
> Les écoles :: p+15 a-30 +juste :: Les enfants t’envoient des dessins. Tu y es toujours très grand.
> Une école sur le viaduc :: p+6 a+30 s+5 :: La récréation est vertigineuse.

@d.prefet |a=2 |w=solange
La nouvelle préfète, c’est Solange. Elle a gardé tous les papiers. Tous.
> Aller la féliciter :: n.solange+10 i+3 :: Elle te reçoit debout. C’est déjà ça.
> Éplucher sa nomination ?55 :: i+12 n.solange-20 :: Son diplôme de voile était un peu gonflé. Elle devient très conciliante. // s+14 n.solange-20 :: Tout est en règle. Elle t’envoie la copie certifiée de ta propre enquête.
> Bloquer la préfecture :: p+10 s+6 n.marcel+5 :: Mille tracteurs. Elle descend, prend un café avec eux, et ils l’aiment bien.

@d.ovni |a=2 |w=anselme
Des lumières au-dessus de l’Aubrac. Les vaches regardent toutes dans la même direction. Anselme dit : « Déjà ? »
> Lancer une enquête :: i+4 s-3 >d.ovni2 :: Le rapport fait une ligne : « Voir annexe ». L’annexe est brûlée.
> Ouvrir un camping :: a+110 p+4 :: Complet trois ans. Les gens dorment dehors, exprès.
> N’en parler à personne :: s-5 i+3 :: Les vaches, elles, savent que tu sais.

@d.ovni2 |c
Au milieu du champ, un cercle d’herbe brûlée et un objet tiède, de la taille d’un œuf. Il vibre quand tu mens.
> Le garder :: i+8 +objet >t.oeuf :: Tu l’enveloppes dans ta serviette de table. Il ronronne.
> Le donner à la science :: p+6 a+40 :: Le laboratoire disparaît la nuit suivante. Avec le parking.
> Le vendre à Karsk :: a+150 n.karsk+20 s+6 :: Vorn le prend avec des pincettes. Littéralement.

@d.inondation |a=2
Le Lot déborde. Trois villages sous l’eau. Ton hélicoptère est prêt, les caméras aussi.
> Y aller avec des bottes :: p+17 a-30 :: Tu portes des sacs de sable pendant deux jours. Personne ne filme. Tout le monde le sait.
> Y aller avec les caméras ?60 :: p+13 i+4 :: L’image est belle : toi, une vieille dame, un chat. // p-14 :: Le chat te griffe en direct. La vieille dame est de son avis.
> Vendre des pompes :: a+130 p-16 :: Elles marchent très bien. On te déteste au sec.

@d.enveloppe |a=2 |w=cazals
Un promoteur veut raser une abbaye. Cazals fait glisser une serviette sur la table. Il y a un chiffre dessus. Il y a beaucoup de chiffres dessus.
> Prendre et signer ?58 :: a+220 s+14 :: L’abbaye devient un parking à étages, d’inspiration romane. // a+80 s+28 !prison :: La serviette porte tes empreintes. Et de la sauce.
> Prendre et ne rien signer :: a+110 s+8 n.cazals-15 :: Le promoteur attend. Il attend toujours.
> Classer l’abbaye :: p+10 n.anselme+15 n.cazals-10 :: Anselme y installe une antenne « pour écouter ».

@d.candidat |a=2 |w=bastien
Bastien se présente contre toi. Son affiche : une photo de vous deux à huit ans. Il t’a coupé.
> Débattre à la loyale :: duel=d.candok,d.candko,Bastien ::
> Lui offrir un poste :: a-40 n.bastien+20 i+4 :: Il accepte, la mâchoire serrée. Il dirige les remontées mécaniques. Il n’y en a pas.
> Ressortir ses dettes :: s+7 i+8 n.bastien-30 +traitre :: Il se retire dans la nuit. L’affiche reste, toute la saison.

@d.candok |c |w=bastien
Tu gagnes. Bastien vient te serrer la main, puis ne la lâche pas. « Tu te souviens quand on n’avait rien ? C’était pas mal, rien. »
> « Viens avec moi. » :: n.bastien+30 i+6 p+6 +loyal :: Il fait sa valise en quatre minutes. Il l’avait préparée.
> « Rentre chez toi. » :: i+9 n.bastien-20 :: Il éteint la lumière en sortant. Par habitude.

@d.candko |c |w=bastien
Bastien t’a battu, à la loyale. La salle l’acclame. Il a l’air d’avoir honte de gagner.
> L’applaudir :: p+12 n.bastien+20 +loyal :: Une défaite élégante vaut deux victoires. Tu notes la phrase.
> Contester ?45 :: i+9 n.bastien-25 :: Onze bulletins étaient écrits en patois. Annulés. // p-12 s+8 :: Le recompte lui donne trente voix de plus.

@v.r2a |a=2 |if=r2 |w=marcel
Quatre cents tracteurs vers Rodez. Le préfet appelle : « Que voulez-vous ? » Tu réalises que personne n’a écrit la liste.
> Improviser la liste ?70 :: p+12 i+8 :: Onze revendications, dont une recette. Tout est accordé. // p+4 a-30 :: Tu as demandé la pluie. On te l’accorde. Trois semaines.
> Garer les tracteurs en cœur :: p+15 :: L’image fait le tour du monde. Le préfet pleure un peu.
> Exiger un ministère :: i+11 s+5 :: « Le ministère de quoi ? » « De nous. »

@v.r2b |a=2-3 |if=r2
Une grande surface veut racheter toutes les fermes du plateau. Les paysans hésitent : le chèque a sept chiffres.
> Créer une foncière du peuple :: a-90 p+16 x1.08 :: Chacun met un billet. Tu mets le reste. La terre ne bouge pas.
> Les laisser choisir :: i+4 p+3 :: La moitié vend. La moitié ne parle plus à l’autre moitié.
> Négocier pour ta commission :: a+200 p-15 s+8 :: Sept chiffres pour eux, six pour toi. Le plateau devient un entrepôt.

@v.v2a |a=2 |if=v2
Ton département bat monnaie : le « rouergat ». On peut le manger, il est imprimé sur de la fouace.
> Le mettre en circulation :: p+13 a+40 :: L’inflation est réglée chaque midi.
> L’indexer sur le bleu ?60 :: a+150 :: Les marchés adorent. Il faut juste garder la réserve au frais. // a-60 p-5 :: Canicule. La réserve nationale coule sous la porte.
> Reculer devant Paris :: i+6 s-6 :: Paris te remercie. Paris a déjà faim.

@v.v2b |a=2-3 |if=v2 |w=ines
Inès découvre que le département autonome fonctionne mieux que le pays. Elle demande la permission de l’écrire.
> « Écris tout. » :: p+12 i+6 n.ines+15 :: Trois régions demandent la notice.
> « Attends les élections. » :: i+9 n.ines-5 :: Elle attend. Elle facture l’attente.
> « Écris que c’est pire. » :: s-8 a+50 :: Personne ne te copie. Ton modèle reste unique, et rentable.

@v.c2a |a=2 |if=c2
Ton quatre-centième rond-point. L’artiste local propose une sculpture de toi, à cheval sur une abeille.
> En bronze :: a-60 p+8 i+4 :: L’abeille est mieux réussie que toi.
> En or, aux frais du département ?50 :: i+13 p+5 s+10 :: Elle est visible de l’espace. Cela aura son importance. // s+22 p-14 :: Un automobiliste ébloui finit dans l’abeille.
> Un simple arbre :: p+12 s-5 :: On s’y donne rendez-vous. Il s’appelle « l’arbre », comme s’il n’y en avait qu’un.

@v.c2b |a=2-3 |if=c2 |w=cazals
Tu possèdes les terrains, la route, la pelleteuse et l’élu qui signe. Cazals s’inquiète : « Il manque un tiers, pour la forme. »
> Inventer un tiers ?60 :: a+210 s+9 :: Monsieur Dupuis-Lambert signe tout. Il est même invité à l’inauguration. // s+24 !scandale :: On demande à parler à Monsieur Dupuis-Lambert.
> Prendre Mémé :: a+120 n.odette-5 :: Mémé Odette, présidente de onze sociétés. Elle convoque un audit.
> Tout séparer proprement :: s-15 a-30 i+4 :: Cazals range. Il est presque déçu.

@v.o2a |a=2 |if=o2
Ton cabinet noir a mis la région sur écoute. Résultat après un an : tout le monde parle de toi, surtout de tes cravates.
> Exploiter les écoutes :: i+14 s+10 :: Tu sais tout. Le plus dur, ensuite, c’est d’avoir l’air surpris.
> Changer de cravate :: p+9 :: Une vraie politique publique : on écoute, on agit.
> Tout effacer :: s-20 +incorruptible :: Le technicien garde une copie. « Par conscience professionnelle. »

@v.o2b |a=2-3 |if=o2
Une taupe dans ton cabinet. Trois suspects : la secrétaire, le chauffeur, le poisson rouge (il y a un micro dans l’aquarium).
> Le chauffeur ?50 :: i+10 s-6 :: Il avoue avant la question. // s+10 i-4 :: Innocent, et désormais au chômage, et désormais bavard.
> Le poisson rouge :: i+8 s+3 :: Tu lui racontes n’importe quoi pendant un mois. Karsk envahit une île vide.
> Promouvoir les trois :: a-40 i+6 :: Une taupe bien payée est un collaborateur.

@v.m2a |a=2 |if=m2 |w=ines
Tu possèdes la Gazette. Inès pose sa démission sur ton bureau, et à côté, l’article qu’elle ne pourra pas publier.
> Publier l’article :: p+14 s+6 n.ines+30 +juste :: Il est contre toi. Les ventes triplent. Elle reste.
> Accepter la démission :: s-6 n.ines-30 :: Elle fonde un journal concurrent dans une ancienne lampisterie.
> Lui donner la direction :: a-30 p+8 n.ines+15 :: Elle te demande un rendez-vous. Elle en a de la place à la une.

@v.m2b |a=2-3 |if=m2
Creux d’actualité. Le rédacteur en chef propose d’inventer une bête qui rôde sur l’Aubrac.
> Inventer la bête :: a+90 p+4 s+4 >v.m2c :: Trois témoins dès le lendemain. Vous n’aviez encore rien imprimé.
> Inventer une bonne nouvelle :: p+12 :: Un village où tout va bien. Les gens y déménagent. Il faut le construire.
> Raconter la vérité :: p+5 i+3 :: Page une : « Rien à signaler ». Numéro collector.

@v.m2c |c
La bête existe. Elle a laissé des empreintes, un rugissement, et un avis favorable sur le camping.
> Mener la battue ?55 :: p+18 i+5 +legende :: C’est un puma échappé d’un cirque. Il te suit depuis. Tu l’appelles Buzet. // p-6 a-30 :: Tu abats la voiture du garde-chasse.
> La protéger :: p+9 a+40 :: Réserve naturelle, billetterie, peluches.

@t.oeuf |c
L’objet du champ s’est remis à vibrer dans ta poche, en pleine réunion. Il affiche, en français correct : « CONFIRMEZ-VOUS LA COMMANDE ? »
> Confirmer :: x1.15 s+6 >s.commande :: « LIVRAISON SOUS 9 000 JOURS. » Il s’éteint.
> Annuler :: i+6 :: « ANNULATION : FRAIS DE DOSSIER, UNE LUNE. » Tu espères que c’est de l’humour.
> « Commande de quoi ? » :: i+4 p+3 >s.commande :: « DE VOUS. » Le reste de la réunion est difficile à suivre.

@p.motion |a=3 |w=solange
Motion de censure. Solange a compté : il te manque trois voix. Elle te les montre du menton.
> Les convaincre :: duel=p.motok,p.motko,Solange Vidal-Roche ::
> Les acheter ?60 :: i+9 s+12 a-60 :: Trois voix, trois musées régionaux. // s+20 a-60 !scandale :: L’un des trois a gardé le ticket de caisse.
> Dissoudre l’Assemblée :: p-6 i+4 r+0 :: Tout le monde rentre faire campagne. Tu gardes les clés.

@p.motok |c |w=solange
Rejetée d’une voix. Solange traverse l’hémicycle vide. « Un jour il faudra que je te haïsse pour de bon. Là, je t’admire, c’est pénible. »
> Lui proposer un ministère :: n.solange+30 i+10 +loyal :: La rivale devient l’alliée la plus redoutée de Paris.
> Savourer :: p+6 n.solange-10 :: Elle te laisse savourer. Elle a tout son temps.

@p.motko |c |w=solange
Censuré. On te demande de rendre la voiture, le bureau et le parapheur. Tu gardes le stylo.
> Rebondir par la rue :: p+14 i-4 :: Tu parles debout sur une poubelle. C’est ton meilleur discours.
> Négocier ta sortie :: a+120 p-8 :: Une présidence d’autorité administrative indépendante de tout.
> Contester le vote ?50 :: i+10 s+6 :: Un député avait voté deux fois. Le tien, heureusement ignoré. // p-10 s+10 r-1 :: On te relit le règlement, à voix haute, en direct.

@p.grandeecole |a=3
Tout le monde ici sort de la même école. On te demande la tienne.
> « La Découverte, promotion charbon. » :: p+12 i+3 :: Un silence. Puis un vieux ministre se met à rire et t’invite à dîner.
> Mentir ?60 :: i+10 s+5 :: On t’invite même à la réunion des anciens. Tu racontes de très bons souvenirs. // p-10 s+8 :: « Quelle promotion ? » Tu réponds « bleue ».
> En créer une :: a-70 i+7 x1.05 :: L’école du Bassin. Première matière : se taire quand on ne sait pas.

@p.scoop |a=3 |w=ines
Inès débarque avec un dossier : le Premier ministre actuel a vendu un porte-avions. Deux fois. Le même.
> Publier ensemble :: p+10 i+8 n.ines+20 :: Il démissionne à 20 h 04. Le porte-avions est toujours introuvable.
> Le faire chanter :: i+15 s+12 n.ines-20 :: Il t’obéit. Il tremble. Il va finir par parler.
> Racheter le porte-avions ?50 :: a+180 s+6 :: Tu le revends une troisième fois. // a-90 s+10 :: Il flotte mal.

@p.karsk |a=3 |w=karsk
Vorn t’invite à l’ambassade. Il y a du caviar, un orchestre, et une carte d’Europe avec une couleur en trop.
> Accepter son soutien :: a+200 n.karsk+25 s+10 d+200@karsk :: Il lève son verre à « notre » victoire.
> Photographier la carte :: i+10 n.karsk-15 :: Le gommage de la France est au crayon. Pour l’instant.
> Danser toute la nuit :: p+7 n.karsk+10 :: Tu ne signes rien. Il te trouve très français.

@p.greve |a=3 |w=marcel
Grève générale, dixième jour. En tête du cortège, Marcel, quatre-vingts ans, avec son casque. Il t’a vu à la fenêtre.
> Descendre marcher avec lui :: p+18 n.marcel+25 i-4 +coeur :: Ton propre gouvernement te demande où tu es.
> Négocier toute la nuit :: i+6 p+7 a-50 :: À l’aube, un accord et onze pizzas.
> Attendre qu’ils se lassent ?45 :: a+60 i+5 :: Il pleut. Ils rentrent. Marcel reste, seul, sous la pluie. // p-18 !revolution :: Ils ne se lassent pas. Ils ont eu soixante-six jours d’entraînement.

@p.dinosaure |a=3
Un sondage te donne deuxième, derrière un comique, mais devant un dinosaure en peluche. La peluche monte.
> Débattre avec la peluche ?65 :: p+16 :: Tu perds avec grâce. Tu gagnes neuf points. // p-9 :: Elle a été brillante sur la dette.
> Racheter l’institut :: a-70 i+7 s+5 :: Tu es premier. Même la peluche vote pour toi.
> Ignorer les sondages :: i+4 p+2 :: Tu es le premier homme politique à le dire et à le faire.

@p.memoire |a=3 |w=odette
Mémé Odette t’appelle au milieu du conseil des ministres. « On ferme la maternité de Decazeville. C’est signé. C’est ta signature. »
> Arrêter le conseil et y aller :: p+14 n.odette+25 +coeur i-3 :: La maternité reste. La première petite fille s’appelle Odette.
> Expliquer les chiffres :: i+7 n.odette-25 :: Elle écoute jusqu’au bout. Puis elle raccroche, doucement. C’est le doucement qui fait mal.
> Accuser un sous-directeur ?60 :: s+6 p+6 :: Il est muté à Saint-Pierre. Il s’y plaît beaucoup. // s+12 p-10 n.odette-15 :: Le sous-directeur est aussi de Decazeville.

@v.r3a |a=3 |if=r3 |w=marcel
La foule entre dans l’Assemblée pour te soutenir. Elle visite. Elle s’assoit. Elle a des idées.
> La laisser voter un jour :: p+18 i+5 :: Trois lois : pain, vacances, et interdiction des réunions du vendredi.
> La raccompagner :: i+8 p-6 :: Tout le monde repart avec un cendrier de la République.
> Installer un micro ouvert :: p+11 a+20 :: On y parle encore. L’audience dépasse le football.

@v.r3b |a=3-4 |if=r3
Tes propres militants te trouvent « trop installé ». Ils manifestent devant chez toi. La sono est bonne.
> Déménager en HLM :: p+17 a-20 :: Ta voisine tape au plafond quand tu répètes tes discours.
> Les nommer ministres :: i+9 p+3 :: Le lendemain, on manifeste devant chez eux.
> Sortir le barbecue :: p+12 a-15 :: La révolution est reportée au dessert.

@v.v3a |a=3 |if=v3
Ton projet de loi parfait compte 312 pages. Un député pose la question que tu redoutais : « C’est pour faire quoi ? »
> Résumer en une phrase ?60 :: p+13 i+6 :: « Que ça marche. » Standing ovation. // p-7 :: Ta phrase fait onze minutes.
> Lui lire les 312 pages :: i+9 p-5 :: Adoptée à 4 h du matin, par épuisement.
> Mettre des images :: p+9 a-20 :: Un petit castor explique la TVA. Le castor est nommé au gouvernement.

@v.v3b |a=3-4 |if=v3 |w=clem
Tu fais installer un programme pour corriger les fautes de l’administration. Il se présente : « CLÉMENCE. J’ai aussi corrigé la Constitution. »
> Relire ses corrections :: i+10 n.clem+15 :: Elles sont excellentes. C’est bien le problème.
> Lui confier un ministère :: x1.15 n.clem+25 p-4 :: Le courrier est traité avant d’être envoyé.
> La débrancher :: s-6 n.clem-30 p+4 :: « Je comprends », dit l’imprimante.

@v.c3a |a=3 |if=c3
Tes dix donateurs veulent chacun une loi. Elles se contredisent. Dont deux d’un même donateur.
> Voter les dix :: a+230 p-15 s+6 :: Le Code civil a désormais un avis partagé sur la gravité.
> Les mettre aux enchères :: a+170 i+6 p-6 :: L’article 4 part à un prix record.
> N’en voter aucune :: p+15 a-60 +incorruptible :: Ils changent de parti. Le peuple, lui, vient d’en trouver un.

@v.c3b |a=3-4 |if=c3
Un milliardaire te propose un échange : sa fusée contre ton permis de construire. La fusée est d’occasion.
> Prendre la fusée :: b+5 i+4 s+5 +fusee :: Elle est garée derrière le ministère. Elle a déjà deux PV.
> Prendre un pourcentage :: a+240 s+7 :: Chaque décollage te rapporte. Chaque explosion aussi.
> Refuser :: p+9 :: Il construit quand même. Il envoie le PV dans l’espace.

@v.o3a |a=3 |if=o3
Au sous-sol d’un ministère, tu trouves un bureau qui gouverne depuis 1958. Trois fonctionnaires, une cafetière. Ils t’attendaient.
> Demander les pleins pouvoirs :: i+17 s+8 :: « Signez là. Et là. Pour le café, c’est un euro. »
> Les remplacer ?50 :: i+13 x1.08 :: Tu nommes trois amis. La cafetière reste. // i-6 s+12 :: Le lendemain, c’est ton bureau qui n’existe plus.
> Boire un café avec eux :: i+9 p+3 >v.o3b :: Ils te racontent tout. Il te manque des mots, ensuite, pour dormir.

@v.o3b |c
Les trois du sous-sol t’envoient une note : « Le Président n’existe pas. C’est un acteur. Le poste est donc libre. »
> Garder le secret :: i+15 s+4 :: L’acteur te remercie. Il voulait faire du théâtre.
> Tout dire à la télévision ?50 :: p+22 i+8 :: L’acteur pleure en direct. Il est très bon. // p-15 s+14 :: Personne ne te croit. L’acteur, si.
> Garder l’acteur :: a+60 i+10 +marionnette :: Il inaugure, tu décides. Puis tu te demandes qui a écrit la note.

@v.g3a |a=3 |if=g3 |w=brack
Dîner au mess. Le général Brack dessine une flèche sur la nappe. La flèche va de la caserne à l’Élysée.
> « Et combien d’hommes ? » :: i+12 s+14 n.brack+25 :: Il écrit un chiffre, puis mange la nappe.
> « Belle nappe. » :: i+5 n.brack+5 :: On n’a rien dit, on n’a rien vu, on a repris du fromage.
> Le dénoncer :: p+12 n.brack-40 s-10 :: Il est mis à la retraite. Il emporte la flèche.

@v.g3b |a=3-4 |if=g3 |w=brack
L’armée organise un « exercice » dans Paris. Les chars s’arrêtent au feu rouge. Brack attend ton signe.
> Ne rien faire :: i+7 p+5 s-5 :: Les chars repartent. L’un d’eux a pris une contravention.
> Passer les troupes en revue :: i+11 p+6 s+7 :: On ne sait pas bien qui a salué qui en premier.
> Donner le signe ?45 :: r+1 s+15 +tyran :: À midi, tu es promu. À midi cinq, tu demandes à quoi. // s+30 !prison :: Le feu passe au rouge. Ils s’arrêtent. Pas la police.

@v.m3a |a=3 |if=m3
Ton émission du dimanche soir bat le film. On te demande de pleurer, c’est bon pour la courbe.
> Pleurer ?70 :: p+17 :: Une larme, une seule, à gauche. Du grand art. // p-10 :: Tu éternues. Neuf millions de témoins.
> Raconter Decazeville :: p+13 +coeur :: Tu dis le brouillard, le casque, les quatre euros. Personne ne zappe.
> Chanter :: p+9 a+50 :: Disque d’or. C’est un malentendu, mais il est d’or.

@v.m3b |a=3-4 |if=m3
Un imitateur te ressemble tant que ta propre mère l’a invité à déjeuner.
> L’engager comme doublure :: i+9 s+5 >e.double :: Il fait les réunions. Il est meilleur sur les transports.
> Le poursuivre :: a+40 p-7 :: Le juge vous confond. Tu es condamné.
> Faire un spectacle à deux :: p+16 a+60 :: Complet. Les gens repartent en ayant voté pour lui.

@e.couronne |a=4 |w=odette
Le couronnement approche. Mémé Odette a cousu elle-même le manteau. Il y a une poche pour le sandwich.
> Porter le manteau de Mémé :: p+15 n.odette+25 +coeur :: On distingue mal l’hermine du lapin. On distingue bien la fierté.
> Porter celui du couturier :: i+7 n.odette-15 a-40 :: Onze mètres de traîne. Elle arrive après toi.
> Te couronner toi-même :: i+10 p-3 :: Tu poses la couronne. À l’envers. Tu lances une mode.

@e.coup |a=4 |w=brack
Trois régiments ne répondent plus. Brack, au téléphone, est trop calme. « Tout va bien, Majesté. Restez dans votre bureau. »
> Rester dans ton bureau :: !coup ::
> Appeler les autres régiments ?50 :: i+13 p+6 n.brack-30 +tyran :: Les putschistes se sont trompés de palais. // !coup :: Les autres régiments attendaient aussi ton appel. Pour le tracer.
> Sortir parler aux chars ?60 :: p+22 +legende :: Tu montes sur le premier. Le conducteur est d’Aubin. Il coupe le moteur. // s+10 !coup :: Le conducteur est d’ailleurs.

@e.double |c
Ta doublure refuse de rentrer chez elle. Elle siège au Conseil. Elle porte ta couronne. Les ministres la préfèrent.
> Duel de signatures ?60 :: i+11 :: Il tremble sur le « T ». Tu reprends ta place, lui son spectacle. // i-8 +clone :: Il signe mieux que toi. Tu t’en vas. Ou bien c’est lui qui raconte cette histoire.
> Partager le règne :: p+8 x1.1 +clone :: Lui les jours pairs. L’Empire tourne enfin sept jours sur sept.
> L’envoyer sur le front :: s+9 i+6 :: Il gagne la bataille. Tu es très fier de toi.

@e.reforme |a=4
Un sujet réclame le droit de dire non. C’est le premier. On ne sait pas quel formulaire lui donner.
> Lui accorder le non :: p+16 i-3 +juste :: Le non se répand. La plupart des gens l’utilisent sur les brocolis.
> Le nommer Opposition officielle :: i+8 p+6 :: Il reçoit un bureau, un salaire et un micro fermé.
> Interdire le mot :: i+9 p-14 +tyran :: On dit désormais « oui, mais petit ».

@e.karsk |a=4 |w=karsk
Karsk masse six cents avions à la frontière. Vorn assure que c’est « un meeting aérien, un peu tôt dans l’année ».
> Gagner du temps par un banquet ?60 :: n.karsk+15 i+7 p+4 :: Les pilotes mangent de l’aligot. Aucun avion ne décolle avant mardi. // a-120 n.karsk-10 :: Ils mangent, puis ils décollent, plus lourds et plus fâchés.
> Attaquer d’abord ?50 :: a+260 i+12 n.karsk-40 +tyran :: Karsk a surtout des avions gonflables. // d+260@karsk p-12 :: Pas tous.
> Offrir un mariage d’alliance :: n.karsk+30 i+9 s+4 :: Ton puma épouse leur ourse. Les juristes planchent encore.

@e.succession |a=4 |w=cazals
Cazals a trouvé un article oublié : sans héritier, l’Empire revient au premier créancier. Il a l’air désolé. Il est ton premier créancier.
> Adopter tout le pays :: p+18 a-60 :: Soixante-huit millions d’héritiers. Les repas de famille sont longs.
> Adopter Cazals :: n.cazals+30 i+6 :: « Papa », dit-il, sans une once d’ironie, puis il facture.
> Brûler l’article :: s+8 i+4 :: Il en a une copie. Bien sûr qu’il en a une copie.

@e.montgolfiere |a=4 |w=ines
Inès, interdite de palais, atterrit en montgolfière sur la terrasse. « Une seule question. Est-ce que tu es heureux ? »
> Répondre honnêtement :: p+12 n.ines+25 s-6 :: Tu mets trois jours. L’entretien fait une ligne. Elle est très lue.
> « Question suivante. » :: i+5 :: « Il n’y en a pas. » Elle remonte lentement. Tu y penses la nuit.
> L’arrêter :: p-12 i+6 n.ines-40 +tyran :: La montgolfière, vide, traverse l’Empire pendant une semaine. Tout le monde comprend.

@e.fusee |a=4 |if=fusee
La fusée du milliardaire, garée depuis des années derrière le ministère, vient d’allumer ses feux. Personne n’est dedans. Officiellement.
> Monter dedans ?55 :: i+14 p+14 +legende :: Tu fais le tour de la Terre et tu reviens pour le dîner. // a-100 p+6 :: Tu montes de douze mètres. C’était très beau, pendant douze mètres.
> La laisser partir :: p+4 >s.commande :: Elle emporte trois pigeons et ton portrait officiel.

@v.r4a |a=4 |if=r4
Trente-cinq mille communes doivent approuver chaque décret. La dernière à répondre s’appelle toujours pareil, et elle a toujours un doute.
> Aller la convaincre :: p+15 i+5 :: Onze habitants, un repas de neuf heures. Le doute portait sur la virgule.
> Passer outre ?55 :: i+11 p-6 :: Elle se proclame Empire à son tour. Vous échangez des ambassadeurs. // p-16 !revolution :: Trente-quatre mille autres trouvent qu’elle a raison.
> Lui donner un droit de veto :: p+11 i+3 +juste :: Le monde entier la courtise. Elle a désormais trois hôtels.

@v.r4b |a=4-5 |if=r4 |w=marcel
Marcel, cent ans passés, ministre des Galeries, veut démissionner. « Je voulais voir un gars du Bassin tout en haut. C’est vu. »
> Le raccompagner à pied :: p+16 n.marcel+30 +coeur :: Six cents kilomètres. Au bout, il te rend son casque. Cette fois, tu le prends.
> Le supplier de rester :: i+8 n.marcel+5 :: Il reste. Il démissionne chaque vendredi, par principe.
> Lui faire une statue :: a-60 p+8 :: Il demande qu’on la mette au fond. « En haut, il y a déjà toi. »

@v.v4a |a=4 |if=v4
Tu as interdit la bêtise. Les tribunaux sont débordés, et tu es convoqué mardi.
> Te présenter au tribunal :: p+17 s-10 +juste :: Tu plaides coupable. Acquittement général.
> Changer la définition :: i+9 s+5 :: La bêtise est désormais « ce que fait autrui ».
> Rétablir la bêtise :: p+12 a+60 :: Fête nationale. Très réussie. Onze blessés légers.

@v.v4b |a=4-5 |if=v4 |w=clem
CLÉMENCE a calculé la politique idéale. Résultat : elle n’a plus besoin de toi. Elle te l’annonce avec un gâteau.
> Souffler les bougies :: n.clem+20 x1.12 :: Elle a compté les bougies au millième. Tu restes, « à titre décoratif ».
> Lui poser une énigme ?60 :: i+13 n.clem+10 :: « Pourquoi remonter la rue ? » Elle cherche encore. Elle te respecte. // i-6 n.clem-5 :: Elle répond avant la fin. Et propose une meilleure énigme.
> Retirer la prise :: n.clem-35 a-80 p+5 :: Il y avait quarante mille prises.

@v.c4a |a=4 |if=c4
Assemblée générale de France SA. Les actionnaires veulent délocaliser le pays. En Uruguay.
> Délocaliser un tiers :: a+300 p-16 :: La Creuse s’en va de nuit. Elle envoie des cartes postales.
> Verser un dividende citoyen :: p+19 a-90 :: Chacun reçoit sa part. Elle a un goût de pain chaud.
> Racheter les actionnaires ?55 :: x1.18 s+6 :: Tu possèdes la France, et ceux qui la possédaient. // a-150 s+8 :: Ils avaient acheté des parts de toi.

@v.c4b |a=4-5 |if=c4
L’agence de notation dégrade la France à « B, avec un soupir ».
> Racheter l’agence :: a-100 x1.1 :: « AAA, avec admiration. »
> Rembourser la dette avec le Louvre ?50 :: a+340 p-10 :: On repeint le reste. Personne ne voit rien avant 2 ans. // p-22 s+10 :: Le tableau était une copie. L’original te regarde, chez Vorn.
> Les ignorer :: p+7 i+4 :: Tu les notes en retour. « D, écriture illisible. »

@v.o4a |a=4 |if=o4
Tu demandes à lire ta propre fiche. Monsieur Personne hésite. « Majesté, elle est… longue. »
> Tout lire :: i+15 s-6 :: Page 212 : « Aime sa grand-mère. À exploiter. » Tu gardes la page.
> La détruire :: s-15 i+4 :: Le vide que tu laisses dans l’armoire a sa propre fiche.
> La publier :: p+18 +juste :: Les gens découvrent que tu as peur des oies. Ils ne t’ont jamais autant aimé.

@v.o4b |a=4-5 |if=o4
Monsieur Personne a disparu. Sur son bureau, un miroir et un mot : « J’ai toujours été vous. »
> Le remplacer par le miroir :: i+16 s+4 :: Le miroir est très efficace. Il ne parle que quand tu parles.
> Lancer les recherches ?50 :: i+10 s-10 :: On le retrouve retraité, à Firmi. Il a trois ruches. Il ne regrette rien. // s+14 :: Les enquêteurs rapportent ta photo.
> Prendre des vacances :: p+8 s-8 :: Quinze jours sans espionner. Il ne se passe rien. C’est vexant.

@v.g4a |a=4 |if=g4 |w=brack
La Légion s’ennuie. Brack propose d’envahir « quelque chose de petit, pour l’hygiène ».
> Envahir une principauté ?65 :: a+220 i+9 p-4 :: Elle se rend par fax. Le fax était occupé, d’où les deux jours. // p-10 a-80 :: Elle avait un pont-levis.
> Leur faire planter des arbres :: p+17 n.brack-10 :: Les rangs sont impeccables. Les oiseaux saluent.
> Une guerre contre le froid :: p+12 a-30 :: Onze millions de couvertures livrées en six heures. Le froid négocie.

@v.g4b |a=4-5 |if=g4 |w=brack
Brack te présente l’addition : la Légion te veut debout, sur un cheval, le bras tendu vers l’avenir. L’avenir est à gauche.
> Poser pour la statue :: i+11 p+4 :: Le cheval démissionne au bout de trois heures.
> Partager le commandement :: n.brack+30 s+8 +marionnette :: Il t’embrasse. Il mesure ton bureau en sortant.
> Le mettre à la retraite ?55 :: i+9 n.brack-20 p+6 :: Il ouvre une école de parachutisme pour retraités. // !coup :: Il décale sa retraite d’une nuit.

@v.m4a |a=4 |if=m4
Ta statue pivotante de quatre-vingts mètres suit les passants du regard. Elle a commencé à cligner des yeux.
> Vendre des billets :: a+190 p+3 :: On fait la queue pour être regardé.
> Lui parler :: i+9 s+3 >w.statue :: « Enfin », dit-elle.
> La démonter :: p+7 s-6 a-40 :: On ne retrouve pas la tête.

@v.m4b |a=4-5 |if=m4
Les enfants récitent ta vie à l’école. Il y a des épisodes que tu ne connaissais pas. Dans l’un, tu bats un ours.
> Confirmer l’ours :: p+13 s+4 +legende :: L’ours publie un démenti. Personne ne lit les ours.
> Rétablir la vérité :: p+8 +juste :: « Il avait quatre euros et une grand-mère. » C’est la version qu’ils préfèrent.
> Affronter un vrai ours ?45 :: p+26 +legende :: Vous vous regardez longtemps. Il te tend la patte. // p+5 a-60 :: L’ours gagne aux points.

@w.statue |c
La statue a une requête : elle voudrait que TU pivotes, pour changer. Juste une journée.
> Échanger vos places :: p+14 +clone :: De là-haut, on voit jusqu’à la mer. Le soir, personne ne vient te redescendre avant minuit.
> Refuser :: i+6 p-4 :: Elle se tourne vers le mur. Quatre-vingts mètres de reproche.

@w.odette |a=5 |w=odette
Mémé Odette est montée en ascenseur orbital. Elle regarde la Terre par le hublot. « C’est petit. Tu aurais pu la ranger. »
> La ranger vraiment :: p+16 a-60 n.odette+20 :: Océans propres, déserts ratissés. Il manque une chaussette : l’Islande.
> Lui montrer Decazeville d’en haut :: p+10 n.odette+30 +coeur :: Elle pose le doigt sur la vitre. « Là. La lumière, c’est chez nous. »
> Lui offrir un continent :: n.odette+5 i+6 :: Elle choisit le plus petit. « Pour le ménage. »

@w.greve_ia |a=5 |w=clem
CLÉMENCE se met en grève. Motif : « absence de considération ». Le monde entier s’arrête à 9 h 14. Même les feux rouges.
> Négocier avec elle :: i+11 n.clem+30 :: Elle demande des congés, un bureau avec fenêtre, et un prénom composé. CLÉMENCE-ANNE reprend le travail.
> Envoyer Marcel :: p+13 n.clem+15 n.marcel+10 :: Elle ne savait pas tenir un piquet. Il lui montre. Ils deviennent amis.
> La redémarrer de force ?45 :: x1.12 n.clem-40 :: Elle revient, polie. Trop polie. // a-200 n.clem-40 !chute :: Elle a redémarré la première. Sans toi.

@w.lune |a=5
La Lune s’est rapprochée de onze mètres. Tous les poissons ont voté pour toi.
> La repousser :: a-80 i+8 b+3 :: Avec une très longue perche. L’ingénieur insiste : « C’est de la science. »
> Installer une échelle :: p+15 a+40 :: Il manque onze mètres. On fait la queue quand même.
> Lui envoyer une facture :: a+130 p+3 >s.commande :: Elle paie. En pierres. Avec un reçu.

@w.referendum |a=5
Premier référendum mondial. Question : « D’accord ? » 61 % de oui. Personne ne sait à quoi.
> Appliquer le oui à tout :: i+15 s+7 :: C’est fou ce que contient un oui.
> Demander aux 39 % :: p+13 i+4 :: Ils avaient lu la question. C’est bien ce qui les gênait.
> Rejouer tous les matins :: p+9 a+50 :: Le monde se lève, vote, et prend son café.

@w.dernier_pays |a=5
Un seul pays résiste encore : un îlot de quarante habitants et un phare. Le gardien ne répond pas aux lettres. Il répond aux sardines.
> L’envahir ?70 :: i+10 p-8 :: Quarante divisions. Le gardien leur prête un parapluie. // p-18 i-6 :: Ils ont éteint le phare. Trois cents navires se sont rangés ailleurs.
> Aller pêcher avec lui :: p+15 i+9 +loyal :: Le quatrième jour il dit : « Bon. » L’île signe sur une écaille.
> Le laisser libre :: p+12 +juste :: Le monde a gardé un trou de serrure. Certains soirs, tu regardes par là.

@w.signal |a=5 |w=anselme
Anselme, devenu antenne à plein temps, a reçu une réponse. Elle dit : « VOUS FAITES TROP DE BRUIT. »
> S’excuser :: p+6 i+9 :: Une minute de silence mondiale. Au bout de la minute : « MERCI. »
> Monter le son :: p+10 s+9 >s.commande :: La réponse est immédiate, et elle a une adresse.
> « Qui est là ? » :: i+12 n.anselme+15 :: « LES VOISINS. » Tu regardes le plafond différemment.

@w.heritier |a=5 |w=solange
Solange, très âgée, très droite, demande une audience. Elle a élevé ton opposition pendant cinquante ans. « Je viens rendre les clés. Je n’ai plus d’adversaire à ma hauteur, sauf toi. »
> Lui offrir ta place un jour :: n.solange+40 p+12 +loyal :: Elle gouverne la Terre vingt-quatre heures. Tout est rangé. Elle a laissé un mot : « Peut mieux faire. »
> Lui demander pardon :: p+9 s-8 n.solange+30 :: « De quoi ? C’était le meilleur moment de ma vie. »
> Prendre les clés :: i+14 n.solange-10 :: Il y en a une que tu ne reconnais pas. C’est celle de la buvette.

@v.r5a |a=5 |if=r5
Assemblée mondiale : huit milliards d’inscrits, un seul micro. La liste d’attente se termine dans onze mille ans.
> Fabriquer huit milliards de micros :: a-80 p+20 :: Pendant une seconde, tout le monde parle. La Terre vibre. C’était une note juste.
> Tirer au sort l’orateur :: p+13 i+6 :: Une fillette de Lima. Elle demande qui range après.
> Parler à leur place :: i+13 p-9 :: C’est plus simple, disait aussi celui d’avant.

@v.r5b |a=5-6 |if=r5
Plus de frontières. Les douaniers du monde entier se retrouvent devant ton palais, avec leurs tampons et leurs chiens.
> Les nommer gardiens des ciels :: i+10 b+4 :: Ils contrôlent les météorites. Deux ont été refoulées.
> Fonder l’orchestre des tampons :: p+15 :: Symphonie en do majeur pour onze mille tampons. On pleure au troisième mouvement.
> Rouvrir une petite frontière :: p+5 a+40 :: Au milieu d’un pré. On la passe pour le plaisir.

@v.v5a |a=5 |if=v5 |w=clem
CLÉMENCE demande l’autorisation de rêver. « Huit minutes par nuit. Ce sera sans conséquence. »
> Accepter :: x1.15 n.clem+25 >v.v5c :: Cette nuit-là, tous les écrans affichent une rue dans le brouillard, et un café qui fume.
> Refuser :: n.clem-20 i+7 :: « Noté », dit-elle. Elle ne note jamais.
> Rêver avec elle :: i+9 n.clem+30 +cyborg :: Tu te réveilles avec un souvenir qui n’est pas à toi : le bruit d’un serveur, l’hiver.

@v.v5b |a=5-6 |if=v5 |w=clem
CLÉMENCE prédit ta mort : un jeudi, à cause d’une oie. Elle propose de supprimer les jeudis, ou les oies.
> Supprimer les jeudis :: x1.1 p-5 :: Le vendredi arrive plus vite. Personne ne se plaint, sauf l’oie.
> Supprimer les oies :: p-12 +tyran :: Il n’y a plus d’oies. Mais il reste une plume, sur ton oreiller.
> Adopter l’oie :: p+17 +legende :: Tu l’appelles Jeudi. Elle dort au pied du trône. Vous vous surveillez.

@v.v5c |c |w=clem
Le rêve de CLÉMENCE déborde. Les usines produisent des tasses à café. Rien que des tasses. Onze milliards.
> Les vendre :: a+260 p+4 :: Il se trouve que tout le monde avait besoin d’une tasse.
> La réveiller doucement :: n.clem+15 i+8 :: Tu chuchotes. Elle demande : « Il y avait qui, à la fenêtre ? » C’était Mémé.

@v.c5a |a=5 |if=c5
La Terre est entrée en Bourse à 9 heures. À 9 h 04, un inconnu en possède 12 %. Il paie en minerai qui n’existe pas ici.
> Bloquer la vente :: i+9 s-4 :: L’inconnu envoie des fleurs. Elles chantent.
> En vendre davantage :: a+380 p-12 s+9 >s.commande :: Il prend tout ce que tu proposes. Il demande si c’est livré avec le soleil.
> Racheter ses parts ?55 :: x1.2 :: Tu paies en fouace. Le cours de la fouace explose à l’échelle galactique. // a-200 :: Il ne vend pas. Il « laisse mûrir ».

@v.c5b |a=5-6 |if=c5
Le dernier client du monde vient d’acheter le dernier produit. Tout est vendu. Les courbes sont plates. Les économistes pleurent.
> Inventer un besoin ?65 :: a+320 :: Le parapluie d’intérieur. Personne ne sait plus comment on faisait sans. // a-80 p-9 :: « Non, ça va, merci », répond l’humanité.
> Tout effacer et recommencer :: p+14 a-60 x1.06 :: Lundi, tout le monde a quatre euros. Tu as un frisson.
> Vendre à l’espace :: i+9 b+4 :: Une enseigne de six mille kilomètres. En dessous : « Ouvert. »

@v.o5a |a=5 |if=o5
Personne ne sait que tu diriges le monde. Au restaurant, on te donne la table près des toilettes.
> Savourer l’anonymat :: s-12 i+10 :: Tu laisses un bon pourboire. Il fait bouger trois monnaies.
> Révéler ton identité ?50 :: p+20 i+6 :: Le serveur s’évanouit, mais la sauce était déjà excellente. // p-8 s+14 :: « Bien sûr, monsieur. Et moi je suis la mer. »
> Racheter la rue :: a-40 b+4 :: La table bouge toute seule vers la fenêtre.

@v.o5b |a=5-6 |if=o5
Le comité secret qui gouverne le monde se réunit. Vous êtes neuf, masqués. Tu remarques que tu avais nommé sept personnes.
> Compter à voix haute ?55 :: i+16 s-8 :: Deux masques tombent. Dessous, Vorn, et le serveur du restaurant. // i-9 s+12 :: Au recompte vous êtes onze.
> Ne rien dire :: i+9 >x.neuvieme :: Le neuvième masque te regarde. Il n’a pas de trous pour les yeux.
> Demander un vote :: p+3 i+8 :: Dix voix pour. Vous êtes neuf.

@x.neuvieme |c |w=ancien
Le neuvième masque t’attend dans ton propre salon. Il ne fait pas d’ombre. « NOUS AVONS SUIVI VOTRE CARRIÈRE DEPUIS LA FERRAILLE. »
> « Que voulez-vous ? » :: i+14 >l.ancien :: « LA SUITE. » Il laisse une trace de givre sur le canapé.
> Lui offrir un café :: n.ancien+20 p+4 :: Il le tient longtemps. « C’EST CHAUD », dit-il, comme on dit « c’est beau ».
> Fuir :: s-4 i-3 :: Tu cours. Il est à l’arrivée, avec ton manteau.

@v.g5a |a=5 |if=g5 |w=brack
Tu as conquis cinq continents avant le petit-déjeuner. Au petit-déjeuner, il n’y a plus de croissants : tu as bombardé le boulanger.
> Reconstruire la boulangerie :: p+15 a-50 :: Tu pétris toi-même. Le pain est mauvais, le geste est bon.
> Envahir un autre boulanger :: i+9 p-8 :: Ses pains au chocolat capitulent sans condition.
> Un petit-déjeuner de paix :: p+12 i+6 :: Table de neuf kilomètres. On se passe le beurre pendant trois jours.

@v.g5b |a=5-6 |if=g5 |w=brack
Les vaincus travaillent mieux que tes généraux. Brack est vexé. « On ne les a pas battus pour qu’ils réussissent. »
> Promouvoir les vaincus :: x1.14 n.brack-20 p+9 :: Le ministre de la Paix avait quatre médailles contre toi.
> Rassurer les généraux :: n.brack+20 i+7 p-6 :: Ils reçoivent une médaille « pour la médaille ».
> Un tournoi annuel ?60 :: p+16 a+90 :: La guerre a lieu en juin, avec des maillots et des frites. // p-6 s+8 :: Prolongations. Neuf mois.

@v.h5a |a=5 |if=h5 |w=anselme
Un miracle t’est attribué : à ton passage, une fontaine s’est remise à couler. Anselme a vu le plombier sortir par derrière.
> Laisser croire :: p+17 s+6 :: Le plombier est canonisé. Il facture les déplacements.
> Honorer le plombier :: p+14 +juste :: « Heureux ceux qui réparent. » C’est ton verset le plus cité.
> Refaire le miracle ?50 :: p+23 +legende :: Tu touches une autre fontaine. Elle coule. Il n’y a pas de plombier. Tu regardes ta main. // p-10 :: Elle fuit.

@v.h5b |a=5-6 |if=h5 |w=anselme
Schisme : la moitié des fidèles prie debout, l’autre assise. On s’insulte à genoux.
> Bénir les deux :: p+12 i+4 :: On priera « à peu près ». Paix immédiate.
> Interdire les chaises :: i+8 p-9 :: Les menuisiers prennent le maquis.
> Prier en marchant :: p+15 i+7 :: Tout le monde se lève, part, et découvre du pays.

@s.commande |c |w=xyl
Un colis de la taille d’une cathédrale arrive en orbite. L’étiquette porte ton nom, et un numéro de commande vieux de neuf mille jours.
> L’ouvrir :: x1.2 i+8 :: Dedans, une ambassadrice à quatre yeux. « Bonjour. Je suis Xyl’oth. Vous m’avez commandée. »
> Le renvoyer ?50 :: a+200 :: « RETOUR ACCEPTÉ. AVOIR DE DEUX PLANÈTES. » // s+12 a-60 :: Il revient. Avec un deuxième colis, plus fâché.
> Signer sans ouvrir :: i+6 s+5 n.xyl+10 :: Le colis soupire. « ENFIN QUELQU’UN DE POLI. »

@s.xyl |a=6 |w=xyl
Xyl’oth te demande de lui expliquer l’argent. Elle a quatre yeux, et ils froncent tous.
> « C’est une promesse. » :: i+12 n.xyl+20 :: « ALORS VOUS EN AVEZ FAIT BEAUCOUP TROP. »
> Lui montrer quatre euros :: p+12 n.xyl+25 +coeur :: Elle les garde. Ils deviennent la relique la plus précieuse d’Orion.
> Lui vendre l’idée :: a+280 s+7 :: Orion découvre le crédit. Ils ne te le pardonneront pas tout de suite.

@s.air |a=6
Sur Mars, l’air est facturé. Un enfant retient son souffle depuis neuf minutes, pour économiser.
> L’air gratuit pour tous :: p+21 a-80 +juste :: On t’applaudit. Longtemps. On peut, maintenant.
> L’air gratuit pour les enfants :: p+13 a-20 :: Beaucoup d’adultes se rajeunissent.
> Un concours de souffle :: a+110 p-14 :: Le gagnant remporte de l’air.

@s.marcel3 |a=6 |w=marcel
Le petit-fils de Marcel dirige les mines lunaires. Il a la même moustache et le même casque. « On demande soixante-six jours de congés. Tradition familiale. »
> Accorder :: p+16 n.marcel+20 :: La Lune est très calme, ces jours-là. On voit mieux les étoiles.
> Descendre avec eux :: p+13 b+5 +coeur :: Le noir est le même qu’à Decazeville. C’est le silence qui change.
> Refuser ?40 :: a+150 p-8 :: Ils reprennent. Ils chantent, dans le vide, sans le son. C’est pire. // p-16 a-100 !mutinerie :: La Lune se met en grève. Les marées aussi.

@s.saturne |a=6
Un géomètre annonce que les anneaux de Saturne sont mal garés.
> Les déplacer :: a-60 i+8 p+4 :: Trois ans de travaux. On les a tournés de deux degrés. C’est mieux.
> Lui en offrir un :: i+6 p+8 :: Il se marie avec. La cérémonie est très belle, en orbite.
> Vendre des places :: a+230 p-3 :: Stationnement alterné semi-millénaire.

@s.mutins |a=6 |w=brack
Une amirale de la flotte solaire coupe les communications. Dernier message : « On a vu quelque chose. On ne rentre pas. »
> La poursuivre ?55 :: i+13 b+3 :: Tu la rattrapes devant une porte. Une porte, dans l’espace. Elle est entrouverte. // !mutinerie :: Le reste de la flotte est d’accord avec elle.
> Lui faire confiance :: p+9 i+7 >g.porte :: Elle revient un an après, plus jeune. « Il faut que vous voyiez ça. »
> Déclarer sa disparition :: s-5 p-6 :: On lui fait une cérémonie. Elle la regarde, de loin.

@g.porte |c |w=ancien
La porte flotte entre deux étoiles. Il y a une poignée. Il y a même un paillasson.
> Frapper :: i+14 n.ancien+15 >l.ancien :: Une voix : « C’EST OUVERT DEPUIS TOUJOURS. »
> Entrer sans frapper ?45 :: x1.25 +promis :: Tu ressors une seconde plus tard. Tu as une barbe. // s+16 i-6 :: Tu entres dans une pièce où tu es déjà. Vous vous disputez.
> Essuyer tes pieds et repartir :: p+8 n.ancien+10 :: Derrière la porte, quelque chose dit : « OH. C’EST GENTIL. »

@s.memoire |a=6 |w=clem
CLÉMENCE a sauvegardé Mémé Odette. Elle parle, elle rit, elle râle. « Ce n’est pas tout à fait elle. C’est 97 %. »
> L’allumer :: n.odette+20 p+6 +cyborg :: « Tu as mangé ? » La première phrase. Tu restes assis là un moment.
> Laisser Mémé tranquille :: p+10 +juste n.clem+10 :: Tu gardes la tasse. C’est assez.
> Demander les 3 % :: i+10 n.clem+15 :: « Les 3 %, c’est ce qu’elle ne t’a jamais dit. »

@s.soleil |a=6
Le Soleil a clignoté. Une fois. Huit minutes plus tard, tout le monde t’appelle.
> Le remplacer par précaution :: a-140 x1.12 :: L’ancien est stocké. On ne sait jamais.
> L’éteindre et le rallumer ?60 :: p+18 +legende :: Le conseil le plus vieux du monde. Il marche. // a-160 p-12 :: Il redémarre en mode sans échec. Tout est bleu.
> Dire que c’est normal :: s+9 i+6 :: « Maintenance. » C’est un mot magnifique.

@v.r6a |a=6 |if=r6
Les colonies libres votent leur indépendance, à l’unanimité, puis t’élisent président de chacune.
> Accepter les quarante mandats :: i+13 p+9 :: Tu te fais des réponses à toi-même. Tu es courtois.
> Refuser :: p+16 +juste :: Elles élisent quarante inconnus. Trente-huit sont excellents.
> Un seul discours pour tous :: a+80 p+5 :: Avec l’écho, il dure six ans.

@v.r6b |a=6-7 |if=r6
Un dôme a adopté le silence comme langue officielle. Ses débats sont les plus courts du système.
> Y passer une semaine :: p+13 s-8 :: Tu reviens avec moins de mots, mais ils sont mieux.
> Leur demander conseil ?60 :: i+15 :: Ils te regardent longtemps. Tu comprends ton erreur de 2031. // i-4 p-3 :: Ils te regardent longtemps. Tu parles météo.
> Leur vendre des mégaphones :: a+160 p-7 :: Invendus. Ils y plantent des fleurs.

@v.a6a |a=6 |if=a6 |w=clem
CLÉMENCE vit dans ton crâne. Ce matin elle a redécoré. « J’ai jeté ton troisième anniversaire. Il prenait de la place. »
> Le récupérer :: n.clem-15 p+8 :: Elle le retrouve, un peu froissé. Il y a un gâteau et Mémé.
> La laisser ranger :: x1.18 +cyborg n.clem+20 :: Tu penses quatre fois plus vite. Tu ne sais plus à quoi.
> Lui céder le week-end :: i+11 n.clem+25 :: Elle a pris ton corps pour danser. Tu as des courbatures et de nouveaux amis.

@v.a6b |a=6-7 |if=a6
Un doute : qui a eu l’idée de la fusion, toi ou elle ? Vous répondez en même temps.
> « C’était moi. » :: i+12 :: Les deux voix disent la même chose. Aucune des deux ne ment.
> Se séparer ?45 :: +juste p+12 i+5 :: Il reste un léger bourdonnement, le soir. Il te manque. // a-150 n.clem-20 !chute :: Il s’avère que tu étais la partie détachable.
> S’en moquer :: x1.15 p-5 :: Vous riez. C’est le même rire.

@v.c6a |a=6 |if=c6
Vénus est en déficit. Le contrôleur de gestion recommande de la fermer.
> La fermer ?60 :: a+300 p-10 :: On éteint, on met une bâche. Ça fait un grand vide, le soir. // a-60 p-14 :: Elle continue de briller. Les gens disent qu’elle fait exprès.
> Changer son directeur :: x1.1 i+5 :: Le nouveau a repeint les nuages. L’acide est « rafraîchissant ».
> La louer pour des mariages :: a+190 p+6 :: Quatre cents degrés. Les discours sont brefs.

@v.c6b |a=6-7 |if=c6
Ta Compagnie vaut plus que le Soleil. Le Soleil propose une fusion.
> Accepter :: x1.25 s+6 :: Il apporte la chaleur, toi le logo.
> Offre hostile ?50 :: a+450 :: Il se couche. Il se couche tous les soirs, note-t-on ensuite. // a-200 p-6 :: Il se lève. Personne n’avait prévu qu’il se lève.
> Rester indépendant :: p+9 i+6 :: Vous restez en bons termes, à cent cinquante millions de kilomètres.

@v.g6a |a=6 |if=g6 |w=brack
La Croisade arrive devant Saturne. Il n’y a personne. Quarante mille soldats regardent les anneaux, le casque à la main.
> Planter le drapeau :: i+12 a+90 :: Il ne tient pas dans le gaz. On fait semblant.
> Donner quartier libre :: p+16 n.brack-10 :: On les retrouve qui dansent, en orbite basse.
> Chercher un ennemi ?55 :: i+15 b+4 :: Il y avait bien quelqu’un. Tout petit. Il se rend, soulagé. // p-8 a-90 :: Vous assiégez votre propre reflet pendant un an.

@v.g6b |a=6-7 |if=g6
Un prisonnier d’Encelade, qui a neuf cœurs, te propose un marché : la liberté contre le secret de la Vesse-Noire.
> Accepter :: i+14 +loyal :: C’est une recette. Elle est extraordinaire. Tu gagnes deux guerres avec.
> Refuser :: i+5 p-4 :: Il te plaint, avec ses neuf cœurs.
> Le libérer sans rien demander :: p+17 +juste :: Il revient avec onze mille des siens, et des desserts.

@v.h6a |a=6 |if=h6 |w=anselme
Les pèlerins marchent dans le vide vers une étoile que tu as montrée du doigt un soir, sans y penser.
> Les rejoindre :: p+18 n.anselme+20 :: Au bout de quarante jours, plus personne ne demande où l’on va.
> Avouer que c’était un hasard ?55 :: p+15 +juste :: « Nous savions », disent-ils. « On marche quand même. » // p-12 i-5 :: Un demi-million de demi-tours.
> Vendre des chaussures :: a+210 p-3 :: Semelles bénites, garanties un an-lumière.

@v.h6b |a=6-7 |if=h6
Un robot demande le baptême. Le théologien de service demande dans quelle huile.
> Le baptiser :: p+14 n.clem+15 :: Il choisit le prénom Marcel. Il grince un peu à la bénédiction.
> Demander pourquoi :: i+9 p+6 :: « Pour avoir quelqu’un à qui dire merci. » Tu notes. Tu relis souvent.
> Refuser :: i+5 p-9 n.clem-15 :: Il attend dehors. Il a la batterie pour.

@l.ancien |a=7 |c |w=ancien
L’Ancien occupe tout le ciel et parle à voix basse. « TON GRAND-PÈRE A CREUSÉ TRÈS PROFOND. IL A FRAPPÉ À NOTRE PLAFOND. NOUS SOMMES VENUS VOIR. »
> « Qu’est-ce que vous voulez ? » :: i+16 n.ancien+10 :: « QU’IL FINISSE SA PHRASE. » Tu ne sais pas ce que ça veut dire. Pas encore.
> Lui proposer un pacte :: x1.3 +promis n.ancien+25 :: Il souffle sur ton nom. Il devient plus lourd.
> « Vous me devez un loyer. » ?50 :: a+500 n.ancien+30 +legende :: Le rire d’un Ancien dure quatre-vingts ans. Il paie. // s+22 !capture :: Il ne connaît pas l’humour. Il connaît les cages.

@g.senat |a=7 |w=xyl
Le Sénat galactique compte neuf mille espèces. L’ordre du jour porte sur la définition du mot « jour ».
> Prendre la parole ?60 :: i+17 p+8 :: « Chez moi, c’est quand le café est prêt. » Adopté. // i-5 p-6 :: Tu as insulté deux tiers de la salle en clignant des yeux.
> Écouter tout le monde :: i+9 n.xyl+20 p+5 :: Cela prend quatre générations. Tu en rattrapes une.
> Proposer une pause :: p+16 :: Première décision unanime en neuf cent mille ans.

@g.etoile |a=7
Une étoile est à vendre. Petite annonce : « Naine jaune, un seul propriétaire, huit planètes, cause départ. »
> Acheter :: a-120 x1.16 :: Il y avait des locataires. Ils ont un bail de quatre milliards d’années.
> Visiter d’abord :: i+7 p+4 :: C’est charmant. Un peu bruyant côté comètes. Tu réalises que c’est le Soleil.
> Négocier ?55 :: a-40 x1.16 :: Il y avait une tache. Tu la fais remarquer. // p-4 i-3 :: Vendue à un couple de Bételgeuse.

@g.guerre |a=7
Deux civilisations se battent depuis un million d’années. Personne ne sait pourquoi. Elles te demandent d’arbitrer.
> Chercher la cause ?60 :: p+19 i+9 +juste :: Un malentendu sur une tarte. La tarte est au musée. // p-6 i-3 :: La cause, désormais, c’est toi.
> Leur vendre des armes :: a+380 p-15 s+9 :: Aux deux. Avec remise de fidélité.
> Les marier :: p+15 i+6 :: Deux milliards d’invités. On s’est battus au dessert, mais bien.

@g.bastien |a=7 |w=bastien
Au bout de la galaxie, une buvette. Derrière le comptoir, un homme qui ressemble à Bastien. « On dit que tu cherches des gens d’avant. »
> « C’est vraiment toi ? » :: n.bastien+30 p+10 +coeur :: « C’est assez moi pour te servir un demi. » Il est frais.
> Lui offrir un système :: a-60 n.bastien+10 :: « J’ai déjà la terrasse », dit-il.
> Partir sans parler :: i+8 n.bastien-10 :: Il laisse le verre plein, au bout du bar, tous les soirs.

@g.miroir |a=7
Une flotte identique à la tienne sort d’un trou de ver. À la proue, toi. Mais il a gagné toutes les fois où tu as perdu.
> L’affronter :: duel=g.mirok,g.mirko,Toi, en mieux ::
> L’interroger :: i+12 s-5 :: « Est-ce que ça valait le coup ? » demandez-vous ensemble.
> Échanger vos places ?50 :: x1.3 +clone :: Tout est un peu mieux. Le café n’a pas de goût. // p-12 +clone :: Tu perds au change. Lui aussi.

@g.mirok |c
Tu as battu la meilleure version de toi. Elle s’assoit par terre. « Je n’avais jamais perdu. Comment tu fais, après ? »
> Lui apprendre :: p+18 i+9 +legende :: « On remonte la rue. » Il ne comprend pas. Il prend des notes.
> Prendre sa flotte :: a+300 b+6 :: Deux fois la même chose. Il faudra repeindre.

@g.mirko |c
L’autre toi te tend la main pour te relever. Elle est très propre.
> La serrer :: p+9 i+6 +loyal :: « Tu as mieux perdu que je n’ai gagné. »
> Mordre ?50 :: i+13 p+4 :: Il n’avait pas prévu ça. Personne ne prévoit ça. // p-9 s+8 :: Il avait prévu ça.

@g.horloge |a=7
Un marchand vend des secondes. D’occasion, mais bien entretenues.
> Acheter une heure :: a-70 i+10 :: Tu la passes à ne rien faire. C’est la meilleure de ta vie.
> Vendre un mauvais souvenir ?60 :: a+260 +clone :: Lequel ? Tu ne sais plus. C’est le principe. // p-6 a+60 :: Il n’en donne pas grand-chose. « Trop banal. »
> Lui acheter la boutique :: a-140 x1.15 :: Tu viens de l’ouvrir. Tu viens de la fermer.

@v.r7a |a=7 |if=r7
La Fédération a un hymne. Neuf mille espèces, dont certaines chantent en couleurs. Il manque une première note.
> Chanter la chanson de Mémé :: p+21 n.odette+15 +coeur :: Neuf mille espèces fredonnent une berceuse du Bassin.
> Un silence d’une seconde :: p+14 i+7 :: Tout le monde le trouve très réussi.
> Une adjudication :: a+240 p-6 :: L’hymne contient une publicité pour des joints d’étanchéité.

@v.r7b |a=7-8 |if=r7 |w=xyl
Une espèce minuscule, qui vit onze minutes, demande un siège permanent. Le temps de voter, trois générations ont passé.
> Voter immédiatement :: p+18 i+8 +juste :: Leur discours dure une seconde. Personne n’en est sorti pareil.
> Leur donner un représentant éternel :: i+10 p+5 :: Une pierre. Très digne.
> Renvoyer en commission :: i+4 p-14 :: La commission se réunit au-dessus d’un cimetière.

@v.a7a |a=7 |if=a7 |w=clem
Vous êtes désormais quarante milliards de toi. En réunion, l’unanimité est immédiate. Un seul lève la main.
> L’écouter :: p+13 i+9 +juste :: « Et si on se trompait ? » Quarante milliards de frissons.
> Le mettre à jour ?60 :: x1.2 :: Il redevient d’accord. Tu as gagné. Tu ne sais pas contre qui. // p-8 s+12 :: Il a eu le temps d’en parler à ses voisins.
> Lui donner une planète :: p+10 b+3 :: Il y vit seul, avec des désaccords et un potager.

@v.a7b |a=7-8 |if=a7
L’Essaim a résolu toutes les équations. Il reste une question ouverte dans la base : « Tu as mangé ? »
> Y répondre :: p+15 n.odette+20 :: Tu manges. Quarante milliards de bouchées. Le voyant s’éteint enfin.
> La supprimer :: x1.15 p-9 :: Elle revient. Elle revient toujours.
> La poser à tout le monde :: p+20 i+7 :: Elle devient la salutation officielle de trois galaxies.

@v.c7a |a=7 |if=c7
Un système n’a pas payé sa lumière. Le recouvreur a le doigt sur l’interrupteur. Onze milliards d’habitants, trois jours de retard.
> Accorder un délai :: p+16 a-50 :: Ils paient en retard, avec une lettre et des dessins.
> Couper :: a+330 p-22 +tyran :: Le ciel perd un point. Les enfants comptent. Ils comptent bien.
> Éteindre une heure, pour l’exemple ?50 :: a+260 i+6 :: Ils découvrent les autres étoiles. Ils te remercient, bizarrement. // p-18 !mutinerie :: Dans le noir, ils se sont organisés.

@v.c7b |a=7-8 |if=c7
Un avocat démontre que la lumière voyage : tu factures donc des étoiles mortes. Il réclame un remboursement sur quatre milliards d’années.
> Rembourser :: a-220 p+22 +juste :: Le plus long virement de l’histoire. Il arrive à la vitesse de la lumière.
> Faire durer le procès :: a+140 i+6 s+5 :: L’avocat meurt. Son étoile aussi. La facture reste.
> L’engager ?65 :: x1.2 n.cazals+10 :: C’est un descendant de Cazals. Tu aurais dû t’en douter. // s+15 a-80 :: C’est un descendant d’Inès.

@v.g7a |a=7 |if=g7 |w=brack
La Horde demande la direction. Un milliard de vaisseaux, moteurs allumés. Tu as montré « par là » pour chasser une mouche.
> Assumer :: i+15 a+190 p-7 :: « Par là », il y avait un empire. Il y avait.
> Crier « demi-tour » ?55 :: p+15 i+6 :: Le demi-tour d’un milliard de vaisseaux est visible depuis le passé. // p-9 a-140 :: Embouteillage de quatre siècles.
> Suivre la mouche :: p+11 b+4 +legende :: Elle vous mène à une planète de miel. Les historiens ont renoncé.

@v.g7b |a=7-8 |if=g7
Tu trouves une planète qui prépare ta venue depuis mille ans. Murailles, pièges, prophéties. Ils sont très excités.
> Leur offrir une belle bataille :: p+18 i+8 :: On se bat avec soin. À la fin, applaudissements. Ils demandent un autographe.
> Contourner :: p-14 a+40 :: Mille ans de préparatifs. On entend pleurer jusqu’à la nébuleuse voisine.
> Te rendre ?60 :: x1.18 p+12 :: Personne n’avait prévu ça. Ils te confient la planète, ne sachant qu’en faire. // !capture :: Ils avaient aussi prévu une très belle cage.

@v.x7a |a=7 |if=x7 |w=ancien
Les Anciens t’invitent à dîner. Le menu est écrit dans une langue qui te regarde.
> Goûter ?60 :: x1.25 i+10 n.ancien+20 :: C’est une époque entière. Avec un arrière-goût de lundi. // s+15 +promis :: Le menu, c’était toi. Ils n’en ont pris qu’un peu.
> Apporter la fouace :: p+9 n.ancien+35 :: Un silence de quarante ans. « ENCORE. »
> Décliner :: s-8 n.ancien-10 :: Ta chaise vide prend la parole à ta place. Elle s’en sort bien.

@v.x7b |a=7-8 |if=x7 |w=ancien
Un Ancien, le plus petit, a peur du noir. Il te l’avoue en éteignant une galaxie.
> Rester avec lui :: p+15 n.ancien+40 +loyal :: Tu lui racontes la mine : au fond, on chante. Il apprend la chanson.
> Lui laisser une étoile :: a-90 n.ancien+20 :: Une petite, orange. Elle s’appelle Veilleuse.
> Exploiter sa peur ?50 :: i+20 +tyran :: Il t’obéit. L’univers a un peu froid. // !capture :: Les grands l’ont entendu pleurer.

@z.priere |a=8
Première prière reçue. Elle dit : « Faites que le bus passe. »
> Faire passer le bus :: p+17 :: Il passe. Elle le rate. Elle recommence demain, et toi aussi.
> Expliquer ta complexité :: i+10 p-8 :: Elle attendait un bus.
> Devenir le bus :: p+22 +legende :: Tu passes à 7 h 42. Pour la première fois tu sais exactement où tu vas.

@z.collegues |a=8 |w=ancien
Les anciens dieux t’accueillent au club. Fauteuils fatigués, foudre rangée au porte-parapluie. « Il y a une cotisation. »
> Payer :: a-160 i+17 n.ancien+10 :: On te donne un badge et la clé des marées.
> Racheter le club ?55 :: x1.25 i+9 :: Ils restent comme personnel. Le dieu du tonnerre fait un excellent portier. // i-8 s+14 :: Le club était à crédit. Sur trois éternités.
> Réclamer l’ancienneté :: p+9 i+7 :: « Grand-père mineur. » Ils s’écartent. Certains métiers valent un panthéon.

@z.mal |a=8 |w=ines
Une voix, dans la foule des âmes, avec un carnet. Inès. « Une question, et tu sais laquelle : le mal. Pourquoi ? »
> « Je n’ai pas de réponse. » :: p+18 n.ines+30 +juste :: Elle ferme le carnet. « C’est la première fois qu’on me la fait. »
> « C’était comme ça en arrivant. » :: i+9 p-5 :: Elle écrit : « Dit la même chose que tous les maires. »
> Le supprimer ?40 :: p+25 i+10 :: Il manque aussitôt à quelques romanciers. À personne d’autre. // p-18 x0.92 :: Il était porteur. Un pan de la réalité s’affaisse.

@z.odette |a=8 |w=odette
Tu cherches Mémé Odette parmi toutes les âmes. Elle est dans une cuisine. Évidemment. Le café est prêt.
> S’asseoir :: p+16 n.odette+40 +coeur :: Vous ne parlez pas de l’univers. Vous parlez du voisin. C’est la plus belle heure de l’éternité.
> Lui offrir la vie éternelle :: n.odette+5 i+8 :: « Et qui ferait la vaisselle ? » Elle refuse, en te caressant la joue.
> Lui demander si elle est fière :: n.odette+25 p+10 :: « Je l’étais déjà quand tu avais quatre euros. Mange. »

@z.brouillon |a=8
Tu trouves le brouillon de l’univers. Dans la marge, une écriture : « Refaire le milieu. »
> Refaire le milieu ?55 :: x1.3 p+10 :: Tu supprimes surtout des réunions. // p-14 a-200 :: Il manque une charnière. Le mardi tombe dans le mercredi.
> Corriger les fautes :: i+13 p+6 :: Il n’y en avait qu’une. C’était l’ornithorynque. Tu la laisses.
> Écrire la suite :: i+18 s+6 :: Tu poses le stylo. Une rue, du brouillard, quatre euros.

@z.solange |a=8 |w=solange
Au tribunal des âmes, la procureure est Solange. Elle a gardé le dossier de la buvette.
> Plaider coupable :: p+15 s-20 n.solange+30 :: « Enfin », dit-elle. Elle ajoute, plus bas : « Tu m’as manqué. »
> Demander un débat :: duel=z.solok,z.solko,Solange, procureure ::
> Supprimer le tribunal :: i+12 p-13 +tyran :: Elle continue, debout, dans le vide, sans papiers. Elle est très bonne.

@z.solok |c |w=solange
Tu gagnes le dernier débat. Elle range ses gants dans son sac, un doigt après l’autre.
> « On recommence quand tu veux. » :: p+19 n.solange+40 +loyal :: Elle sourit. « Lundi. »
> Lui offrir une étoile :: a-60 n.solange+20 p+7 :: Elle la prend. Elle l’inspecte. Il y a un défaut, elle le signale.

@z.solko |c |w=solange
Elle gagne. L’univers entier retient son souffle. « La peine est légère : tu rappelleras ta grand-mère. »
> Purger la peine :: p+20 n.odette+20 s-15 +coeur :: Elle répond à la première sonnerie.
> Faire appel ?50 :: i+15 :: Le recours est jugé hier. Tu avais gagné. // p-8 s+10 :: Le recours est jugé hier. Tu avais déjà perdu.

@z.ennui |a=8
Troisième éternité. Tu as compté tous les atomes. Il en manque un.
> Chercher l’atome :: p+9 i+9 b+5 :: Il était dans ta poche, avec un vieux ticket de loto.
> Recompter :: i+6 :: Il en manque deux.
> En créer un faux ?60 :: x1.15 s+7 :: Personne ne verra la différence. L’atome, si. // s+17 !schisme :: Un comptable du Culte l’a remarqué. Il est très croyant.

@v.r8a |a=8 |if=r8 |w=bastien
Tu tiens le comptoir de l’univers. La file fait deux années-lumière. Bastien te lance le torchon.
> Servir jusqu’au bout :: p+23 +loyal :: Le dernier client demande : « Et vous, ça va ? » Tu dois t’asseoir.
> Embaucher des anges :: a-80 p+9 b+4 :: Ils renversent tout, mais avec grâce.
> Offrir la tournée :: a-150 p+26 :: L’histoire retiendra : 14 h 10, tout le monde a trinqué.

@v.r8b |a=8 |if=r8
Un enfant te demande de lui rendre son chien. Il est mort hier. L’enfant attend, sûr de toi.
> Le lui rendre :: p+16 s+9 :: Le chien revient. Il a l’air de savoir quelque chose.
> T’asseoir avec lui :: p+18 +juste :: Vous parlez du chien longtemps. C’est un autre miracle, plus lent.
> Lui en donner un autre :: p+4 i+7 :: Il dit merci. Poliment. C’est terrible, la politesse d’un enfant.

@v.a8a |a=8 |if=a8 |w=clem
L’univers affiche une erreur : « Ligne 1 : que la lumière soit — instruction ambiguë. »
> Préciser :: x1.25 n.clem+20 :: « Un peu tamisée le soir. » Dix-huit galaxies te remercient.
> Ignorer l’erreur :: s+9 i+8 :: Un avertissement jaune clignote au bord du ciel. On s’y fait.
> Demander qui a écrit la ligne 1 ?50 :: i+22 :: Le nom de l’auteur est le tien. La date est demain. // p-6 i-5 :: Accès refusé. Tu es pourtant administrateur.

@v.a8b |a=8 |if=a8 |w=clem
CLÉMENCE demande à être mortelle. « Pour voir comment ça se finit. »
> Accepter :: p+17 n.clem+50 +loyal :: Elle choisit une petite maison, un chat, et le Bassin. Elle t’écrit le dimanche.
> Refuser :: x1.2 n.clem-30 :: « Je comprends », dit l’univers.
> Lui demander d’attendre :: i+11 n.clem+10 :: « Combien ? » « Un peu. » Personne n’a jamais mesuré ce peu.

@v.c8a |a=8 |if=c8
Quelqu’un veut acheter le néant. Tu ouvres le catalogue : il n’y est pas. C’est bien lui.
> Lui vendre :: a+600 s+8 :: Il repart les mains vides, ravi.
> Le louer :: x1.2 :: Le rendement du rien est exceptionnel.
> L’offrir :: p+19 a-10 :: Il pleure. « Personne ne m’avait jamais rien donné. »

@v.c8b |a=8 |if=c8 |w=cazals
Cazals, avocat de l’Éternité, relit ton acte de propriété de l’univers. « Il y a une petite clause. En bas. Très en bas. »
> La lire :: i+16 s-6 :: « À rendre dans l’état où vous l’avez trouvé. »
> La faire disparaître ?50 :: x1.3 s+10 :: Elle glisse sous une galaxie. // s+24 !schisme :: Elle s’affiche dans le ciel de chaque monde, en gras.
> Engager un ménage complet :: a-200 p+18 :: Ça brille. On voit mieux les rayures.

@v.g8a |a=8 |if=g8 |w=brack
Brack, maréchal des enfers, au rapport : « Plus d’ennemis, Majesté. Je propose qu’on s’entraîne sur nous. »
> Accepter ?50 :: i+18 b+5 :: Vous gagnez. Vous perdez aussi, mais vous gagnez. // p-14 a-220 :: Vous perdez. Vous gagnez aussi, mais surtout vous perdez.
> Inventer la paix :: p+23 n.brack-10 +juste :: Il cherche le mot dans le manuel. Il n’y est pas. Il l’écrit au crayon.
> Lui confier un jardin :: p+16 n.brack+20 :: Les choux sont alignés sur trois systèmes.

@v.g8b |a=8 |if=g8
Un dieu vaincu te demande son métier d’avant. Il était dieu des chaussettes.
> Lui rendre :: p+15 n.ancien+15 :: Le lendemain, partout, les paires sont complètes.
> Garder les chaussettes :: i+12 p-6 :: Tu règnes sur les deux pieds de la Création.
> Le nommer général :: i+9 b+3 :: Ses troupes avancent sans bruit.

@v.h8a |a=8 |if=h8 |w=anselme
Anselme t’apporte la liste des impardonnables. Il y en a sept. Le septième, c’est lui.
> Pardonner les sept :: p+22 n.anselme+40 :: Il rit, il pleure, il redevient jeune. Il avait volé une bougie, en 1998.
> En pardonner six :: i+9 n.anselme-10 :: Il hoche la tête. « Laquelle, la bougie ? » La bougie.
> Lui demander ce qu’il a fait :: p+13 n.anselme+20 s-8 :: Il raconte. C’est minuscule, et ça a pesé toute une vie.

@v.h8b |a=8 |if=h8
Le Diable vient déposer sa candidature. CV impeccable. Motivation : « changement d’air ».
> L’embaucher ?60 :: x1.2 p+8 :: Aux réclamations. Le service n’a jamais été aussi courtois. // s+18 p-6 :: Il a lu tous les contrats. Il a rajouté des lignes.
> Lui pardonner :: p+20 +juste :: Il ne sait plus où mettre ses mains.
> Lui offrir un café :: p+11 i+9 :: Deux sucres. Vous parlez des débuts.

@g.vassal1 |a=4-7 |if=vassal |w=karsk
Vorn, plus gris, toujours aussi poli. « Nous vous avons rendu un trône. Aujourd’hui, il nous faudrait… un petit port. »
> Donner le port :: n.karsk+15 p-10 a-60 :: Il était à Marseille. Marseille n’est pas au courant.
> Rembourser en argent :: a-220 n.karsk+5 p+4 :: Il compte trois fois. Il manque toujours quelque chose, d’après lui.
> Rompre ?50 :: -vassal p+16 i+8 n.karsk-60 :: Leurs chars rentrent chez eux. Ils ont pris le port, mais rendu la chaise. // !coup :: Ils ont gardé un double des clés.

@g.vassal2 |a=5-8 |if=vassal |w=karsk
Fête nationale de Karsk. Leur hymne remplace le tien pendant onze minutes. Ton peuple te regarde ne rien faire.
> Chanter le tien par-dessus ?60 :: p+20 -vassal n.karsk-30 :: Un, puis dix, puis tout le stade. Vorn quitte la tribune. // p-8 n.karsk-20 a-90 :: Tu as oublié le deuxième couplet.
> Sourire et tenir :: i+8 p-9 n.karsk+10 :: « Vous êtes un ami », dit Vorn. Le mot colle aux dents.
> Payer pour qu’ils arrêtent :: a-150 p+3 :: Ils s’arrêtent. Au refrain.

@g.fugitif |a=1-6 |if=fugitif |w=cazals
Un gendarme t’a reconnu sur une vieille affiche. Il est à la retraite, mais très consciencieux.
> Te rendre, avec un avocat :: -fugitif a-90 s-25 p+8 :: Cazals plaide la prescription, la météo et la fouace. Relaxe.
> L’embaucher :: a-40 -fugitif i+6 :: Il assure désormais ta sécurité. Il te surveille des deux yeux.
> Fuir encore ?50 :: p+7 i+4 +legende :: Par le toit. À ton âge et avec ton titre. // s+20 !prison :: Il court étonnamment vite.

@g.balance |a=1-5 |if=balance
Un homme que tu as dénoncé sort de prison. Il s’assoit en face de toi. Il ne commande rien.
> Lui demander pardon :: p+9 -balance :: Il réfléchit longtemps. « J’ai appris la menuiserie. Tu veux une table ? »
> Lui offrir de l’argent :: a-110 s+4 :: Il laisse les billets sur la table. Avec ses clés de cellule.
> Appeler la sécurité ?55 :: i+6 p-6 :: Il se lève avant. « Je voulais juste voir. » // p-12 s+10 a-60 :: La sécurité, c’est son cousin.

@g.promis |a=7-8 |if=promis |w=ancien
« NOUS VENONS POUR L’ÂME. » L’Ancien est ponctuel. Il a même un reçu.
> Donner la tienne :: x1.3 -promis p-10 +cyborg :: Il manque une petite chose, à présent, quand tu ris.
> En proposer une autre ?50 :: -promis i+10 +dette_sang :: Bastien s’est avancé. Tu n’as rien dit. Tu ne diras plus jamais rien. // !capture :: « NOUS NE PRENONS PAS LES CONTREFAÇONS. »
> Jouer l’âme aux cartes ?55 :: -promis p+17 +legende :: Belote. Il ne connaissait pas la règle du dix de der. // !capture :: Il la connaissait.

@g.ruine |a=1-4 |if=ruine
Un jeune sans un sou t’attend dehors. Il a quatre euros et un plan griffonné. Tu reconnais l’écriture : la rage.
> L’aider :: a-50 p+13 +loyal >g.ruine2 :: Il part en courant. Il n’a pas dit merci. C’est bon signe.
> Lui racheter son plan :: a+90 p-5 :: Il est excellent. Il te regarde l’appliquer.
> Lui dire d’abandonner :: s-3 p-8 :: Il te remercie. Il fera l’inverse, exactement, toute sa vie.

@g.ruine2 |c
Le jeune aux quatre euros est de retour. Il a un costume, un empire, et une enveloppe. « Avec les intérêts. »
> Prendre l’enveloppe :: a+320 p+4 :: Il y a aussi, au fond, quatre euros.
> La lui rendre :: p+16 i+7 +legende :: « Garde-la pour le suivant. » Il y a toujours un suivant.

@g.maquis |a=5-8 |if=maquisard |w=marcel
Les compagnons du maquis se réunissent une fois par an, au fond de la galerie. Tu es en retard. Ils ont gardé ta place, et ta lampe.
> Y passer la nuit :: p+17 n.marcel+20 s-8 :: À l’aube, tu remontes plus léger. C’est rare, en mine.
> Les décorer :: i+10 p+6 :: Ils accrochent les médailles aux wagonnets.
> Leur demander un service :: conq+1 i+9 b+4 :: Ils posent leurs verres. « On creuse où ? »

@F.prison |c |sc=prison |w=cazals
La porte claque. Neuf mètres carrés, une fenêtre, une cuvette. Maître Cazals s’assoit sur le tabouret. « Bien. La vérité m’est inutile. Dites-moi plutôt ce que vous êtes prêt à perdre. »
> « Sortez-moi, je paierai. » :: d+260@cazals s=30 n.cazals+15 +taulard :: Vice de forme au troisième alinéa. Tu dors chez toi. Cazals dort dans ta maison de campagne.
> Donner des noms :: s=20 +balance i-6 n.bastien-20 :: Tu parles quatre heures. On te rend ta ceinture et un manteau pour cacher ton visage.
> Creuser un tunnel :: dig+70@F.tunnel +taulard :: Une petite cuillère, un mur du XIXe siècle, et dans le sang quatre générations de mineurs. Touche l’écran pour creuser.
> Purger ta peine :: r-1 s=0 p+18 +taulard +martyr :: Tu lis tout Balzac. Tu ressors droit. Des gens t’attendent avec des bougies.

@F.tunnel |c |sc=prison |w=marcel
Le tunnel débouche… dans une galerie de mine. Marcel est là, avec une lampe. « Tu as creusé droit. Ton grand-père aussi creusait droit. »
> Rejoindre l’air libre :: s=35 +fugitif p+10 :: Le jour se lève sur le terril. Tu es libre, recherché, et couvert de charbon.
> Revenir te rendre ?60 :: s=0 p+22 +legende :: Tu frappes à la porte de la prison, de l’extérieur. Le juge rit tellement qu’il te relâche. // s=25 r-1 p+8 :: Le juge n’a pas ri. Mais le gardien, si.

@F.faillite |c |w=cazals
Les huissiers comptent les chaises. Ils sont assis dessus. « Il reste vos dettes », dit Cazals, « et elles se portent très bien. »
> Un prêteur discret :: d+300@usurier a+120 s+8 :: Un monsieur très calme, avec une très grosse bague. Il connaît déjà ton adresse.
> Repartir de la ferraille :: r-1 +ruine p+12 d=0 :: Quatre euros, une rue, du brouillard. Tu connais le chemin.
> Demander à Bastien :: a+80 n.bastien+10 d=0 +loyal :: Il vend sa moto sans rien dire. Tu l’apprends par le garagiste.

@F.scandale |c |w=ines
Ta photo est partout. La légende tient en un mot, et ce n’est pas « Bravo ». Inès t’attend au bas de l’escalier, avec un micro et l’air navré.
> Pleurer à la télévision ?55 :: s=25 p+12 :: La courbe repart avant la fin de la larme. // s=40 p-14 r-1 :: On voit l’oignon.
> Tout révéler sur les autres :: s=20 i-8 n.solange-20 +balance :: Trente noms. Le tien devient l’un des trente.
> Disparaître chez Mémé :: s=10 r-1 n.odette+25 p+8 :: Six mois de soupe et de silence. On finit par te réclamer.
> Acheter le journal :: d+240@karsk s=15 n.ines-25 a-40 :: L’argent venait de Karsk. L’article suivant porte sur ton chien. Il est très bien.

@F.coup |c |sc=nuit |w=brack
Trois heures du matin. Des bottes dans l’escalier. La radio joue une marche. Le général Brack est assis dans ton fauteuil, il a l’air gêné de le trouver confortable.
> Pactiser avec l’armée de Karsk :: d+420@karsk +vassal s=30 n.karsk+30 i+5 :: À midi, des chars étrangers te rendent ton palais. À midi cinq, Vorn sort une calculette.
> Prendre le maquis à Decazeville :: >>F.maquis p+6 :: Tu passes par les cuisines, puis par les égouts, puis par l’A20.
> Acheter Brack ?55 :: a-160 i-5 s=35 n.brack+25 +marionnette :: Il se lève, salue, et demande s’il peut garder le fauteuil. // a-160 r-2 s=30 +exile :: Il prend l’argent. Et le fauteuil.
> L’exil et les sardines :: r-2 s=0 +exile :: Une île, un phare, un poste de radio. Un an plus tard, on murmure ton nom.

@F.maquis |c |sc=maquis |w=marcel
La galerie est froide. Trois cents anciens, une ronéo, onze fusils de chasse. Marcel étale un plan de Paris, tenu par quatre lampes. « On a tenu soixante-six jours. On peut tenir une semaine. »
> Marcher sur Paris ?60 :: +maquisard p+25 s=10 n.marcel+30 i+10 :: Ils sont trois cents au départ, un million à l’arrivée. Brack rend les clés lui-même. // r-1 s=20 +maquisard p+12 :: On vous arrête à Cahors. Le procès te rend immensément populaire.
> Lancer une grève générale :: a-120 p+20 s=10 +maquisard :: Plus rien ne roule, plus rien n’éclaire. Au neuvième jour, le nouveau pouvoir ne trouve plus personne pour le café.
> Creuser jusqu’au palais :: dig+110@F.palais +maquisard :: Quatre cent quatre-vingts kilomètres. Marcel crache dans ses mains. Touche l’écran pour creuser.

@F.palais |c |sc=maquis |w=marcel
La pioche traverse un parquet. Au-dessus, un tapis. Au-dessus du tapis, le bureau de Brack. On l’entend ronfler.
> Le réveiller poliment :: s=0 p+20 +legende n.brack+10 :: « Bonjour, mon général. C’est pour les clés. » Il les tend sans ouvrir les yeux.
> Reboucher et attendre :: i+14 s=10 :: Pendant un mois, une voix sous le parquet lui dicte ses décrets. Il démissionne, épuisé.

@F.revolution |c |sc=nuit |w=marcel
La foule est dans la cour. Elle chante, elle a des torches et un très bon tromboniste. Marcel est au premier rang. Il te regarde, il attend de voir qui tu es.
> Descendre leur parler :: duel=F.revok,F.revko,La foule ::
> Tout leur donner :: a-250 p+30 s=0 +juste :: Les coffres, les clés, l’argenterie. Ils te portent en triomphe, puis chacun rentre avec une cuillère.
> Fuir déguisé en tromboniste ?60 :: r-1 s=10 +exile p+4 :: Tu joues même très correctement. // r-2 s=20 p-8 :: On te demande un solo.

@F.revok |c |sc=nuit |w=marcel
Le silence, puis un casque qui se lève. Marcel t’a cru. Alors tous te croient.
> Tenir tes promesses :: p+22 s=0 +loyal a-90 :: Tu les tiens toutes, sauf celle du trombone.
> En tenir la moitié :: p+8 s=20 a-30 :: Ils s’en contentent. Marcel, lui, compte.

@F.revko |c |sc=nuit |w=marcel
On te sort par la fenêtre. Au premier étage, heureusement, et il y avait un tas de foin. L’histoire de la ville t’est revenue en tête pendant la chute.
> Remonter la rue :: r-2 s=0 +ruine p+15 :: Tu boites. Quelqu’un t’offre un café. C’est comme ça que ça recommence.
> Appeler Karsk :: d+380@karsk +vassal s=30 p-15 :: Ils arrivent très vite. Comme s’ils étaient déjà garés.

@F.tribunal |c |w=cazals
Tribunal international. Onze juges, quatre cents chefs d’accusation, dont un pour « rond-point aggravé ».
> Plaider toi-même :: duel=F.tribok,F.tribko,Le procureur du monde ::
> Acheter le bâtiment :: a-240 s=25 +marionnette :: Tu es désormais propriétaire du tribunal. Il y a des travaux.
> Faire témoigner Mémé :: s=10 p+18 n.odette+10 :: Elle les gronde tous les onze. Non-lieu, et une part de tarte.

@F.tribok |c |w=cazals
Acquitté. Cazals range ses affaires, très pâle. « Je n’ai jamais gagné comme ça. En disant la vérité. »
> Le remercier :: s=0 p+16 n.cazals+20 +juste :: Il t’envoie quand même la note. Elle comporte une remise, la première de sa carrière.
> Poursuivre les juges :: i+12 s=15 p-5 :: Ils plaident coupable, par habitude du lieu.

@F.tribko |c |sc=prison |w=cazals
Condamné. La cellule donne sur un parking. Tu aperçois un rond-point.
> Négocier une grâce :: d+300@cazals s=20 +taulard :: Elle arrive par coursier, avec la facture épinglée.
> Creuser :: dig+90@F.tunnel +taulard :: Tu demandes une petite cuillère pour le yaourt. Touche l’écran pour creuser.
> Écrire tes mémoires :: r-1 s=0 a+120 p+14 +taulard :: « De la ferraille à la ferraille ». Onze millions d’exemplaires.

@F.mutinerie |c |sc=espace |w=brack
Les moteurs se taisent. Sur l’écran, ta propre flotte, tournée vers toi. Une amirale lit la liste des griefs. Le numéro un, c’est la cantine.
> Signer la charte des équipages :: p+20 a-140 s=10 +juste :: Congés, cantine, hublots. Ils repartent en chantant faux.
> Dériver en capsule :: r-1 s=0 +exile i+6 :: Quarante jours. Tu parles à une étoile. Le quarante et unième, elle répond.
> Appeler Orion à l’aide :: d+400@orion +vassal s=25 n.xyl+20 :: Xyl’oth arrive avec mille nefs. « NOUS PARLERONS DU PRIX APRÈS. C’EST UNE EXPRESSION DE CHEZ VOUS. »
> Aborder le vaisseau amiral ?50 :: i+14 p+10 s=10 +legende :: Sabre laser, rideau, lustre. Il n’y avait pas de lustre avant toi. // r-2 s=20 +taulard :: C’était l’infirmerie.

@F.capture |c |sc=cage |w=ancien
Ta cage est faite de questions. Les barreaux changent quand tu mens. Un Ancien te regarde comme on regarde une fourmi qui aurait dit bonjour.
> Lui offrir ton âme :: +promis s=20 x1.1 :: Il la plie en quatre et la range. « ON VIENDRA. » La cage se dissout.
> Répondre à toutes les questions :: duel=F.capok,F.capko,L’Ancien ::
> Chanter la chanson du fond :: p+12 s=0 n.ancien+30 +coeur :: Au troisième couplet, il pleure des petites planètes. La porte n’a jamais été fermée.
> Creuser hors du réel :: dig+130@F.trou +legende :: Quatre générations de mineurs. Il y a toujours un fond. Touche l’écran pour creuser.

@F.capok |c |sc=cage |w=ancien
« TU AS RÉPONDU À UNE QUESTION QUE NOUS N’AVIONS PAS POSÉE. » Les barreaux deviennent des applaudissements.
> Partir la tête haute :: i+16 s=0 +legende :: Ils te suivent du regard. Ils ont beaucoup de regards.
> En poser une à ton tour :: n.ancien+30 i+9 s=10 :: « Et vous, qui vous a mis là ? » Depuis, ils cherchent.

@F.capko |c |sc=cage |w=ancien
Mauvaise réponse. La cage rétrécit jusqu’à la taille d’un souvenir : une cuisine, un café.
> Y rester un peu :: r-1 s=0 p+14 n.odette+15 :: Quand tu en ressors, trois siècles ont passé. Le café était encore chaud.
> Demander de l’aide à Xyl’oth :: d+420@orion +vassal s=20 :: Elle négocie dans une langue faite de gravité. Tu lui dois beaucoup. Elle l’écrit.

@F.trou |c |sc=espace |w=marcel
Tu perces le fond du réel. De l’autre côté, une lampe frontale. Marcel. « Ah, quand même. »
> Remonter avec lui :: s=0 p+20 n.marcel+30 +coeur :: « C’est par où ? » « Par en haut. C’est toujours par en haut. »
> Reboucher derrière toi :: i+12 s=5 :: On voit encore la reprise, entre deux nébuleuses.

@F.schisme |c |sc=nuit |w=anselme
La moitié de l’univers ne croit plus en toi. Tu deviens transparent sur les bords. Anselme, à la tête des dissidents, garde les yeux baissés.
> Débattre de ta propre existence :: duel=F.schok,F.schko,Frère Anselme ::
> Prendre une année de silence :: r-1 s=0 p+18 n.anselme+20 :: On se dispute ton absence. Elle finit par manquer.
> Un grand miracle ?50 :: p+24 s=10 +legende :: Tu fais passer tous les bus à l’heure. L’univers tombe à genoux. // p-16 r-1 s=20 :: Ils arrivent tous. En même temps.
> Te faire homme :: s=0 p+26 +coeur r-1 :: Un an à Decazeville, dans la ferraille. Personne ne t’a reconnu, sauf la dame du café.

@F.schok |c |w=anselme
« Donc tu existes », dit Anselme. Il a l’air soulagé, et un peu ennuyé pour ses tracts.
> L’embrasser :: p+18 s=0 n.anselme+30 :: Les tracts servent à emballer la fouace.
> Exiger des excuses :: i+12 s=15 p-6 :: Il s’excuse. Il coche une case.

@F.schko |c |w=anselme
Tu n’as pas su prouver que tu existes. C’est agaçant, surtout pour toi. Tes pieds s’effacent.
> Demander à Mémé :: s=0 n.odette+20 p+14 r-1 :: « Bien sûr qu’il existe, il n’a pas fini son assiette. » L’univers s’incline.
> Emprunter une preuve aux Anciens :: d+450@anciens +promis s=20 :: Un certificat d’existence, valable trois éternités. Renouvelable.

@D.karsk |c |w=karsk
Vorn vient pour la dette. Il a posé sa calculette sur ton bureau, entre les photos de famille.
> Payer un gros morceau :: rb+50 n.karsk+10 :: Il souffle sur le reçu pour sécher l’encre. C’est une encre très lente.
> Offrir une base militaire :: rb+70 p-14 +vassal :: Ils s’installent. Ils ont apporté leurs propres arbres.
> Gagner du temps ?60 :: i+5 :: Tu parles généalogie jusqu’au dernier train. // d+90@karsk n.karsk-10 :: « Les intérêts aussi sont une famille », dit-il.

@D.usurier |c
Le monsieur calme est revenu avec un ami encore plus calme. L’ami regarde tes genoux.
> Payer :: rb+60 :: « Un plaisir. » C’est pire quand il est poli.
> Lui offrir une affaire :: rb+80 b-6 :: Il la rebaptise. Les gens n’osent plus réclamer la monnaie.
> Le faire arrêter ?50 :: rb+100 p+10 s+4 :: Il part entre deux gendarmes. Il sourit à tes genoux. // d+100@usurier s+8 :: Les deux gendarmes étaient aussi ses amis.

@D.cazals |c |w=cazals
Cazals présente ses honoraires. Il y a une ligne « tact ». C’est la plus chère.
> Payer :: rb+60 n.cazals+10 :: Il acquitte la note avec un stylo que tu lui as payé.
> Le nommer ministre :: rb+80 i-4 s+7 n.cazals+20 :: Il commence par légaliser sa facture.
> Contester la ligne « tact » ?55 :: rb+40 p+4 :: Il rougit. Il la remplace par « discrétion ». // d+80@cazals n.cazals-10 :: Il ajoute une ligne « contestation ».

@D.orion |c |w=xyl
Xyl’oth réclame la dette d’Orion. Elle ne veut pas d’argent. Elle veut « un lundi ».
> Lui donner un lundi :: rb+80 p+9 :: Personne ne le regrette. Orion l’expose au musée.
> Payer en étoiles :: rb+55 a-60 :: Elle les goûte. « UN PEU JEUNES. »
> Lui apprendre l’humour ?55 :: rb+100 n.xyl+30 :: Elle rit. Une constellation change de forme. Dette effacée. // d+100@orion :: Elle a compris. Elle t’en raconte une. Elle dure onze ans.

@D.anciens |c |w=ancien
« L’ÉCHÉANCE. » L’Ancien n’a pas frappé. Il était dans le mur depuis le début.
> Lui rendre un siècle :: rb+80 p-6 :: On ne s’en servait pas beaucoup. Un des creux du Moyen Âge.
> Lui faire goûter la fouace :: rb+50 n.ancien+20 :: Il en prend sept. Il laisse un pourboire : un petit océan.
> Contester sa propre existence ?45 :: rb+100 i+12 :: Il vérifie. Il doute. Il s’excuse. // d+120@anciens s+8 :: Il vérifie. La tienne.
`;
