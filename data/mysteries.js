const sourceHubs = [
  {
    id: "newspaper-archives",
    name: "Newspaper archives",
    description: "Best for disappearances, local legends, thefts, witnesses, and timeline reconstruction."
  },
  {
    id: "museum-library-catalogs",
    name: "Museum and library catalogs",
    description: "Useful for lost artifacts, provenance gaps, collection notes, and missing manuscripts."
  },
  {
    id: "government-records",
    name: "Government records",
    description: "Strong for declassified files, military logs, maritime reports, and formal investigations."
  },
  {
    id: "academic-journals",
    name: "Academic books and journals",
    description: "Best source for separating evidence from mythology in older or highly contested cases."
  },
  {
    id: "expedition-logs",
    name: "Expedition and ship logs",
    description: "Ideal for voyages, missing explorers, colonial settlements, and transport mysteries."
  },
  {
    id: "local-history-societies",
    name: "Local history groups",
    description: "Helpful for overlooked oral histories, place-specific records, and regional context."
  },
  {
    id: "code-manuscript-collections",
    name: "Code and manuscript collections",
    description: "Good starting point for ciphers, inscriptions, and disputed texts."
  },
  {
    id: "legal-court-records",
    name: "Court and legal records",
    description: "Useful for theft chains, criminal investigations, inheritance disputes, and testimony."
  }
];

function makeCase(
  id,
  shortTitle,
  title,
  era,
  region,
  category,
  missingPiece,
  scores,
  startingHubs
) {
  return { id, shortTitle, title, era, region, category, missingPiece, scores, startingHubs };
}

const caseSeeds = [
  makeCase("alexander-tomb", "Alexander", "The Lost Tomb of Alexander the Great", "ancient", "europe", "artifact", "A site chain that links ancient burial references to a verified modern location.", { publicInterest: 5, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("gardner-heist", "Gardner", "Isabella Stewart Gardner Museum Heist", "modern", "north-america", "artifact", "A verifiable custody trail that places the stolen works in a real storage, transport, or sale network.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 4, noiseRisk: 4 }, ["newspaper-archives", "legal-court-records", "government-records"]),
  makeCase("amber-room", "Amber Room", "The Amber Room", "modern", "europe", "artifact", "A final transport or storage record that narrows where the room or its pieces ended up.", { publicInterest: 5, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs", "government-records"]),
  makeCase("roanoke", "Roanoke", "The Lost Colony of Roanoke", "early-modern", "north-america", "disappearance", "Evidence that confirms whether the colonists relocated, fragmented, or were absorbed elsewhere.", { publicInterest: 5, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["expedition-logs", "academic-journals", "local-history-societies"]),
  makeCase("beale-ciphers", "Beale", "The Beale Ciphers", "modern", "north-america", "document", "A valid provenance chain or working key that proves the unsolved texts are historically grounded.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 5, noiseRisk: 4 }, ["code-manuscript-collections", "newspaper-archives"]),
  makeCase("lead-masks", "Lead Masks", "The Lead Masks Case", "modern", "global", "event", "A tighter reconstruction of the victims' movements, contacts, and note context.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 3, noiseRisk: 3 }, ["newspaper-archives", "government-records"]),
  makeCase("voynich-manuscript", "Voynich", "The Voynich Manuscript", "early-modern", "europe", "document", "A credible contextual key linking the manuscript to a creator, purpose, or linguistic framework.", { publicInterest: 5, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 4 }, ["code-manuscript-collections", "academic-journals", "museum-library-catalogs"]),
  makeCase("amelia-earhart", "Earhart", "The Disappearance of Amelia Earhart", "modern", "global", "disappearance", "Documentation or physical evidence that narrows the aircraft's final route and location.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 3, noiseRisk: 4 }, ["government-records", "newspaper-archives", "expedition-logs"]),
  makeCase("db-cooper", "D.B. Cooper", "The D.B. Cooper Hijacking", "modern", "north-america", "disappearance", "A hard link between the hijacker and a real identity, route, or evidence cache.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 4, noiseRisk: 4 }, ["newspaper-archives", "government-records", "legal-court-records"]),
  makeCase("mary-celeste", "Mary Celeste", "The Mary Celeste", "modern", "global", "event", "A source-backed explanation for why the crew abandoned the vessel without clear distress evidence.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["expedition-logs", "newspaper-archives", "government-records"]),
  makeCase("dyatlov-pass", "Dyatlov", "The Dyatlov Pass Incident", "modern", "europe", "event", "A reconstruction that best accounts for the physical evidence without filling gaps with folklore.", { publicInterest: 5, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 4 }, ["government-records", "academic-journals", "newspaper-archives"]),
  makeCase("flannan-isles", "Flannan", "Flannan Isles Lighthouse Mystery", "modern", "europe", "disappearance", "The strongest source-backed explanation for what happened to the missing lighthouse keepers.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["newspaper-archives", "government-records", "local-history-societies"]),
  makeCase("crown-jewels-ireland", "Irish Jewels", "The Theft of the Crown Jewels of Ireland", "modern", "europe", "artifact", "A credible theft chain showing who removed the jewels and where they went.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 4, noiseRisk: 3 }, ["legal-court-records", "newspaper-archives", "museum-library-catalogs"]),
  makeCase("honjo-masamune", "Masamune", "The Honjo Masamune", "modern", "global", "artifact", "A documented postwar transfer or sighting that connects the sword to a recoverable path.", { publicInterest: 4, sourceTrail: 3, clarity: 4, actionability: 3, noiseRisk: 3 }, ["museum-library-catalogs", "government-records", "academic-journals"]),
  makeCase("just-judges", "Just Judges", "The Just Judges Panel", "early-modern", "europe", "artifact", "A traceable record that moves the stolen panel from rumor into a real custody chain.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 4, noiseRisk: 3 }, ["museum-library-catalogs", "legal-court-records", "newspaper-archives"]),
  makeCase("peking-man-fossils", "Peking Man", "The Missing Peking Man Fossils", "modern", "global", "artifact", "A transport or custody record that clarifies what happened to the fossils during wartime movement.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["government-records", "academic-journals", "museum-library-catalogs"]),
  makeCase("ark-covenant", "Ark", "The Ark of the Covenant", "ancient", "global", "artifact", "A source chain that moves the ark from scriptural and later tradition into verifiable historical context.", { publicInterest: 5, sourceTrail: 2, clarity: 3, actionability: 1, noiseRisk: 5 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("temple-menorah", "Menorah", "The Menorah of the Second Temple", "ancient", "europe", "artifact", "A reliable trail from late antiquity into a documented later holding site or transfer.", { publicInterest: 4, sourceTrail: 2, clarity: 4, actionability: 1, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("florentine-diamond", "Diamond", "The Florentine Diamond", "modern", "europe", "artifact", "A proven ownership or recutting record that identifies the diamond's later form or destination.", { publicInterest: 4, sourceTrail: 3, clarity: 4, actionability: 3, noiseRisk: 3 }, ["museum-library-catalogs", "legal-court-records"]),
  makeCase("faberge-eggs", "Faberge", "The Missing Imperial Faberge Eggs", "modern", "europe", "artifact", "A documented sales, inheritance, or collection trail for the still-missing eggs.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 4, noiseRisk: 3 }, ["museum-library-catalogs", "legal-court-records", "newspaper-archives"]),
  makeCase("treasure-of-lima", "Lima", "The Treasure of Lima", "modern", "global", "artifact", "A source-backed path from the original shipment story to a real transport or hiding route.", { publicInterest: 4, sourceTrail: 3, clarity: 3, actionability: 2, noiseRisk: 4 }, ["expedition-logs", "newspaper-archives", "academic-journals"]),
  makeCase("flor-de-la-mar", "Flor de la Mar", "The Flor de la Mar Treasure", "early-modern", "global", "artifact", "A stronger route reconstruction for the wreck and any recoverable cargo field.", { publicInterest: 4, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 3 }, ["expedition-logs", "academic-journals"]),
  makeCase("copper-scroll-treasure", "Copper Scroll", "The Copper Scroll Treasures", "ancient", "global", "artifact", "A framework that connects the listed caches to locations with credible historical geography.", { publicInterest: 4, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 4 }, ["code-manuscript-collections", "academic-journals"]),
  makeCase("atahualpa-ransom", "Atahualpa", "The Lost Ransom of Atahualpa", "early-modern", "global", "artifact", "A source-backed trail showing whether the treasure convoy was diverted, hidden, or mythologized later.", { publicInterest: 4, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 4 }, ["expedition-logs", "academic-journals", "local-history-societies"]),
  makeCase("nazi-gold-train", "Gold Train", "The Nazi Gold Train", "modern", "europe", "artifact", "Documentation that ties the train story to a real route, load list, or terminal site.", { publicInterest: 5, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 5 }, ["government-records", "newspaper-archives", "academic-journals"]),
  makeCase("lost-dutchman", "Dutchman", "The Lost Dutchman's Gold Mine", "modern", "north-america", "artifact", "A source-backed mining, map, or witness trail that narrows the core story to a real place.", { publicInterest: 4, sourceTrail: 2, clarity: 3, actionability: 2, noiseRisk: 5 }, ["local-history-societies", "newspaper-archives"]),
  makeCase("yamashita-treasure", "Yamashita", "Yamashita Treasure", "modern", "global", "artifact", "A wartime logistics trail strong enough to separate documented movement from legend inflation.", { publicInterest: 5, sourceTrail: 2, clarity: 3, actionability: 1, noiseRisk: 5 }, ["government-records", "academic-journals"]),
  makeCase("oak-island", "Oak Island", "Oak Island Money Pit", "modern", "north-america", "artifact", "An evidence-first timeline that separates documented finds from later treasure storytelling.", { publicInterest: 5, sourceTrail: 4, clarity: 3, actionability: 3, noiseRisk: 5 }, ["newspaper-archives", "local-history-societies", "academic-journals"]),
  makeCase("phaistos-disc", "Phaistos", "The Phaistos Disc", "ancient", "europe", "document", "A stronger context for the disc's origin, purpose, and relationship to nearby script traditions.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["code-manuscript-collections", "academic-journals"]),
  makeCase("rohonc-codex", "Rohonc", "The Rohonc Codex", "early-modern", "europe", "document", "A provenance trail or textual key that clarifies whether the codex is meaningful text or manufactured puzzle.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 3, noiseRisk: 4 }, ["code-manuscript-collections", "museum-library-catalogs"]),
  makeCase("kryptos-k4", "Kryptos", "Kryptos K4", "modern", "north-america", "document", "A defensible route to solving the unsolved section without relying on unsupported guesswork.", { publicInterest: 4, sourceTrail: 5, clarity: 5, actionability: 4, noiseRisk: 3 }, ["code-manuscript-collections", "newspaper-archives"]),
  makeCase("dorabella-cipher", "Dorabella", "The Dorabella Cipher", "modern", "europe", "document", "A decoding approach grounded in the note's historical context and symbol behavior.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 4, noiseRisk: 3 }, ["code-manuscript-collections", "museum-library-catalogs"]),
  makeCase("shugborough-inscription", "Shugborough", "The Shugborough Inscription", "modern", "europe", "document", "A context-rich interpretation that explains the inscription better than acronym speculation.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 3, noiseRisk: 4 }, ["museum-library-catalogs", "academic-journals"]),
  makeCase("rongorongo", "Rongorongo", "Rongorongo", "early-modern", "global", "document", "A stronger key to script function, reading order, or language relationship grounded in surviving tablets.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["code-manuscript-collections", "academic-journals"]),
  makeCase("line-a", "Line A", "Line A", "ancient", "europe", "document", "A contextual breakthrough tying the script to language, administration, or parallel records.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["academic-journals", "code-manuscript-collections"]),
  makeCase("tamam-shud-note", "Tamam Shud", "The Tamam Shud Note", "modern", "global", "document", "A firmer explanation for the note's function and how it connects to the case evidence.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 4 }, ["government-records", "newspaper-archives", "code-manuscript-collections"]),
  makeCase("zodiac-ciphers", "Zodiac", "The Remaining Zodiac Ciphers", "modern", "north-america", "document", "A decoding path that can be tied back to authenticated letters and case context.", { publicInterest: 5, sourceTrail: 5, clarity: 4, actionability: 4, noiseRisk: 5 }, ["government-records", "newspaper-archives", "code-manuscript-collections"]),
  makeCase("baghdad-battery", "Baghdad", "The Baghdad Battery", "ancient", "global", "artifact", "Evidence clarifying whether the object had a practical use beyond modern reenactment theories.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("vinland-map", "Vinland", "The Vinland Map", "early-modern", "europe", "document", "A conclusive provenance and materials trail that settles the map's status in public memory.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["museum-library-catalogs", "academic-journals"]),
  makeCase("green-children-woolpit", "Woolpit", "The Green Children of Woolpit", "early-modern", "europe", "event", "A source comparison that identifies how much of the story rests on near-contemporary reporting.", { publicInterest: 3, sourceTrail: 2, clarity: 3, actionability: 1, noiseRisk: 5 }, ["academic-journals", "local-history-societies"]),
  makeCase("kaspar-hauser", "Kaspar", "Kaspar Hauser", "modern", "europe", "event", "A stronger account of identity, patronage, and motive grounded in contemporary records.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 4 }, ["newspaper-archives", "legal-court-records"]),
  makeCase("princes-in-the-tower", "Princes", "The Princes in the Tower", "early-modern", "europe", "disappearance", "A source hierarchy that better distinguishes political narrative from direct evidence.", { publicInterest: 5, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("barbara-newhall-follett", "Barbara", "Barbara Newhall Follett", "modern", "north-america", "disappearance", "A traceable lead that extends the record of her movements after her disappearance.", { publicInterest: 3, sourceTrail: 4, clarity: 5, actionability: 4, noiseRisk: 2 }, ["newspaper-archives", "legal-court-records", "local-history-societies"]),
  makeCase("dorothy-arnold", "Dorothy", "The Disappearance of Dorothy Arnold", "modern", "north-america", "disappearance", "A credible witness, travel, or correspondence trail beyond the last accepted sighting.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 3, noiseRisk: 3 }, ["newspaper-archives", "legal-court-records"]),
  makeCase("judge-crater", "Crater", "The Disappearance of Judge Crater", "modern", "north-america", "disappearance", "A record path that clarifies whether his disappearance connected to crime, escape, or accident.", { publicInterest: 4, sourceTrail: 5, clarity: 5, actionability: 4, noiseRisk: 3 }, ["newspaper-archives", "legal-court-records", "government-records"]),
  makeCase("ambrose-bierce", "Bierce", "The Disappearance of Ambrose Bierce", "modern", "north-america", "disappearance", "A stronger final-travel record placing him after his last accepted communications.", { publicInterest: 4, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 3 }, ["newspaper-archives", "academic-journals"]),
  makeCase("ettore-majorana", "Majorana", "The Disappearance of Ettore Majorana", "modern", "europe", "disappearance", "A source-backed explanation for whether he died, hid, or continued life under another identity.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["newspaper-archives", "academic-journals", "legal-court-records"]),
  makeCase("jean-spangler", "Jean", "The Disappearance of Jean Spangler", "modern", "north-america", "disappearance", "A reliable lead that resolves conflicting narratives around her final movements.", { publicInterest: 3, sourceTrail: 4, clarity: 5, actionability: 4, noiseRisk: 3 }, ["newspaper-archives", "legal-court-records"]),
  makeCase("jimmy-hoffa", "Hoffa", "The Disappearance of Jimmy Hoffa", "modern", "north-america", "disappearance", "A durable evidence link that beats decades of rumor and misdirection.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 4, noiseRisk: 5 }, ["government-records", "legal-court-records", "newspaper-archives"]),
  makeCase("michael-rockefeller", "Rockefeller", "The Disappearance of Michael Rockefeller", "modern", "global", "disappearance", "Evidence that better resolves whether he died at sea or reached shore and met another fate.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["expedition-logs", "newspaper-archives", "academic-journals"]),
  makeCase("glenn-miller", "Glenn Miller", "The Disappearance of Glenn Miller", "modern", "europe", "disappearance", "A cleaner aircraft-loss record that weighs the competing explanations for the flight.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["government-records", "newspaper-archives"]),
  makeCase("theodosia-burr", "Theodosia", "The Disappearance of Theodosia Burr Alston", "modern", "north-america", "disappearance", "A stronger maritime or witness trail connecting her voyage to a credible outcome.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 4 }, ["expedition-logs", "newspaper-archives"]),
  makeCase("beaumont-children", "Beaumont", "The Beaumont Children", "modern", "global", "disappearance", "A lead strong enough to move beyond contradictory witness accounts and repeated speculation.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 4, noiseRisk: 4 }, ["government-records", "newspaper-archives"]),
  makeCase("sodder-children", "Sodder", "The Sodder Children", "modern", "north-america", "disappearance", "Evidence clarifying whether the children died in the fire or were removed beforehand.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 4, noiseRisk: 4 }, ["newspaper-archives", "government-records", "local-history-societies"]),
  makeCase("frederick-valentich", "Valentich", "The Disappearance of Frederick Valentich", "modern", "global", "disappearance", "A better read on the pilot's route, radio context, and plausible aircraft outcome.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 4 }, ["government-records", "newspaper-archives"]),
  makeCase("louis-le-prince", "Le Prince", "The Disappearance of Louis Le Prince", "modern", "europe", "disappearance", "A document trail or family archive breakthrough that clarifies his final journey.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 3, noiseRisk: 3 }, ["newspaper-archives", "legal-court-records"]),
  makeCase("richard-halliburton", "Halliburton", "The Disappearance of Richard Halliburton", "modern", "global", "disappearance", "A more complete voyage record for the Sea Dragon and what happened after its last signals.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["expedition-logs", "newspaper-archives"]),
  makeCase("ludwig-leichhardt", "Leichhardt", "The Ludwig Leichhardt Expedition", "modern", "global", "expedition", "Evidence tying the expedition's remains or route to a specific final corridor.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["expedition-logs", "academic-journals", "local-history-societies"]),
  makeCase("percy-fawcett", "Fawcett", "The Disappearance of Percy Fawcett", "modern", "global", "expedition", "A source-backed route and indigenous-contact picture stronger than the later legend cycle.", { publicInterest: 5, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 4 }, ["expedition-logs", "newspaper-archives", "academic-journals"]),
  makeCase("la-perouse", "La Perouse", "The La Perouse Expedition", "early-modern", "global", "expedition", "A tighter integration of voyage records, wreck evidence, and survivor reports.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 2 }, ["expedition-logs", "academic-journals"]),
  makeCase("franklin-final-record", "Franklin", "The Franklin Expedition Final Narrative", "modern", "global", "expedition", "A missing record or evidence synthesis that clarifies the crews' final decisions after known notes.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 3, noiseRisk: 2 }, ["government-records", "expedition-logs", "academic-journals"]),
  makeCase("norse-western-settlement", "Norse West", "The Norse Western Settlement of Greenland", "early-modern", "global", "disappearance", "A clearer explanation for whether the settlement relocated, declined gradually, or dispersed elsewhere.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["academic-journals", "expedition-logs"]),
  makeCase("saguenay-kingdom", "Saguenay", "The Kingdom of Saguenay", "early-modern", "north-america", "artifact", "Evidence distinguishing indigenous reports, explorer interpretation, and later myth-building.", { publicInterest: 3, sourceTrail: 2, clarity: 2, actionability: 1, noiseRisk: 5 }, ["expedition-logs", "academic-journals"]),
  makeCase("wow-signal", "Wow!", "The Wow! Signal", "modern", "global", "event", "A stronger contextual explanation for the signal event that survives comparison with later candidates.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["academic-journals", "government-records"]),
  makeCase("tunguska", "Tunguska", "The Tunguska Event", "modern", "global", "event", "A public-facing evidence model that explains the accepted scenario and remaining open questions clearly.", { publicInterest: 4, sourceTrail: 5, clarity: 4, actionability: 2, noiseRisk: 3 }, ["academic-journals", "government-records"]),
  makeCase("hinterkaifeck", "Hinterkaifeck", "The Hinterkaifeck Murders", "modern", "europe", "event", "A source-grounded suspect and timeline analysis stronger than retold folklore.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 3, noiseRisk: 4 }, ["newspaper-archives", "legal-court-records"]),
  makeCase("ourang-medan", "Ourang Medan", "The SS Ourang Medan", "modern", "global", "event", "Documentation proving whether the ship incident rests on a real maritime record or a later legend cycle.", { publicInterest: 4, sourceTrail: 2, clarity: 3, actionability: 1, noiseRisk: 5 }, ["newspaper-archives", "academic-journals"]),
  makeCase("dancing-plague", "Dancing Plague", "The Dancing Plague of 1518", "early-modern", "europe", "event", "A source hierarchy that clarifies what contemporaries actually recorded about the outbreak.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["academic-journals", "local-history-societies"]),
  makeCase("devils-footprints", "Footprints", "The Devil's Footprints", "modern", "europe", "event", "A source audit that separates original testimony from escalating retellings.", { publicInterest: 3, sourceTrail: 3, clarity: 3, actionability: 2, noiseRisk: 5 }, ["newspaper-archives", "local-history-societies"]),
  makeCase("sea-peoples", "Sea Peoples", "The Sea Peoples", "ancient", "global", "event", "A stronger synthesis of who they were, where they came from, and how much is inference versus inscription.", { publicInterest: 4, sourceTrail: 4, clarity: 3, actionability: 1, noiseRisk: 3 }, ["academic-journals"]),
  makeCase("etruscan-language", "Etruscan", "The Etruscan Language", "ancient", "europe", "document", "A public-accessible roadmap to what is understood and what remains undeciphered.", { publicInterest: 3, sourceTrail: 5, clarity: 3, actionability: 1, noiseRisk: 2 }, ["academic-journals", "code-manuscript-collections"]),
  makeCase("indus-script", "Indus", "The Indus Script", "ancient", "global", "document", "A contextual breakthrough that links signs, language, and inscription function more convincingly.", { publicInterest: 5, sourceTrail: 5, clarity: 4, actionability: 2, noiseRisk: 3 }, ["academic-journals", "code-manuscript-collections"]),
  makeCase("lost-ninth-legion", "Ninth Legion", "The Fate of the Ninth Legion", "ancient", "europe", "disappearance", "A source-led case for what happened to the legion that avoids later fiction-driven assumptions.", { publicInterest: 4, sourceTrail: 3, clarity: 3, actionability: 1, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("varus-eagle", "Varus Eagle", "The Lost Eagle of Varus", "ancient", "europe", "artifact", "Evidence clarifying whether another legionary eagle remained unrecovered after Teutoburg narratives.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 1, noiseRisk: 3 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("genghis-khan-tomb", "Genghis", "The Tomb of Genghis Khan", "ancient", "global", "artifact", "A credible site identification consistent with historical, cultural, and archaeological constraints.", { publicInterest: 5, sourceTrail: 3, clarity: 4, actionability: 1, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("library-of-alexandria", "Alexandria", "The Lost Library of Alexandria", "ancient", "global", "artifact", "A clearer model of what was lost, when losses occurred, and whether any traceable holdings survived elsewhere.", { publicInterest: 5, sourceTrail: 3, clarity: 3, actionability: 1, noiseRisk: 4 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("montezuma-treasure", "Montezuma", "Montezuma's Treasure", "early-modern", "north-america", "artifact", "A source-backed transport or concealment trail for treasure stories linked to the conquest era.", { publicInterest: 4, sourceTrail: 2, clarity: 3, actionability: 2, noiseRisk: 5 }, ["local-history-societies", "academic-journals"]),
  makeCase("el-dorado", "El Dorado", "El Dorado", "early-modern", "global", "artifact", "A disciplined map of how a place, person, and ritual story became a sprawling treasure legend.", { publicInterest: 5, sourceTrail: 3, clarity: 2, actionability: 1, noiseRisk: 5 }, ["expedition-logs", "academic-journals"]),
  makeCase("paititi", "Paititi", "Paititi", "early-modern", "global", "artifact", "Evidence that ties the lost-city story to a specific historical tradition or geographic corridor.", { publicInterest: 4, sourceTrail: 2, clarity: 2, actionability: 1, noiseRisk: 5 }, ["expedition-logs", "academic-journals"]),
  makeCase("confederate-gold", "Confederate Gold", "The Lost Confederate Gold", "modern", "north-america", "artifact", "A documented money trail that beats postwar treasure lore.", { publicInterest: 4, sourceTrail: 3, clarity: 4, actionability: 3, noiseRisk: 4 }, ["government-records", "newspaper-archives", "legal-court-records"]),
  makeCase("dutch-schultz-treasure", "Schultz", "Dutch Schultz's Hidden Treasure", "modern", "north-america", "artifact", "A credible witness or map trail that points to a real hiding site instead of repeated legend.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 3, noiseRisk: 4 }, ["newspaper-archives", "local-history-societies"]),
  makeCase("man-in-iron-mask", "Iron Mask", "The Man in the Iron Mask", "early-modern", "europe", "disappearance", "A stronger identity case grounded in prison records and contemporary correspondence.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 4 }, ["academic-journals", "legal-court-records"]),
  makeCase("fulcanelli", "Fulcanelli", "The Identity of Fulcanelli", "modern", "europe", "document", "A provenance and authorship case that connects the writings to a real historical person.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 4 }, ["museum-library-catalogs", "academic-journals"]),
  makeCase("codex-gigas-pages", "Codex Gigas", "The Missing Pages of the Codex Gigas", "early-modern", "europe", "document", "A collection trail showing when and why the missing leaves were removed.", { publicInterest: 4, sourceTrail: 4, clarity: 5, actionability: 3, noiseRisk: 3 }, ["museum-library-catalogs", "academic-journals"]),
  makeCase("san-miguel-gualdape", "Gualdape", "San Miguel de Gualdape", "early-modern", "north-america", "disappearance", "Evidence narrowing the colony's location and what happened after collapse.", { publicInterest: 3, sourceTrail: 3, clarity: 4, actionability: 2, noiseRisk: 3 }, ["expedition-logs", "academic-journals"]),
  makeCase("helike", "Helike", "The Lost City of Helike", "ancient", "europe", "artifact", "A public-friendly synthesis of archaeological evidence and the older literary tradition.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 2 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("ubar", "Ubar", "Ubar or Iram of the Pillars", "ancient", "global", "artifact", "A source-led distinction between historical geography, archaeology, and later romantic legend.", { publicInterest: 4, sourceTrail: 3, clarity: 3, actionability: 1, noiseRisk: 4 }, ["academic-journals", "expedition-logs"]),
  makeCase("flight-19", "Flight 19", "Flight 19", "modern", "north-america", "expedition", "A grounded reconstruction of the navigation failure and what evidence might still sharpen the record.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 3, noiseRisk: 4 }, ["government-records", "newspaper-archives"]),
  makeCase("carroll-a-deering", "Deering", "The Carroll A. Deering", "modern", "north-america", "event", "A stronger explanation for the abandoned ship grounded in maritime records and context.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["expedition-logs", "government-records"]),
  makeCase("ss-waratah", "Waratah", "The SS Waratah", "modern", "global", "expedition", "A better loss model combining route conditions, wireless limits, and possible wreck evidence.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["expedition-logs", "government-records", "newspaper-archives"]),
  makeCase("mv-joyita", "Joyita", "The MV Joyita", "modern", "global", "event", "A source-backed account for why the vessel was found abandoned but still afloat.", { publicInterest: 3, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 3 }, ["government-records", "newspaper-archives"]),
  makeCase("babushka-lady", "Babushka", "The Babushka Lady", "modern", "north-america", "event", "A credible identification trail separating real witnesses from later false claims.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 4 }, ["government-records", "newspaper-archives"]),
  makeCase("harold-holt", "Harold Holt", "The Disappearance of Harold Holt", "modern", "global", "disappearance", "A cleaner explanation for the disappearance that respects known conditions and surviving evidence.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 2, noiseRisk: 4 }, ["government-records", "newspaper-archives"]),
  makeCase("martin-family", "Martin Family", "The Martin Family Disappearance", "modern", "north-america", "disappearance", "A better timeline and evidence map for the family's last known movements.", { publicInterest: 3, sourceTrail: 4, clarity: 5, actionability: 4, noiseRisk: 3 }, ["newspaper-archives", "government-records"]),
  makeCase("jack-the-ripper-letters", "Ripper", "The Jack the Ripper Letters", "modern", "europe", "document", "A cleaner authenticity and provenance model for the major letter clusters.", { publicInterest: 5, sourceTrail: 5, clarity: 4, actionability: 3, noiseRisk: 5 }, ["legal-court-records", "newspaper-archives", "museum-library-catalogs"]),
  makeCase("knights-templar-treasure", "Templars", "The Lost Treasure of the Knights Templar", "early-modern", "europe", "artifact", "Evidence tying treasure claims to a documented post-suppression movement rather than later myth.", { publicInterest: 5, sourceTrail: 2, clarity: 2, actionability: 1, noiseRisk: 5 }, ["academic-journals", "museum-library-catalogs"]),
  makeCase("yuba-county-five", "Yuba", "The Yuba County Five", "modern", "north-america", "event", "A more complete movement and decision timeline based on surviving records.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 3 }, ["newspaper-archives", "government-records"]),
  makeCase("black-dahlia", "Black Dahlia", "The Black Dahlia", "modern", "north-america", "event", "A suspect and evidence model that privileges documented material over retrospective theories.", { publicInterest: 5, sourceTrail: 5, clarity: 5, actionability: 3, noiseRisk: 5 }, ["newspaper-archives", "legal-court-records"]),
  makeCase("julia-wallace", "Julia Wallace", "The Julia Wallace Murder", "modern", "europe", "event", "A tighter reconstruction of the route, telephone lead, and opportunity window.", { publicInterest: 3, sourceTrail: 4, clarity: 5, actionability: 3, noiseRisk: 3 }, ["newspaper-archives", "legal-court-records"]),
  makeCase("axeman-new-orleans", "Axeman", "The Axeman of New Orleans", "modern", "north-america", "event", "A source-led suspect and pattern review that filters out later embellishment.", { publicInterest: 4, sourceTrail: 4, clarity: 4, actionability: 3, noiseRisk: 4 }, ["newspaper-archives", "legal-court-records"])
];

const researchBriefs = {
  "alexander-tomb": {
    hook: "Mythic scale and instant recognition make this a prestige case, but it needs strong anti-sensational guardrails.",
    whyItMatters: "People immediately understand the question, which makes it powerful for brand identity even if it is not the easiest early win.",
    launchAngle: "Huge attention draw, better as a credibility anchor than a first solvable community mission.",
    publicMissions: ["Compile ancient burial-transfer references into one timeline.", "Map candidate sites against excavation history.", "Separate primary references from modern recycled claims."],
    evidenceSignals: ["Cross-source agreement on burial movement.", "Material context consistent with a royal tomb.", "A modern site claim supported by more than one evidence class."],
    constraints: ["High sensationalism risk.", "Institutional archaeology limits public action.", "Ancient sources leave wide interpretive gaps."]
  },
  "gardner-heist": {
    hook: "A famous theft with identifiable objects, strong visuals, and decades of public fascination.",
    whyItMatters: "This is one of the best attention magnets for the whole platform because the missing objects are concrete and memorable.",
    launchAngle: "Headline-grade mystery with a clear public mission around timeline and custody mapping.",
    publicMissions: ["Build a sighting and rumor map with sources.", "Collect court and interview references to transport routes.", "Group recurring names, places, and storage descriptions."],
    evidenceSignals: ["Independent mentions of the same middleman.", "Storage-site details tied to real properties.", "Records that connect rumor to dateable movement."],
    constraints: ["Massive noise volume.", "High hoax potential.", "Needs moderation before public tip amplification."]
  },
  "amber-room": {
    hook: "Big wartime stakes, beautiful object, and a story people instantly recognize as cinematic.",
    whyItMatters: "It pairs glamour with real archive work, which makes it ideal for explaining how your platform thinks.",
    launchAngle: "Excellent feature case for archive-driven sleuthing.",
    publicMissions: ["Gather transport and bunker references into one board.", "Tag repeated locations and shipment mentions.", "Mark which claims rely on wartime paperwork versus rumor."],
    evidenceSignals: ["Crate or movement references.", "Postwar inspection notes linked to real sites.", "Inventories placing pieces after the accepted last sighting."],
    constraints: ["Multilingual source base.", "Many weak theories.", "Likely needs expert translation support."]
  },
  roanoke: {
    hook: "Iconic historical mystery with broad public familiarity and a very teachable evidence gap.",
    whyItMatters: "It shows how the platform can handle a famous case without collapsing into folklore repetition.",
    launchAngle: "Strong brand case, especially if framed around evidence discipline instead of treasure vibes.",
    publicMissions: ["Compare maps and settlement references.", "Tag primary versus secondary retellings.", "Track museum, dig, and archive resources the public can learn from."],
    evidenceSignals: ["Artifacts with solid provenance.", "Named relocation references.", "Independent records pointing to survival or movement."],
    constraints: ["Historically sensitive.", "Archaeology limits fast public wins.", "Easy for public discussion to outrun the evidence."]
  },
  "beale-ciphers": {
    hook: "Internet-native participation case with a clear invitation for ordinary people to contribute from home.",
    whyItMatters: "This is one of your best community-building cases because the barrier to entry is low.",
    launchAngle: "A smart candidate for early participation without pretending the treasure story is already proven.",
    publicMissions: ["Collect variant texts and publication history.", "Map provenance claims to actual owners and dates.", "Separate code analysis from treasure lore."],
    evidenceSignals: ["Traceable early print references.", "A defensible key source.", "Continuity between text versions rather than isolated retellings."],
    constraints: ["Could resolve into hoax analysis.", "Easy to attract low-value brute force chatter.", "Needs a visible evidence rubric."]
  },
  "voynich-manuscript": {
    hook: "High curiosity, strong visuals, and almost endless content potential if moderated well.",
    whyItMatters: "It brings readers in fast, but the platform has to reward disciplined context over pattern-matching theatrics.",
    launchAngle: "Excellent editorial flagship, weaker as a fast-win investigation.",
    publicMissions: ["Index serious theories with citations.", "Track manuscript features against actual comparisons.", "Publish what has already been ruled out."],
    evidenceSignals: ["Ownership continuity.", "Credible manuscript parallels.", "Context clues about workshop or function."],
    constraints: ["Huge quantity of low-quality theories.", "Needs expert framing.", "Long horizon for genuine progress."]
  },
  "amelia-earhart": {
    hook: "One of the biggest public-facing disappearance cases in modern history.",
    whyItMatters: "It has a built-in audience and strong source availability, which makes it good for both attention and rigorous case structure.",
    launchAngle: "Strong launch-shortlist material, but only with careful theory moderation.",
    publicMissions: ["Map route evidence by source type.", "Separate radio evidence from later speculation.", "Track artifact claims with provenance notes."],
    evidenceSignals: ["Dateable route records.", "Authenticated communications evidence.", "Physical finds with strong chain of custody."],
    constraints: ["Theory overload.", "Search history is already crowded.", "Public debate can become tribal fast."]
  },
  "db-cooper": {
    hook: "Famous, compact, and easy for new visitors to understand immediately.",
    whyItMatters: "This case is built for a structured lead board because the core question is crisp and the evidence classes are clear.",
    launchAngle: "Very strong launch-shortlist case.",
    publicMissions: ["Map suspect claims against actual evidence.", "Track geography of recovered material and route theory.", "Separate high-confidence facts from story drift."],
    evidenceSignals: ["Identity links tied to known evidence.", "Route models consistent with physical finds.", "Documented rather than retrospective witness chains."],
    constraints: ["Huge rumor ecosystem.", "Many recycled suspect theories.", "Needs strong fact labeling."]
  },
  "mary-celeste": {
    hook: "Short, eerie, and famous enough to pull people in quickly.",
    whyItMatters: "It is excellent for teaching the audience what a source-first mystery brief looks like.",
    launchAngle: "Good balance of recognizability and manageable scope.",
    publicMissions: ["Build the abandonment timeline from maritime records.", "Compare cargo, weather, and ship-condition evidence.", "Flag which popular details were later added."],
    evidenceSignals: ["Primary maritime reports.", "Contemporary insurance or inquiry records.", "Narrative details that appear early rather than late."],
    constraints: ["Victorian embellishment distorts memory.", "Many modern retellings add false details.", "May end with best-fit explanation, not total certainty."]
  },
  "dyatlov-pass": {
    hook: "A modern case with strong atmosphere and a lot of source material.",
    whyItMatters: "It can attract attention, but it also tests whether the platform can handle a heavily mythologized case responsibly.",
    launchAngle: "Best used with a clear evidence ladder and anti-conspiracy framing.",
    publicMissions: ["Build an evidence hierarchy by source quality.", "Track physical findings against proposed explanations.", "Archive the evolution of the case narrative over time."],
    evidenceSignals: ["Consistent use of original records.", "Environmental explanations matched to known evidence.", "Claims that survive cross-checking."],
    constraints: ["Conspiracy content dominates search interest.", "Public expectations may favor spectacle over rigor.", "Needs careful editorial voice."]
  },
  "flannan-isles": {
    hook: "Compact maritime mystery with strong atmosphere and a manageable source footprint.",
    whyItMatters: "Cases like this help teach users how to do careful reconstruction instead of wild theorizing.",
    launchAngle: "A great early editorial case, and possibly a clean public-facing feature.",
    publicMissions: ["Collect every near-contemporary report.", "Map lighthouse operations context.", "Mark which details are later embellishments."],
    evidenceSignals: ["Early and stable witness/report details.", "Operational records tied to weather and site conditions.", "Consistent timeline evidence."],
    constraints: ["Popular retellings mutate the facts.", "Limited evidence base.", "Likely outcome is better explanation rather than a dramatic reveal."]
  },
  "crown-jewels-ireland": {
    hook: "Elegant, specific, and genuinely built around a missing-object problem.",
    whyItMatters: "This is a very strong case for your platform because the missing piece is concrete and the record set is likely tractable.",
    launchAngle: "One of the better combinations of solvability, story quality, and public interest.",
    publicMissions: ["Collect inquiry and court references.", "Map named insiders and access points.", "Separate official suspicion from later rumor."],
    evidenceSignals: ["Documented access opportunities.", "Named suspects appearing across source types.", "Chain-of-custody clues for disposal or resale."],
    constraints: ["Historical records may still leave gaps.", "Elite social rumor can muddy facts.", "Requires disciplined timeline work."]
  },
  "honjo-masamune": {
    hook: "A single legendary object with clear emotional pull and a finite search question.",
    whyItMatters: "This case feels adventurous without being completely shapeless.",
    launchAngle: "Good medium-risk feature case.",
    publicMissions: ["Track postwar surrender and transfer records.", "Compare sword-collection references across decades.", "Tag which sightings have provenance versus hearsay."],
    evidenceSignals: ["Transfer records.", "Collection inventories.", "Repeatable identifiers tied to the sword."],
    constraints: ["Limited direct evidence.", "High myth pressure.", "Global collector context complicates verification."]
  },
  "just-judges": {
    hook: "An art theft case with a single missing masterpiece and a narrow evidence target.",
    whyItMatters: "This is one of the cleanest examples of the platform's core idea: define the missing piece and map leads toward it.",
    launchAngle: "Excellent editorial and public-education case.",
    publicMissions: ["Map theft, ransom, and later sighting claims.", "Catalog provenance references.", "Tag which details trace to original investigation material."],
    evidenceSignals: ["Stable post-theft references.", "Named intermediaries with multiple source mentions.", "Physical or documentary trail beyond anecdote."],
    constraints: ["Case age limits witness value.", "Some details are over-recycled.", "Likely progress comes from archives, not field search."]
  },
  "peking-man-fossils": {
    hook: "Important scientific loss with a real transport mystery at its core.",
    whyItMatters: "It broadens the platform beyond treasure narratives into lost scientific heritage.",
    launchAngle: "Strong research case, moderate public-attention case.",
    publicMissions: ["Track wartime movement references.", "Compare museum and military paperwork.", "Tag conflicts between later retellings."],
    evidenceSignals: ["Shipment references.", "Institutional custody records.", "Consistent wartime movement timeline."],
    constraints: ["Potentially sparse archival trail.", "International record search required.", "May remain unresolved but better bounded."]
  },
  "phaistos-disc": {
    hook: "A compact ancient text mystery with strong visual identity.",
    whyItMatters: "It gives the platform an ancient-world case without demanding impossible promises.",
    launchAngle: "Good supporting prestige case, not a first mass-participation one.",
    publicMissions: ["Map scholarly theories by evidence type.", "Explain competing script-context models.", "Track what is consensus and what is not."],
    evidenceSignals: ["Contextual parallels from the same period.", "Strong provenance and find-context review.", "Linguistic arguments that fit the artifact constraints."],
    constraints: ["Specialist heavy.", "Low direct public actionability.", "Easy for amateur codebreaking to outrun evidence."]
  },
  "rohonc-codex": {
    hook: "A lesser-known manuscript puzzle that can reward serious curation.",
    whyItMatters: "Cases like this help the platform feel deeper than a list of the usual top-ten mysteries.",
    launchAngle: "Good research-queue case, probably not first-wave public launch.",
    publicMissions: ["Collect provenance references.", "Compare image, symbol, and transcription resources.", "Tag claims by source quality."],
    evidenceSignals: ["Ownership continuity.", "Internal textual consistency.", "Arguments grounded in manuscript history."],
    constraints: ["Lower mainstream attention.", "Competing theories are hard to evaluate quickly.", "Needs careful onboarding for readers."]
  },
  "kryptos-k4": {
    hook: "Clear challenge structure, famous enough to attract solvers, and limited enough to keep a page focused.",
    whyItMatters: "This is one of your best examples of a participatory mystery with guardrails.",
    launchAngle: "A very good public-challenge case.",
    publicMissions: ["Catalog credible solution attempts.", "Compare clue usage and official hints.", "Separate mathematically elegant ideas from evidentially grounded ones."],
    evidenceSignals: ["Fits known hints.", "Matches construction context.", "Explains text behavior cleanly."],
    constraints: ["Popular with solvers already.", "Easy to drown in low-signal submissions.", "Needs strict submission standards."]
  },
  rongorongo: {
    hook: "An undeciphered script with real scholarly depth and good educational potential.",
    whyItMatters: "It gives you a serious language-and-script lane without leaning on internet folklore.",
    launchAngle: "Best as a credibility-building research case.",
    publicMissions: ["Inventory serious scholarship and surviving tablets.", "Explain what is known about reading order and context.", "Flag repeated myths."],
    evidenceSignals: ["Tablet-context consistency.", "Historically grounded language models.", "Comparisons that respect the surviving corpus."],
    constraints: ["Specialist terrain.", "Lower public actionability.", "Needs strong editorial explanation."]
  },
  "franklin-final-record": {
    hook: "Large public awareness, strong archives, and a crisp missing-piece question.",
    whyItMatters: "This is a model case for your platform because it shows how one missing document or evidence bridge can matter enormously.",
    launchAngle: "Very strong research and storytelling case.",
    publicMissions: ["Map known notes, logs, and testimony.", "Track artifact recoveries against chronology.", "Mark where the final narrative gap actually begins."],
    evidenceSignals: ["Document continuity.", "Dateable site finds.", "Independent confirmations of route decisions."],
    constraints: ["Extensive existing scholarship.", "Needs clear distinction between solved and unsolved portions.", "Public may over-assume total mystery."]
  },
  "percy-fawcett": {
    hook: "Adventure-story energy with a real historical core and a lot of public recognition.",
    whyItMatters: "It fits your cinematic inspiration while still allowing a disciplined research frame.",
    launchAngle: "Strong attention case, moderate solvability case.",
    publicMissions: ["Rebuild the route from expedition records.", "Track later sighting claims by source quality.", "Separate Fawcett's ideas from later lost-city myth inflation."],
    evidenceSignals: ["Stable route chronology.", "Contemporary or near-contemporary witness trail.", "Claims that fit terrain and logistics."],
    constraints: ["Legend growth distorts the evidence.", "Field verification is difficult.", "Public may focus on spectacle over source quality."]
  },
  "flight-19": {
    hook: "Famous, compact, and easy to explain in one sentence.",
    whyItMatters: "It can attract attention fast while also modeling how your site handles heavily mythologized cases.",
    launchAngle: "Good shortlist case if framed as evidence reconstruction, not paranormal bait.",
    publicMissions: ["Map training mission details and weather conditions.", "Track which Bermuda Triangle claims are later additions.", "Compare official findings with later retellings."],
    evidenceSignals: ["Primary flight records.", "Stable chronology.", "Explanations that fit training, radio, and navigation context."],
    constraints: ["Heavy mythology burden.", "People may arrive expecting paranormal conclusions.", "Needs very clear fact labels."]
  },
  "ss-waratah": {
    hook: "A vanished passenger ship gives the case an immediate emotional and narrative shape.",
    whyItMatters: "This is a strong maritime mystery with a finite evidence problem and decent source potential.",
    launchAngle: "Good mid-tier feature case.",
    publicMissions: ["Collect route, weather, and sighting references.", "Compare wireless and cargo context.", "Map search history and wreck claims."],
    evidenceSignals: ["Stable route reconstruction.", "Dateable wreck evidence.", "Claims supported by maritime documentation."],
    constraints: ["Ocean-loss cases always leave large uncertainty.", "Search claims can become noisy.", "May end with probabilistic rather than definitive answers."]
  },
  "judge-crater": {
    hook: "Classic disappearance with broad archive coverage and a clean evidence question.",
    whyItMatters: "This is one of the best archive-led cases in the intake and is very aligned with crowd-supported document work.",
    launchAngle: "Strong research queue case, possibly a later launch candidate with your approval.",
    publicMissions: ["Build the final-movements timeline.", "Collect newspaper contradictions.", "Separate documented leads from lore."],
    evidenceSignals: ["Stable timeline anchors.", "Independent witness overlap.", "Records that narrow motive or destination."],
    constraints: ["Old press coverage can be messy.", "Lots of recycled theories.", "Needs careful chronology."]
  },
  "barbara-newhall-follett": {
    hook: "Emotionally resonant and surprisingly concrete in terms of missing records and final movements.",
    whyItMatters: "This feels solvable enough to justify serious attention without overpromising.",
    launchAngle: "One of the better lower-noise research cases.",
    publicMissions: ["Collect final correspondence and sightings.", "Map marriage and travel context.", "Tag which claims are primary-source supported."],
    evidenceSignals: ["Traceable travel records.", "Reliable witness overlap.", "Document trail beyond family retelling."],
    constraints: ["Some records may simply be lost.", "Public awareness is lower than blockbuster cases.", "Needs careful human framing."]
  }
};

const reviewKits = {
  "gardner-heist": {
    timeline: [
      { date: "1903", title: "Museum opens in Boston", detail: "Isabella Stewart Gardner's museum opens with a highly personal collection and a display philosophy that later shapes the emotional impact of the theft." },
      { date: "March 18, 1990", title: "The theft takes place", detail: "Two men posing as police enter the museum, restrain guards, and steal 13 works in one of the most infamous art heists in history." },
      { date: "1990s-2010s", title: "Suspect networks emerge", detail: "Investigators repeatedly connect the case to organized-crime circles, but no recovery path proves durable enough to close the loop." },
      { date: "Today", title: "The key gap remains custody", detail: "The strongest missing piece is still a credible chain linking the art to a storage site, broker, or transfer route." }
    ],
    references: [
      { label: "Gardner Museum theft overview", url: "https://www.gardnermuseum.org/about/theft-story", kind: "official" },
      { label: "Museum investigation page", url: "https://www.gardnermuseum.org/about/theft", kind: "official" },
      { label: "Wikipedia case summary", url: "https://en.wikipedia.org/wiki/Isabella_Stewart_Gardner_Museum_theft", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: Gardner heist", url: "https://podcasts.apple.com/us/search?term=Gardner%20museum%20heist", kind: "podcast" },
      { label: "YouTube search: Gardner heist documentary", url: "https://www.youtube.com/results?search_query=Gardner+museum+heist+documentary", kind: "youtube" },
      { label: "IMDb: This Is a Robbery", url: "https://www.imdb.com/title/tt14223858/", kind: "tv" }
    ]
  },
  "beale-ciphers": {
    timeline: [
      { date: "1885", title: "Pamphlet popularizes the mystery", detail: "The Beale Papers pamphlet spreads the cipher story and becomes the main vessel for later versions of the legend." },
      { date: "Early 1900s onward", title: "Treasure and code theories multiply", detail: "Public fascination grows, but the provenance questions become just as important as the cipher itself." },
      { date: "Modern era", title: "Home solvers keep returning", detail: "The case remains attractive because almost anyone can participate from home with text comparison and provenance work." },
      { date: "Current review focus", title: "Provenance matters most", detail: "The strongest route forward is still proving whether the unsolved texts rest on real historical foundations." }
    ],
    references: [
      { label: "Wikipedia: Beale ciphers", url: "https://en.wikipedia.org/wiki/Beale_ciphers", kind: "reference" },
      { label: "Britannica: Beale Papers", url: "https://www.britannica.com/topic/Beale-Papers", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: Beale ciphers", url: "https://podcasts.apple.com/us/search?term=Beale%20ciphers", kind: "podcast" },
      { label: "YouTube search: Beale ciphers documentary", url: "https://www.youtube.com/results?search_query=Beale+ciphers+documentary", kind: "youtube" }
    ]
  },
  "amelia-earhart": {
    timeline: [
      { date: "1932", title: "Earhart becomes globally iconic", detail: "Her solo transatlantic flight cements her public profile and raises the stakes of any later disappearance." },
      { date: "July 2, 1937", title: "Final world-flight leg fails", detail: "Earhart and Fred Noonan disappear en route to Howland Island, creating one of the most discussed aviation mysteries ever." },
      { date: "1937-present", title: "Competing theories divide the case", detail: "Crash-and-sink, castaway, capture, and artifact-driven theories compete for attention, often with very uneven evidence quality." },
      { date: "Current review focus", title: "Route evidence is everything", detail: "Any new progress depends on credible navigation, radio, and provenance data rather than theory volume." }
    ],
    references: [
      { label: "HISTORY: Amelia Earhart", url: "https://www.history.com/topics/exploration/amelia-earhart", kind: "reference" },
      { label: "HISTORY: What Happened to Amelia Earhart?", url: "https://www.history.com/topics/exploration/what-happened-to-amelia-earhart", kind: "reference" },
      { label: "Wikipedia: Amelia Earhart disappearance", url: "https://en.wikipedia.org/wiki/Amelia_Earhart_disappearance_theories", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: Amelia Earhart", url: "https://podcasts.apple.com/us/search?term=Amelia%20Earhart", kind: "podcast" },
      { label: "YouTube search: Amelia Earhart documentary", url: "https://www.youtube.com/results?search_query=Amelia+Earhart+documentary", kind: "youtube" },
      { label: "IMDb: Amelia", url: "https://www.imdb.com/title/tt1129442/", kind: "movie" }
    ]
  },
  "db-cooper": {
    timeline: [
      { date: "November 24, 1971", title: "Flight 305 is hijacked", detail: "A man using the name Dan Cooper extorts ransom money, releases passengers, and parachutes from the aircraft." },
      { date: "1970s-1980s", title: "Federal investigation expands", detail: "The case becomes one of the FBI's most famous unsolved investigations, generating years of suspects and evidence review." },
      { date: "2016", title: "Active FBI investigation closes", detail: "The FBI shifts resources away from the case but preserves the material for future evidence and public reference." },
      { date: "Current review focus", title: "Identity still beats theory", detail: "The biggest missing piece remains a hard connection between Cooper and a real person, route, or evidence trail." }
    ],
    references: [
      { label: "FBI: D.B. Cooper hijacking", url: "https://www.fbi.gov/history/famous-cases/db-cooper-hijacking", kind: "official" },
      { label: "FBI Vault records", url: "https://vault.fbi.gov/D-B-Cooper%20/", kind: "official" },
      { label: "HISTORY overview", url: "https://www.history.com/articles/who-was-d-b-cooper", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: D.B. Cooper", url: "https://podcasts.apple.com/us/search?term=D.B.%20Cooper", kind: "podcast" },
      { label: "YouTube search: D.B. Cooper documentary", url: "https://www.youtube.com/results?search_query=D.B.+Cooper+documentary", kind: "youtube" },
      { label: "IMDb: D.B. Cooper: The Real Story", url: "https://www.imdb.com/title/tt9170500/", kind: "tv" }
    ]
  },
  "mary-celeste": {
    timeline: [
      { date: "November 7, 1872", title: "The ship leaves New York", detail: "The Mary Celeste departs for Genoa carrying industrial alcohol and a small complement of passengers and crew." },
      { date: "December 1872", title: "The ship is found abandoned", detail: "The vessel is discovered adrift near the Azores, seaworthy but deserted, with the lifeboat gone." },
      { date: "Late 1800s onward", title: "Fiction distorts the case", detail: "The mystery becomes famous in part because later retellings add details and drama that obscure the original record." },
      { date: "Current review focus", title: "Rebuild the cleanest narrative", detail: "The strongest work now is separating the salvage-hearing record from the many embellished versions." }
    ],
    references: [
      { label: "Britannica: Mary Celeste", url: "https://www.britannica.com/topic/Mary-Celeste", kind: "reference" },
      { label: "Wikipedia: Mary Celeste", url: "https://en.wikipedia.org/wiki/Mary_Celeste", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: Mary Celeste", url: "https://podcasts.apple.com/us/search?term=Mary%20Celeste", kind: "podcast" },
      { label: "YouTube search: Mary Celeste documentary", url: "https://www.youtube.com/results?search_query=Mary+Celeste+documentary", kind: "youtube" },
      { label: "IMDb: The True Story of the Mary Celeste", url: "https://www.imdb.com/title/tt1145953/", kind: "tv" }
    ]
  },
  "crown-jewels-ireland": {
    timeline: [
      { date: "1907", title: "The jewels vanish", detail: "The regalia disappears from Dublin Castle, transforming a symbolic state collection into a long-running theft mystery." },
      { date: "1907-1908", title: "Inquiry and scandal follow", detail: "Official investigations probe access, negligence, and insider possibilities, but no definitive recovery path emerges." },
      { date: "20th century", title: "The case persists in historical memory", detail: "The theft remains one of the most elegant missing-object cases because the missing piece is still so concrete." },
      { date: "Current review focus", title: "Track access and disposal", detail: "The strongest route forward is still mapping insider access to any credible resale or concealment chain." }
    ],
    references: [
      { label: "Wikipedia: Crown Jewels of Ireland", url: "https://en.wikipedia.org/wiki/Jewels_of_the_Irish_Crown", kind: "reference" },
      { label: "Britannica: Dublin Castle", url: "https://www.britannica.com/place/Dublin-Castle", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: Crown Jewels of Ireland", url: "https://podcasts.apple.com/us/search?term=Crown%20Jewels%20of%20Ireland", kind: "podcast" },
      { label: "YouTube search: Crown Jewels of Ireland documentary", url: "https://www.youtube.com/results?search_query=Crown+Jewels+of+Ireland+documentary", kind: "youtube" }
    ]
  },
  "flight-19": {
    timeline: [
      { date: "December 5, 1945", title: "Routine training mission begins", detail: "Five Navy Avengers leave Fort Lauderdale on a navigation exercise that should have taken only a few hours." },
      { date: "December 5, 1945", title: "Navigation confusion sets in", detail: "Radio messages suggest compass trouble and directional uncertainty, which later becomes the core of the mystery." },
      { date: "Postwar era", title: "Bermuda Triangle mythology grows", detail: "Later retellings fold the case into paranormal storytelling, often overshadowing the operational and weather evidence." },
      { date: "Current review focus", title: "Strip away the mythology", detail: "The best review work is rebuilding the flight from training, weather, and radio context rather than mystery branding." }
    ],
    references: [
      { label: "HISTORY: Flight 19", url: "https://www.history.com/articles/the-mysterious-disappearance-of-flight-19", kind: "reference" },
      { label: "Wikipedia: Flight 19", url: "https://en.wikipedia.org/wiki/Flight_19", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: Flight 19", url: "https://podcasts.apple.com/us/search?term=Flight%2019", kind: "podcast" },
      { label: "YouTube search: Flight 19 documentary", url: "https://www.youtube.com/results?search_query=Flight+19+documentary", kind: "youtube" }
    ]
  },
  "barbara-newhall-follett": {
    timeline: [
      { date: "1920s", title: "Child literary fame arrives early", detail: "Barbara Newhall Follett becomes well known as a young writer, making her later disappearance especially haunting." },
      { date: "December 1939", title: "She disappears after leaving home", detail: "Barbara leaves after a marital dispute and is never reliably documented again." },
      { date: "Mid-20th century", title: "The record stays frustratingly thin", detail: "The case never develops the evidence volume of major criminal mysteries, which is part of why it still feels potentially tractable." },
      { date: "Current review focus", title: "Look for the next trace", detail: "This is one of the lower-noise cases where travel, correspondence, and local-record work could still matter." }
    ],
    references: [
      { label: "Wikipedia: Barbara Newhall Follett", url: "https://en.wikipedia.org/wiki/Barbara_Newhall_Follett", kind: "reference" },
      { label: "Atlas Obscura overview", url: "https://www.atlasobscura.com/articles/barbara-newhall-follett-disappearance", kind: "reference" }
    ],
    media: [
      { label: "Podcast search: Barbara Newhall Follett", url: "https://podcasts.apple.com/us/search?term=Barbara%20Newhall%20Follett", kind: "podcast" },
      { label: "YouTube search: Barbara Newhall Follett", url: "https://www.youtube.com/results?search_query=Barbara+Newhall+Follett", kind: "youtube" }
    ]
  }
};

const publicCaseBriefs = {
  "gardner-heist": {
    acceptedFacts: [
      "Thirteen works were stolen from the Isabella Stewart Gardner Museum in the early hours of March 18, 1990.",
      "The thieves gained entry by posing as police officers responding to a disturbance.",
      "The guards were restrained and the thieves remained in the museum for 81 minutes.",
      "The works have not been recovered, and the museum still coordinates with law enforcement and the public for leads."
    ],
    majorTheories: [
      "The theft was carried out by organized criminals who expected to use the art as leverage rather than sell it openly.",
      "The works moved through regional criminal networks and were later hidden or fragmented into separate custody paths.",
      "Insider knowledge or protocol weaknesses made the museum vulnerable even if no insider directly joined the theft."
    ],
    helpActions: [
      "Trace named intermediaries, locations, and timeline overlaps across archived reporting and court material.",
      "Collect source-backed mentions of storage sites, broker attempts, or transport routes instead of rumor summaries.",
      "Surface overlooked local reporting that may connect people, places, and dates already in the record."
    ],
    evidenceThreshold: [
      "A verifiable document, image, or testimony tying one stolen work to a real person or storage location.",
      "Independent sources naming the same intermediary or transfer location with dateable context.",
      "Evidence strong enough to narrow the custody chain, not just repeat a longstanding rumor."
    ],
    citations: [
      { title: "Gardner Museum: Theft story", url: "https://www.gardnermuseum.org/about/theft-story", confidence: "high", status: "accepted" },
      { title: "Gardner Museum: Ongoing investigation", url: "https://www.gardnermuseum.org/about/theft", confidence: "high", status: "accepted" },
      { title: "IMDb: This Is a Robbery", url: "https://www.imdb.com/title/tt14223858/", confidence: "medium", status: "context" }
    ]
  },
  "beale-ciphers": {
    acceptedFacts: [
      "The Beale mystery became widely known through the published Beale Papers pamphlet in the 19th century.",
      "One of the ciphers has been interpreted using the Declaration of Independence as a key, while the others remain unsolved.",
      "The provenance of the entire story remains one of the most important unresolved parts of the case.",
      "The case attracts repeated decoding attempts, but many do not meaningfully address provenance."
    ],
    majorTheories: [
      "The ciphers describe a real buried treasure but lack the missing key needed to decode the remaining texts.",
      "The story is at least partly a literary or commercial fabrication built around one solved text and broader mystery appeal.",
      "The strongest path forward is not codebreaking alone, but proving the publication and ownership history of the documents."
    ],
    helpActions: [
      "Collect every early printed version and note textual differences.",
      "Trace named owners, publishers, and locations tied to the Beale pamphlet story.",
      "Separate serious provenance work from speculative treasure mapping."
    ],
    evidenceThreshold: [
      "An earlier or clearer provenance record for the documents or pamphlet.",
      "A key source that can be historically linked to the unsolved texts.",
      "A documented chain that shows the mystery existed before later retellings magnified it."
    ],
    citations: [
      { title: "Wikipedia: Beale ciphers", url: "https://en.wikipedia.org/wiki/Beale_ciphers", confidence: "medium", status: "contested" },
      { title: "Britannica: Beale Papers", url: "https://www.britannica.com/topic/Beale-Papers", confidence: "medium", status: "context" }
    ]
  },
  "db-cooper": {
    acceptedFacts: [
      "A man using the name Dan Cooper hijacked Northwest Orient Flight 305 on November 24, 1971.",
      "He obtained ransom money and parachutes, then jumped from the aircraft during the onward flight.",
      "The hijacker was never conclusively identified, and the FBI later ended active investigation while preserving the record.",
      "The case remains the only unsolved skyjacking of its kind in U.S. aviation history."
    ],
    majorTheories: [
      "Cooper died during or shortly after the jump, which would explain the absence of later confirmed movement.",
      "Cooper survived and blended back into ordinary life under another identity.",
      "One of the named suspects is close to the truth, but no case has yet crossed the evidentiary threshold."
    ],
    helpActions: [
      "Map suspect claims against actual evidence rather than popularity.",
      "Trace route, weather, parachute, and recovered-money details in one clean evidence board.",
      "Compare official records with later suspect narratives for contradictions."
    ],
    evidenceThreshold: [
      "A defensible identity link tied to known physical or documentary evidence.",
      "A route or survival theory that fits the established record better than alternatives.",
      "Material strong enough to narrow suspect space rather than expand it."
    ],
    citations: [
      { title: "FBI: D.B. Cooper hijacking", url: "https://www.fbi.gov/history/famous-cases/db-cooper-hijacking", confidence: "high", status: "accepted" },
      { title: "FBI Vault records", url: "https://vault.fbi.gov/D-B-Cooper%20/", confidence: "high", status: "accepted" },
      { title: "IMDb: D.B. Cooper: The Real Story", url: "https://www.imdb.com/title/tt9170500/", confidence: "medium", status: "context" }
    ]
  },
  "mary-celeste": {
    acceptedFacts: [
      "The Mary Celeste left New York in November 1872 bound for Genoa carrying industrial alcohol.",
      "The vessel was later found abandoned near the Azores in a disheveled but seaworthy condition.",
      "The ship's lifeboat was missing and the final log entry predated discovery by several days.",
      "No definitive explanation for the disappearance of those on board has been proven."
    ],
    majorTheories: [
      "The captain and crew temporarily abandoned ship during an emergency and were unable to return.",
      "Fumes or cargo-related fears prompted a precautionary evacuation that became fatal.",
      "The strongest modern challenge is not inventing a new dramatic theory, but stripping away false details added by later storytelling."
    ],
    helpActions: [
      "Compare salvage hearing records with popular retellings.",
      "Track which dramatic details appear in early sources versus much later versions.",
      "Build the cleanest source-backed timeline of the final voyage and discovery."
    ],
    evidenceThreshold: [
      "Primary-source clarification of ship condition, weather, or cargo hazard context.",
      "Evidence that explains why abandonment was rational in the moment.",
      "A cleaner narrative that reduces uncertainty honestly rather than pretending total certainty."
    ],
    citations: [
      { title: "Britannica: Mary Celeste", url: "https://www.britannica.com/topic/Mary-Celeste", confidence: "high", status: "accepted" },
      { title: "Wikipedia: Mary Celeste", url: "https://en.wikipedia.org/wiki/Mary_Celeste", confidence: "medium", status: "context" },
      { title: "IMDb: The True Story of the Mary Celeste", url: "https://www.imdb.com/title/tt1145953/", confidence: "medium", status: "context" }
    ]
  },
  "crown-jewels-ireland": {
    acceptedFacts: [
      "The Irish Crown Jewels disappeared from Dublin Castle in 1907.",
      "The theft triggered scandal, inquiry, and long-term suspicion around access and responsibility.",
      "The jewels were never recovered and no definitive disposal chain was established.",
      "The case remains one of the clearest historical missing-object mysteries in the shortlist."
    ],
    majorTheories: [
      "The jewels were stolen by someone with privileged access or knowledge of security weaknesses.",
      "The theft involved social or institutional shielding that kept the truth from surfacing cleanly.",
      "The jewels were quickly broken up or moved into a private channel that erased their public trace."
    ],
    helpActions: [
      "Map official inquiry records against press coverage and named insiders.",
      "Compare access opportunities, missing time windows, and later rumor sources.",
      "Search for disposal, resale, or inheritance clues rather than only retelling the scandal."
    ],
    evidenceThreshold: [
      "A document or correspondence trail that links access to a plausible disposal route.",
      "Independent confirmation of the same suspect path across more than one source type.",
      "Evidence that narrows who could have handled the jewels after the theft."
    ],
    citations: [
      { title: "Wikipedia: Irish Crown Jewels", url: "https://en.wikipedia.org/wiki/Irish_Crown_Jewels", confidence: "medium", status: "accepted" },
      { title: "Wikipedia: Dublin Castle context", url: "https://en.wikipedia.org/wiki/Dublin_Castle", confidence: "medium", status: "context" }
    ]
  },
  "barbara-newhall-follett": {
    acceptedFacts: [
      "Barbara Newhall Follett became known early in life as a gifted writer.",
      "She disappeared in December 1939 after leaving home following a marital dispute.",
      "No definitive trace of her after that departure has been widely accepted.",
      "Compared with many famous mysteries, the case has a thinner but potentially more tractable record trail."
    ],
    majorTheories: [
      "She started a new life under another identity and vanished by choice.",
      "She encountered harm shortly after leaving and the record simply never recovered the trail.",
      "The most promising path may be overlooked travel, local-reporting, or records-based traces rather than sensational theory."
    ],
    helpActions: [
      "Search local archives, travel records, and regional papers for overlooked mentions after 1939.",
      "Map her final known correspondence, movements, and social network cleanly.",
      "Separate documented family reporting from later speculation."
    ],
    evidenceThreshold: [
      "A reliable record placing her after the accepted disappearance point.",
      "Independent corroboration of a travel, residence, or employment lead.",
      "Material strong enough to extend the timeline rather than simply reopen speculation."
    ],
    citations: [
      { title: "Wikipedia: Barbara Newhall Follett", url: "https://en.wikipedia.org/wiki/Barbara_Newhall_Follett", confidence: "medium", status: "accepted" },
      { title: "Atlas Obscura: last known whereabouts", url: "https://www.atlasobscura.com/places/last-known-whereabouts-of-barbara-newhall-follett", confidence: "medium", status: "context" }
    ]
  }
};

const researchIds = new Set([
  "alexander-tomb",
  "gardner-heist",
  "amber-room",
  "roanoke",
  "beale-ciphers",
  "voynich-manuscript",
  "amelia-earhart",
  "db-cooper",
  "mary-celeste",
  "dyatlov-pass",
  "flannan-isles",
  "crown-jewels-ireland",
  "honjo-masamune",
  "just-judges",
  "peking-man-fossils",
  "phaistos-disc",
  "rohonc-codex",
  "kryptos-k4",
  "rongorongo",
  "franklin-final-record",
  "percy-fawcett",
  "flight-19",
  "ss-waratah",
  "judge-crater",
  "barbara-newhall-follett"
]);

const flaggedIds = new Set([
  "yamashita-treasure",
  "saguenay-kingdom",
  "ourang-medan",
  "lost-ninth-legion",
  "knights-templar-treasure"
]);

const launchShortlistIds = [
  "gardner-heist",
  "beale-ciphers",
  "amelia-earhart",
  "db-cooper",
  "mary-celeste",
  "crown-jewels-ireland",
  "flight-19",
  "barbara-newhall-follett"
];

const publishedIds = new Set([
  "gardner-heist",
  "beale-ciphers",
  "db-cooper",
  "mary-celeste",
  "crown-jewels-ireland",
  "barbara-newhall-follett"
]);

const approvalRecommendations = {
  "gardner-heist": {
    decision: "approve-now",
    priority: 1,
    summary: "Best flagship launch case. Massive recognition, strong visual identity, and a concrete missing-piece problem.",
    rationale: "This is the strongest attention engine in the shortlist and still fits the platform's evidence-first approach if moderation stays tight."
  },
  "beale-ciphers": {
    decision: "approve-now",
    priority: 2,
    summary: "Great participation case. People can contribute from home without travel or specialized access.",
    rationale: "This is ideal for teaching the community how to submit useful leads and collaborate without overcomplicating the platform early."
  },
  "db-cooper": {
    decision: "approve-now",
    priority: 3,
    summary: "Very strong public-facing mystery with a compact, easy-to-understand brief.",
    rationale: "The story is famous, the evidence classes are clear, and it works well as a structured review-driven case."
  },
  "mary-celeste": {
    decision: "approve-now",
    priority: 4,
    summary: "Classic mystery with manageable scope and strong educational value.",
    rationale: "This case helps define the brand as historical and evidence-led instead of purely treasure-hunt driven."
  },
  "crown-jewels-ireland": {
    decision: "approve-now",
    priority: 5,
    summary: "A clean missing-object case with strong archival potential.",
    rationale: "It has a concrete evidence gap and feels exactly like the kind of case your framework can improve."
  },
  "barbara-newhall-follett": {
    decision: "approve-now",
    priority: 6,
    summary: "Lower-noise case with real emotional pull and a more plausibly actionable record trail.",
    rationale: "This gives the launch set a less mythologized disappearance where careful research could matter."
  },
  "amelia-earhart": {
    decision: "hold",
    priority: 7,
    summary: "Huge attention draw, but theory overload is intense.",
    rationale: "This is likely worth launching later once the site's review framework and moderation standards are more mature."
  },
  "flight-19": {
    decision: "hold",
    priority: 8,
    summary: "High-interest case, but too entangled with Bermuda Triangle mythology for the first wave.",
    rationale: "Better to add this after the brand is clearly established as evidence-first rather than paranormal-adjacent."
  }
};

function computeLaunchScore(scores) {
  return scores.publicInterest * 3 + scores.sourceTrail * 2 + scores.clarity * 2 + scores.actionability * 2 - scores.noiseRisk;
}

function getRatingLabel(score) {
  if (score >= 28) return "A";
  if (score >= 23) return "B";
  if (score >= 18) return "C";
  return "D";
}

function getEditorialStatus(id) {
  if (publishedIds.has(id)) return "published";
  if (flaggedIds.has(id)) return "flagged";
  if (researchIds.has(id)) return "researching";
  return "candidate";
}

function getApprovalState(id) {
  if (publishedIds.has(id)) return "approved";
  return launchShortlistIds.includes(id) ? "needs-approval" : "not-shortlisted";
}

function getAccessibility(actionability) {
  if (actionability >= 4) return "high";
  if (actionability >= 3) return "medium";
  return "low";
}

function getEditorialNote(status, rating) {
  if (status === "flagged") return "High-noise or low-evidence case. Keep visible for intake, but do not promote without stronger sourcing.";
  if (status === "researching" && rating === "A") return "Strong research priority. Good balance of public interest and sourceability.";
  if (status === "researching") return "Worth active research. Needs tighter sourcing before any launch decision.";
  if (rating === "A" || rating === "B") return "Good candidate pool case. Strong enough to revisit for promotion.";
  return "Useful backlog case, but not a front-of-queue research target yet.";
}

function buildFallbackTimeline(item) {
  return [
    { date: "Origin", title: "Mystery enters the historical record", detail: `The case begins to matter once the first durable record of ${item.shortTitle} enters public or institutional memory.` },
    { date: "Expansion", title: "Theories and retellings multiply", detail: "Interest grows over time, but the evidence base often gets harder to read as retellings pile up." },
    { date: "Review point", title: "Editorial scoring narrows the question", detail: `For this case, the missing piece is framed as: ${item.missingPiece}` },
    { date: "Next step", title: "Research before promotion", detail: "The case should only move upward when the source trail becomes sharper than the mythology around it." }
  ];
}

function buildFallbackReferences(item) {
  const encoded = encodeURIComponent(item.title);
  return [
    { label: `Wikipedia search: ${item.title}`, url: `https://en.wikipedia.org/w/index.php?search=${encoded}`, kind: "reference" },
    { label: `Podcast search: ${item.title}`, url: `https://podcasts.apple.com/us/search?term=${encoded}`, kind: "podcast" },
    { label: `YouTube search: ${item.title}`, url: `https://www.youtube.com/results?search_query=${encoded}`, kind: "youtube" }
  ];
}

function buildFallbackPublicCase(item) {
  return {
    acceptedFacts: [
      `${item.title} remains in the catalog because the mystery is structured enough to rate and compare.`,
      "The strongest current facts depend on the quality of the source trail, not the popularity of the story.",
      "The case still needs tighter separation between evidence, interpretation, and repeated folklore."
    ],
    majorTheories: [
      "One theory may eventually rise above the rest if it better fits the known record.",
      "Another possibility is that the case stays unresolved but becomes better bounded through cleaner sourcing."
    ],
    helpActions: [
      "Collect stronger primary and near-primary sources.",
      "Clarify what exactly counts as the missing piece for this case.",
      "Reduce noise before pushing for public attention."
    ],
    evidenceThreshold: [
      "Evidence that narrows the question rather than broadens the myth.",
      "Independent support for the same person, place, or document trail."
    ],
    citations: [
      { title: `Wikipedia search: ${item.title}`, url: `https://en.wikipedia.org/w/index.php?search=${encodeURIComponent(item.title)}`, confidence: "low", status: "context" }
    ]
  };
}

const cases = caseSeeds
  .map((item) => {
    const launchScore = computeLaunchScore(item.scores);
    const editorialStatus = getEditorialStatus(item.id);
    const researchBrief = researchBriefs[item.id];
    const reviewKit = reviewKits[item.id];
    const approval = approvalRecommendations[item.id];
    const publicCase = publicCaseBriefs[item.id] || buildFallbackPublicCase(item);

    return {
      ...item,
      editorialStatus,
      approvalState: getApprovalState(item.id),
      accessibility: getAccessibility(item.scores.actionability),
      launchScore,
      rating: getRatingLabel(launchScore),
      editorialNote: getEditorialNote(editorialStatus, getRatingLabel(launchScore)),
      hook: researchBrief?.hook || `${item.shortTitle} is in intake because its missing piece is concrete enough to track and rate.`,
      whyItMatters:
        researchBrief?.whyItMatters ||
        "This case is useful for the backlog because it is recognizable enough to attract readers but still needs a stronger source package before promotion.",
      launchAngle:
        researchBrief?.launchAngle ||
        "Keep this in candidate review until the source trail and missing-piece definition become sharper.",
      publicMissions:
        researchBrief?.publicMissions || [
          "Collect primary and near-primary sources into one timeline.",
          "Separate accepted facts from repeated theory loops.",
          "Define what exact evidence would justify promotion."
        ],
      evidenceSignals:
        researchBrief?.evidenceSignals || [
          "Independent sources pointing to the same person, place, or record.",
          "A clearer chain of custody for objects or documents.",
          "Details that appear early in the record rather than late retellings."
        ],
      constraints:
        researchBrief?.constraints || [
          "Source package still needs work.",
          "Public interest may be lower than flagship cases.",
          "Promotion should wait until evidence quality improves."
        ],
      reviewTimeline: reviewKit?.timeline || buildFallbackTimeline(item),
      reviewLinks: reviewKit?.references || buildFallbackReferences(item),
      mediaLinks:
        reviewKit?.media || [
          { label: "Podcast search", url: `https://podcasts.apple.com/us/search?term=${encodeURIComponent(item.title)}`, kind: "podcast" },
          { label: "YouTube search", url: `https://www.youtube.com/results?search_query=${encodeURIComponent(item.title)}`, kind: "youtube" }
        ],
      approvalRecommendation: approval || null,
      acceptedFacts: publicCase.acceptedFacts,
      majorTheories: publicCase.majorTheories,
      helpActions: publicCase.helpActions,
      evidenceThreshold: publicCase.evidenceThreshold,
      citations: publicCase.citations
    };
  })
  .sort((left, right) => right.launchScore - left.launchScore || left.title.localeCompare(right.title));

window.MYSTERY_ATLAS_DATA = {
  schema: {
    statuses: {
      candidate: "Raw intake candidate that has been rated but not yet promoted to active research.",
      researching: "Promoted for deeper editorial work and source gathering.",
      published: "Ready for public launch. Keep at zero until you approve cases.",
      flagged: "Visible in backlog, but high-noise or low-confidence."
    },
    approvalRule: "No case should move into published status until the owner approves it."
  },
  sourceHubs,
  editorialQueues: {
    intakeCount: caseSeeds.length,
    researchingCount: cases.filter((item) => item.editorialStatus === "researching").length,
    flaggedCount: cases.filter((item) => item.editorialStatus === "flagged").length,
    publishedCount: cases.filter((item) => item.editorialStatus === "published").length,
    launchShortlistIds,
    publishedIds: [...publishedIds]
  },
  launchPlan: {
    steps: [
      {
        focus: "Discovery",
        title: "Build a raw intake list",
        detail: "Start broad, but only with sourceable mysteries. The goal is volume with structure, not a pile of internet legends."
      },
      {
        focus: "Scoring",
        title: "Rate each case before promoting it",
        detail: "Use public interest, source trail, missing-piece clarity, actionability, and noise risk to decide whether a case deserves active research."
      },
      {
        focus: "Curation",
        title: "Promote only the strongest 25",
        detail: "Move the best-rated cases into researching status where they get richer briefs, missions, and evidence thresholds."
      },
      {
        focus: "Approval",
        title: "Hold launch cases for your sign-off",
        detail: "Create a visible shortlist of strong public-launch candidates, but keep all of them blocked from published until you approve."
      },
      {
        focus: "Publishing",
        title: "Launch 5 to 10 only after approval",
        detail: "The platform should publish a small, clean front door rather than exposing the whole research backlog on day one."
      }
    ]
  },
  cases
};
