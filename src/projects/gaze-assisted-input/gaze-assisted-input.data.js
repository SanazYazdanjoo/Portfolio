// Card-level fields (id/status/title/tags/thumbnails/card*) live in
// ./card.js — eagerly aggregated site-wide — and are spread here so the
// detail page sees one object. This file carries only the prose and media
// that load with the route's own chunk.
import card from './card';
import thumbnailImg from './Project-1.png';
import challenge from './media/challenge.png';
import magicDemo from './media/magic-demo.mp4';
import ninjaDemo from './media/ninja-demo.mp4';

import chartMovementTime from './media/chart-movement-time.webp';
import SUS from './media/sus.png';
import experimentalDesign from './media/experimental_design.png';
import threeInputMethods from './media/three_input_methods.png';
import conclusion from './media/conclusion.png';


export const projectData = {
  ...card,

  // Submission and defence are different dates and both are real: the thesis
  // was submitted 04/2026 and defended 05/2026. data.json's role entry runs
  // to 05/2026 (through the defence); this states the split so the two never
  // read as a contradiction. (F1, confirmed by the owner 2026-08-24.)
  timeline: { en: "10/2025 – 04/2026 · defence 05/2026 · grade 1.5", de: "10/2025 – 04/2026 · Verteidigung 05/2026 · Note 1,5" },

  heroIsGenerated: true, // the card illustration was generated with Google Gemini — renders the credit
  heroScreenshot: chartMovementTime,
  heroScreenshotAlt: {
    en: "Two line charts of mean movement time in milliseconds over six pointing distances, for large and small targets. MAGIC is slowest throughout. The mouse is fastest at short distances, and the Ninja technique is faster at 1684 and 2243 pixels",
    de: "Zwei Liniendiagramme der mittleren Bewegungszeit in Millisekunden über sechs Zeigedistanzen, für große und kleine Ziele. MAGIC ist durchgehend am langsamsten. Die Maus ist bei kurzen Distanzen am schnellsten, die Ninja-Technik bei 1684 und 2243 Pixeln",
  },
  heroCaption: {
    en: "The main result: mean movement time for each technique, distance and target size.",
    de: "Das Hauptergebnis: mittlere Bewegungszeit je Technik, Distanz und Zielgröße.",
  },

  methods: [
    { en: "Within-Subjects Experiment (3×2×6)",   de: "Within-Subjects-Experiment (3×2×6)" },
    { en: "Real-Time Data Logging",                de: "Echtzeit-Datenerfassung" },
    { en: "Repeated-Measures ANOVA",               de: "ANOVA mit Messwiederholung" },
    { en: "SUS Evaluation",                        de: "SUS-Evaluation" },
    { en: "Reflexive Thematic Analysis",           de: "Reflexive thematische Analyse" },
  ],

  metrics: [
    { value: "2", label: { en: "gaze techniques compared against the mouse", de: "blickgestützte Techniken im Vergleich zur Maus" } },
    { value: "N=30", label: { en: "within-subjects experiment", de: "Within-Subjects-Experiment" } },
    { value: "η²ₚ=.690", label: { en: "technique × distance interaction", de: "Interaktion Technik × Distanz" } },
    { value: "60%", label: { en: "preferred the gaze-hybrid (Ninja)", de: "bevorzugten den Blick-Hybrid (Ninja)" } },
  ],

  techStack: ["Pupil Labs Neon", "AprilTag Marker Mapping", "Angular / TypeScript (existing platform)", "Python", "R"],

  figures: {
    challenge: [
      {
        type: "image",
        src: challenge,
        alt: {
          en: "Slide: multi-display workstations are common, but cross-display pointing is costly with the mouse alone — long pointer transits, lost cursor after boundary crossing, and costly attentional switches, each with literature citations",
          de: "Folie: Multi-Display-Arbeitsplätze sind verbreitet, doch bildschirmübergreifendes Zeigen ist mit der Maus allein teuer — lange Zeigerwege, verlorener Cursor nach dem Rahmenübergang und teure Aufmerksamkeitswechsel, jeweils mit Literaturbelegen",
        },
        caption: {
          en: "The problem: three documented costs of cross-display pointing with a mouse",
          de: "Das Problem: drei belegte Kosten bildschirmübergreifenden Zeigens mit der Maus",
        },
        span: 2,
        className: "w-full h-auto block",
      },
    ],
    solution: [
      {
        type: "image",
        src: threeInputMethods,
        alt: {
          en: "Three columns comparing the input methods. Mouse (baseline): manual control by physical transit, right click confirms. MAGIC (gaze warp + manual): the cursor jumps to the gaze point with a 20 px landing offset, the mouse fine-tunes, right click confirms. Ninja (gaze switch + manual): two cursors, one per screen, both always visible but only one active; gaze activates the screen and its cursor, right click confirms",
          de: "Drei Spalten vergleichen die Eingabemethoden. Maus (Baseline): manuelle Steuerung durch physischen Weg, Rechtsklick bestätigt. MAGIC (Blick-Warp + manuell): Der Cursor springt mit 20 px Landeversatz zum Blickpunkt, die Maus justiert nach, Rechtsklick bestätigt. Ninja (Blick-Wechsel + manuell): zwei Cursor, einer pro Bildschirm, beide stets sichtbar, aber nur einer aktiv; der Blick aktiviert den Bildschirm und seinen Cursor, Rechtsklick bestätigt",
        },
        caption: { en: "Three input methods in the evaluation", de: "Drei Eingabemethoden in der Evaluation" },
        span: 2,
        className: "w-full h-auto block",
      },
      {
        type: "video",
        src: magicDemo,
        poster: thumbnailImg,
        alt: { en: "Screen recording of MAGIC Pointing on the dual-display setup: the cursor warps to where the participant looks, then the mouse fine-tunes it onto the target", de: "Bildschirmaufnahme von MAGIC Pointing am Dual-Display-Aufbau: Der Cursor springt dorthin, wohin die Person blickt, dann justiert die Maus ihn aufs Ziel" },
        caption: { en: "MAGIC Pointing demo", de: "MAGIC-Pointing-Demo" },
      },
      {
        type: "video",
        src: ninjaDemo,
        poster: thumbnailImg,
        alt: { en: "Screen recording of Ninja Cursors on the dual-display setup: one cursor per screen, and looking at a screen makes its cursor the active one", de: "Bildschirmaufnahme von Ninja Cursors am Dual-Display-Aufbau: ein Cursor pro Bildschirm, und der Blick auf einen Bildschirm macht dessen Cursor aktiv" },
        caption: { en: "Ninja Cursors demo", de: "Ninja-Cursors-Demo" },
      }
    ],
    methodology: [
      {
        type: "image",
        src: experimentalDesign,
        alt: {
          en: "Study design diagram: a 3 × 2 × 6 within-subjects design with n = 30, counterbalanced by Latin square. Factors: three input methods (Mouse, MAGIC, Ninja), two target sizes (small, large) and six distances (875, 1020, 1621, 1684, 2243 and 3226 px). Measures: movement time in ms, repeat rate (interaction breakdowns), System Usability Scale (0–100) and reflexive thematic analysis",
          de: "Diagramm des Studiendesigns: ein 3 × 2 × 6-Within-Subjects-Design mit n = 30, per Lateinischem Quadrat ausbalanciert. Faktoren: drei Eingabemethoden (Maus, MAGIC, Ninja), zwei Zielgrößen (klein, groß) und sechs Distanzen (875, 1020, 1621, 1684, 2243 und 3226 px). Messgrößen: Bewegungszeit in ms, Wiederholungsrate (Interaktionsabbrüche), System Usability Scale (0–100) und reflexive thematische Analyse",
        },
        caption: { en: "Experimental design overview", de: "Übersicht des experimentellen Designs" },
        span: 2,
        className: "w-full h-auto block",
      },
    ],
    results: [
      {
        type: "image",
        src: SUS,
        alt: {
          en: "Chart of mean System Usability Scale scores with ranges, placed on the 0–100 SUS scale: Mouse 85.2 and Ninja 72.6 sit above the acceptability threshold of 68, while MAGIC at 55.9 falls in the marginal band below it",
          de: "Diagramm der mittleren System-Usability-Scale-Werte mit Streubereichen auf der SUS-Skala von 0–100: Maus 85,2 und Ninja 72,6 liegen über der Akzeptanzschwelle von 68, MAGIC liegt mit 55,9 darunter im marginalen Bereich",
        },
        caption: { en: "SUS results across input methods", de: "SUS-Ergebnisse über alle Eingabemethoden" },
        span: 2,
        className: "w-full h-auto block",
      },
    ],
  },

  // Process gallery
  process: [
    {
      phase: "discover",
      type: { en: "Semi-structured Interviews", de: "Semi-strukturierte Interviews" },
      title: { en: "Characterising Real Multi-Display Work", de: "Reale Multi-Display-Arbeit charakterisieren" },
      annotation: {
        en: "20 participants (researchers and tech/design professionals) recreated their workstation on a shared Figma canvas, then discussed screen roles, input preferences, and cross-display pain points in ~30-minute sessions. Analysed with reflexive thematic analysis.",
        de: "20 Teilnehmende (Forschende sowie Tech-/Design-Fachkräfte) bildeten ihren Arbeitsplatz auf einer gemeinsamen Figma-Fläche nach und diskutierten in ~30-minütigen Sessions Bildschirmrollen, Eingabepräferenzen und bildschirmübergreifende Schwachstellen. Ausgewertet mit reflexiver thematischer Analyse.",
      },
      insight: {
        en: "Cursor loss was a real, named pain point: participants described 'shaking' the mouse to find the pointer, and 14 of 20 reported neck strain or eye fatigue. This directly motivated the focus on cross-display target acquisition.",
        de: "Cursor-Verlust war ein real benannter Schwachpunkt: Teilnehmende beschrieben das „Schütteln“ der Maus, um den Zeiger wiederzufinden, und 14 von 20 berichteten Nackenverspannungen oder Augenermüdung. Das motivierte direkt den Fokus auf bildschirmübergreifendes Zielerfassen.",
      },
      imagePath: null,
    },
    {
      phase: "discover",
      type: { en: "Workspace Visualisation", de: "Arbeitsplatz-Visualisierung" },
      title: { en: "Grounding the Lab Setup in Reality", de: "Den Laboraufbau in der Realität verankern" },
      annotation: {
        en: "Participants' recreated configurations revealed dominant patterns: side-by-side dual displays, laptop + external monitor (12/20), and near-universal mouse use (17/20) even on laptops.",
        de: "Die nachgebildeten Konfigurationen der Teilnehmenden zeigten dominante Muster: nebeneinander angeordnete Dual-Displays, Laptop + externer Monitor (12/20) und nahezu universelle Mausnutzung (17/20) selbst auf Laptops.",
      },
      insight: {
        en: "The lab apparatus copied what people actually use — side-by-side dual displays, mouse as the manual device, and a height-adjustable desk to address the ergonomic strain participants reported.",
        de: "Der Laboraufbau übernahm, was tatsächlich genutzt wird — nebeneinander angeordnete Dual-Displays, die Maus als manuelles Eingabegerät und ein höhenverstellbarer Tisch gegen die berichtete ergonomische Belastung.",
      },
      imagePath: null,
    },
    {
      phase: "define",
      type: { en: "Experimental Design", de: "Experimentaldesign" },
      title: { en: "A 3×2×6 Within-Subjects Protocol", de: "Ein 3×2×6-Within-Subjects-Protokoll" },
      annotation: {
        en: "Three input methods (Mouse, MAGIC Pointing, gaze-augmented Ninja Cursors) × two target sizes × six distances (875–3226 px); input-method and target-size order counterbalanced with a balanced Latin square. Measures: movement time, repeat rate, and SUS per method block.",
        de: "Drei Eingabemethoden (Maus, MAGIC Pointing, blickunterstützte Ninja Cursors) × zwei Zielgrößen × sechs Distanzen (875–3226 px); die Reihenfolge von Eingabemethode und Zielgröße balanciert mit einem ausgeglichenen lateinischen Quadrat. Messgrößen: Bewegungszeit, Wiederholungsrate und SUS pro Methodenblock.",
      },
      insight: {
        en: "Treating distance as a categorical factor was deliberate — the six levels mix within-screen and cross-screen movements, which is exactly where the techniques were expected to diverge.",
        de: "Distanz als kategorialen Faktor zu behandeln war bewusst gewählt — die sechs Stufen mischen bildschirminterne und bildschirmübergreifende Bewegungen, genau dort, wo sich die Techniken erwartungsgemäß unterscheiden sollten.",
      },
      imagePath: null,
    },
    {
      phase: "design",
      type: { en: "Experiment Setup", de: "Versuchsaufbau" },
      title: { en: "Adapting an Existing Experiment Platform", de: "Anpassung einer bestehenden Experimentalplattform" },
      annotation: {
        en: "The study ran on an existing experiment platform (Angular/TypeScript) built by another researcher. It already handled the Pupil Labs Neon eye tracker, the mapping of gaze onto each display, MAGIC Pointing (gaze-triggered warp, 20 px landing offset) and the gaze-augmented Ninja variant (one cursor per screen, gaze-based switching, 150 ms guard). I adapted both parts of it. In the Python service that streams the eye tracker's data in real time, I added more AprilTag markers and reworked the position calculations for our displays. In the participant interface, I reworked the visual styling and audio feedback, added automatic full-screen and a skip option for the instructions, and defined target sizes in centimetres instead of pixels.",
        de: "Die Studie lief auf einer bestehenden Experimentalplattform (Angular/TypeScript), die eine andere Person entwickelt hat. Die Anbindung des Pupil Labs Neon Eyetrackers, das Mapping des Blicks auf jeden Bildschirm, MAGIC Pointing (blickausgelöster Warp, 20 px Landeversatz) und die blickunterstützte Ninja-Variante (ein Cursor pro Bildschirm, blickbasiertes Umschalten, 150 ms Sperrzeit) waren bereits vorhanden. Ich habe beide Teile angepasst. Im Python-Dienst, der die Daten des Eyetrackers in Echtzeit überträgt, habe ich weitere AprilTag-Marker ergänzt und die Positionsberechnung für unsere Bildschirme überarbeitet. In der Oberfläche für die Teilnehmenden habe ich geändert: visuelle Gestaltung, Audio-Feedback, automatischer Vollbildmodus, Ablauf der Instruktionen mit Überspringen-Option und Zielgrößen in Zentimetern statt Pixeln.",
      },
      insight: {
        en: "The two techniques distribute risk differently on a system level: MAGIC couples gaze precision to every landing, while Ninja uses gaze only for the coarse display switch — an architectural difference that later explained the entire results pattern.",
        de: "Die beiden Techniken verteilen das Risiko auf Systemebene unterschiedlich: MAGIC koppelt Blickgenauigkeit an jede Landung, während Ninja den Blick nur für den groben Bildschirmwechsel nutzt — ein architektonischer Unterschied, der später das gesamte Ergebnismuster erklärte.",
      },
      imagePath: null,
    },
    {
      phase: "deliver",
      type: { en: "Quantitative Analysis", de: "Quantitative Analyse" },
      title: { en: "RM-ANOVA: A Distance-Dependent Crossover", de: "RM-ANOVA: ein distanzabhängiger Crossover" },
      annotation: {
        en: "Repeated-measures ANOVA on log-transformed movement time (n=24 after data-quality exclusions), Greenhouse–Geisser corrected, Tukey post-hoc, run in R. Significant technique × distance interaction (η²ₚ = .690, p < .001).",
        de: "ANOVA mit Messwiederholung auf log-transformierter Bewegungszeit (n=24 nach Ausschluss aufgrund von Datenqualität), Greenhouse-Geisser-korrigiert, Tukey-Post-hoc, durchgeführt in R. Signifikante Interaktion Technik × Distanz (η²ₚ = .690, p < .001).",
      },
      insight: {
        en: "Mouse won at short distances — but Ninja significantly beat it at the two intermediate cross-screen distances (1684 and 2243 px) and converged at the longest. Gaze assistance pays off precisely where the bezel crossing is the dominant cost.",
        de: "Die Maus gewann bei kurzen Distanzen — aber Ninja schlug sie signifikant bei den beiden mittleren bildschirmübergreifenden Distanzen (1684 und 2243 px) und glich sich bei der längsten an. Blickunterstützung zahlt sich genau dort aus, wo der Rahmenübergang die dominante Kostenquelle ist.",
      },
      imagePath: null,
    },
    {
      phase: "deliver",
      type: { en: "SUS + Thematic Analysis", de: "SUS + thematische Analyse" },
      title: { en: "Predictability Beats Speed", de: "Vorhersagbarkeit schlägt Tempo" },
      annotation: {
        en: "SUS after each block (N=30): Mouse 85.2, Ninja 72.6, MAGIC 55.9 (Friedman p < .001) — MAGIC the only technique below the 68-point acceptability threshold. Reflexive thematic analysis of open feedback surfaced seven primary themes, from the 'transport advantage' (23/30) to the 'landing penalty' (22/30).",
        de: "SUS nach jedem Block (N=30): Maus 85,2, Ninja 72,6, MAGIC 55,9 (Friedman p < .001) — MAGIC als einzige Technik unter der Akzeptanzschwelle von 68 Punkten. Die reflexive thematische Analyse des offenen Feedbacks ergab sieben Hauptthemen, vom „Transportvorteil“ (23/30) bis zur „Landestrafe“ (22/30).",
      },
      insight: {
        en: "60% preferred Ninja despite the mouse's higher SUS — participants framed it as 'best of both worlds.' Predictability and cursor control, not raw speed, determined acceptance.",
        de: "60 % bevorzugten Ninja trotz des höheren SUS-Werts der Maus — Teilnehmende beschrieben es als „das Beste aus beiden Welten“. Vorhersagbarkeit und Kontrolle über den Cursor, nicht reine Geschwindigkeit, entschieden über die Akzeptanz.",
      },
      imagePath: null,
    },
  ],

  // Hiring-manager headings in place of the thesis-style defaults (carried
  // over from PR #12, whose content no longer matches the verified facts).
  // Headings only: every claim stays in the section bodies below.
  sectionTitles: {
    about: {
      label: { en: "Research question", de: "Forschungsfrage" },
      kicker: { en: "The Question", de: "Die Frage" },
      heading: { en: "The question I set out to answer", de: "Die Frage, die ich beantworten wollte" },
    },
    process: {
      label: { en: "Approach", de: "Vorgehen" },
      kicker: { en: "From Interviews to Experiment", de: "Von Interviews zum Experiment" },
      heading: { en: "How I approached it", de: "Wie ich vorgegangen bin" },
    },
    challenge: {
      label: { en: "Problem", de: "Problem" },
      kicker: { en: "The Problem Space", de: "Der Problemraum" },
      heading: { en: "The interaction problem", de: "Das Interaktionsproblem" },
    },
    solution: {
      label: { en: "What I studied", de: "Was ich untersucht habe" },
      kicker: { en: "Two Techniques, One Baseline", de: "Zwei Techniken, eine Baseline" },
      heading: { en: "What I compared", de: "Was ich verglichen habe" },
    },
    methodology: {
      label: { en: "Evaluation", de: "Evaluation" },
      kicker: { en: "How I Studied It", de: "Wie ich es untersucht habe" },
      heading: { en: "How I evaluated it", de: "Wie ich es evaluiert habe" },
    },
    results: {
      label: { en: "Findings", de: "Ergebnisse" },
      kicker: { en: "What the Data Showed", de: "Was die Daten zeigten" },
      heading: { en: "What I found", de: "Was ich herausgefunden habe" },
    },
    limitations: {
      label: { en: "Limits & next steps", de: "Grenzen & nächste Schritte" },
      kicker: { en: "What This Does Not Show", de: "Was dies nicht zeigt" },
      heading: { en: "Limits, and what I'd test next", de: "Grenzen und was ich als Nächstes testen würde" },
    },
    implications: {
      label: { en: "Design implications", de: "Design-Implikationen" },
      kicker: { en: "So What", de: "Was folgt daraus" },
      heading: { en: "What this means for interface design", de: "Was das für Interface-Design bedeutet" },
    },
    conclusion: {
      label: { en: "Takeaways", de: "Kernaussagen" },
      kicker: { en: "Closing Reflection", de: "Abschließende Reflexion" },
      heading: { en: "Three takeaways", de: "Drei Kernaussagen" },
    },
  },

  about: {
    en: "A Master's thesis asking whether eye gaze can make pointing across two screens faster without costing users predictability and cursor control. I adapted an existing eye-tracking experiment platform for the study and compared two gaze-assisted techniques — MAGIC Pointing and Ninja Cursors — against a plain mouse with 30 participants.",
    de: "Eine Masterarbeit zur Frage, ob Blicksteuerung das Zeigen über zwei Bildschirme hinweg beschleunigen kann, ohne Vorhersagbarkeit und Kontrolle über den Cursor zu kosten. Ich habe eine bestehende Eyetracking-Experimentalplattform für die Studie angepasst und zwei blickgestützte Techniken — MAGIC Pointing und Ninja Cursors — mit 30 Teilnehmenden gegen eine gewöhnliche Maus verglichen.",
  },

  // No margin notes in 03–05: with no explicit quote the template lifts each
  // section's first sentence into the rail, repeating the body word for word.
  challengeQuote: false,
  solutionQuote: false,
  methodologyQuote: false,
  challenge: {
    en: "Multi-display workstations are everywhere, yet the mouse alone makes cross-display pointing costly: long pointer transits, cursor re-acquisition after bezel crossings, and attentional switches between screens. Prior work proposed gaze-assisted hybrids, but few controlled studies had compared MAGIC Pointing and Ninja Cursors against a mouse baseline in a dual-display setting — a comparison explicitly called for as future work by Räihä & Špakov (2009).",
    de: "Multi-Display-Arbeitsplätze sind weit verbreitet, doch allein die Maus macht bildschirmübergreifendes Zeigen teuer: lange Zeigerwege, erneutes Auffinden des Cursors nach Rahmenübergängen und Aufmerksamkeitswechsel zwischen Bildschirmen. Frühere Arbeiten schlugen blickunterstützte Hybride vor, doch nur wenige kontrollierte Studien hatten MAGIC Pointing und Ninja Cursors gegen eine Maus-Baseline in einer Dual-Display-Umgebung verglichen — ein Vergleich, der von Räihä & Špakov (2009) explizit als zukünftige Arbeit gefordert wurde.",
  },
  solution: {
    en: "A dual-display eye-tracking study comparing MAGIC Pointing (gaze-triggered cursor warp with manual fine-tuning) and a gaze-augmented Ninja Cursors variant (one persistent cursor per screen, activated by gaze) against a standard mouse baseline in reciprocal pointing tasks. The experiment software and both techniques come from an existing research platform built by another researcher; I adapted its interface and eye-tracker connection and ran the study on it.",
    de: "Eine Dual-Display-Eyetracking-Studie, die MAGIC Pointing (blickausgelöster Cursor-Warp mit manueller Feinjustierung) und eine blickunterstützte Ninja-Cursors-Variante (ein dauerhafter Cursor pro Bildschirm, per Blick aktiviert) in reziproken Zeigeaufgaben mit einer Standard-Maus-Baseline vergleicht. Die Experimentalsoftware und beide Techniken stammen aus einer bestehenden Forschungsplattform einer anderen Person; ich habe die Oberfläche und die Eyetracker-Anbindung angepasst und die Studie damit durchgeführt.",
  },
  methodology: {
    en: "A two-phase mixed-methods design. Phase I: a formative pre-study (n=20) using semi-structured interviews and a Figma-based workspace visualisation task, analysed with reflexive thematic analysis, which grounded the lab configuration in real dual-display practice. Phase II: a controlled within-subjects experiment (N=30) with a 3×2×6 factorial design — input method × target size × distance (875–3226 px) — measuring movement time, repeat rate, and SUS, analysed with repeated-measures ANOVA (Greenhouse–Geisser corrected, Tukey post-hoc).",
    de: "Ein zweiphasiges Mixed-Methods-Design. Phase I: eine formative Vorstudie (n=20) mit semi-strukturierten Interviews und einer Figma-basierten Arbeitsplatz-Visualisierungsaufgabe, ausgewertet mit reflexiver thematischer Analyse, die die Laborkonfiguration in realer Dual-Display-Praxis verankerte. Phase II: ein kontrolliertes Within-Subjects-Experiment (N=30) mit einem 3×2×6-faktoriellen Design — Eingabemethode × Zielgröße × Distanz (875–3226 px) — mit Messung von Bewegungszeit, Wiederholungsrate und SUS, ausgewertet mit ANOVA mit Messwiederholung (Greenhouse-Geisser-korrigiert, Tukey-Post-hoc).",
  },
  results: {
    en: "A significant technique × distance interaction (η²ₚ = .690) revealed a crossover: the mouse was fastest for short distances, but Ninja Cursors significantly outperformed it at the two intermediate cross-screen distances (1684 and 2243 px) and converged at the longest (3226 px). MAGIC was consistently slowest — its warp coupled gaze noise directly to landing accuracy, producing the highest repeat rate on small targets (4.69%), while Ninja's small-target repeat rate matched the mouse baseline (3.30%). SUS ranked Mouse (85.2) > Ninja (72.6) > MAGIC (55.9), with MAGIC alone falling below the 68-point acceptability threshold — yet 60% of participants named Ninja their most preferred method, and 63% named MAGIC their least preferred.",
    de: "Eine signifikante Interaktion Technik × Distanz (η²ₚ = .690) zeigte einen Crossover: Die Maus war bei kurzen Distanzen am schnellsten, doch Ninja Cursors übertrafen sie signifikant bei den beiden mittleren bildschirmübergreifenden Distanzen (1684 und 2243 px) und glichen sich bei der längsten (3226 px) an. MAGIC war durchgängig am langsamsten — der Warp koppelte Blickrauschen direkt an die Landegenauigkeit und erzeugte die höchste Wiederholungsrate bei kleinen Zielen (4,69 %), während Ninjas Wiederholungsrate bei kleinen Zielen der Maus-Baseline entsprach (3,30 %). Der SUS-Score rangierte Maus (85,2) > Ninja (72,6) > MAGIC (55,9), wobei allein MAGIC unter die Akzeptanzschwelle von 68 Punkten fiel — dennoch nannten 60 % der Teilnehmenden Ninja als bevorzugte Methode und 63 % MAGIC als am wenigsten bevorzugte.",
  },
  // The six limitations stated in the thesis (§5.4), condensed to three
  // groups (scope, apparatus, analysis) so the page closes on the findings
  // rather than a list of caveats. None of the six is dropped; the full
  // wording stays in the thesis.
  limitations: [
    {
      en: "Scope: a first-exposure lab study of reciprocal pointing, with participants mostly from technology roles — long-term adaptation and real multi-window work are not covered.",
      de: "Umfang: eine Laborstudie zum ersten Kontakt mit reziprokem Zeigen, mit Teilnehmenden überwiegend aus technologienahen Rollen — langfristige Gewöhnung und reale Multi-Fenster-Arbeit sind nicht abgedeckt.",
    },
    {
      en: "Apparatus: fourteen of thirty participants reported frame pressure, eye fatigue or degraded tracking with the eye-tracking glasses, which likely reflects the hardware rather than gaze interaction itself.",
      de: "Apparat: Vierzehn von dreißig Teilnehmenden berichteten von Druck des Gestells, Augenermüdung oder schlechterem Tracking mit der Eye-Tracking-Brille — das dürfte an der Hardware liegen, nicht an blickbasierter Interaktion an sich.",
    },
    {
      en: "Analysis: distance and screen crossing are confounded, and missing endpoint data ruled out ISO throughput — a matched-pairs, longitudinal design is the next step.",
      de: "Analyse: Distanz und Bildschirmwechsel sind konfundiert, und fehlende Endpunktdaten schlossen ISO-Throughput aus — ein Matched-Pairs- und Längsschnittdesign ist der nächste Schritt.",
    },
  ],

  implications: {
    en: "Gaze assistance should be a context-aware accelerator, not an always-on replacement. Three design directions follow from the data: adaptive activation using the screen boundary itself as the trigger, semantic snapping toward UI elements to fix MAGIC's landing penalty, and stronger visual differentiation of the active cursor in multi-cursor designs. For UI engineers, predictability and cursor control — not raw speed alone — determine whether users adopt a novel interaction pattern.",
    de: "Blickunterstützung sollte ein kontextsensitiver Beschleuniger sein, kein dauerhafter Ersatz. Aus den Daten folgen drei Gestaltungsrichtungen: adaptive Aktivierung mit der Bildschirmgrenze selbst als Auslöser, semantisches Einrasten an UI-Elementen zur Behebung von MAGICs Landestrafe, und eine stärkere visuelle Differenzierung des aktiven Cursors bei Multi-Cursor-Designs. Für UI-Entwickler:innen entscheiden Vorhersagbarkeit und Kontrolle über den Cursor — nicht reine Geschwindigkeit —, ob Nutzer:innen ein neues Interaktionsmuster annehmen.",
  },
  conclusion: [
      {
        type: "image",
        src: conclusion,
        poster: thumbnailImg,
        alt: {
          en: "Summary slide with three takeaways — performance: distance-dependent, Ninja beats the mouse at intermediate cross-screen distances; acceptance: predictability outweighs raw speed; design: treat gaze as a context-aware accelerator",
          de: "Zusammenfassungsfolie mit drei Kernaussagen — Leistung: distanzabhängig, Ninja schlägt die Maus bei mittleren bildschirmübergreifenden Distanzen; Akzeptanz: Vorhersagbarkeit wiegt mehr als reine Geschwindigkeit; Design: Blick als kontextsensitiven Beschleuniger behandeln",
        },
        caption: {
          en: "Three takeaways: performance is distance-dependent, predictability beats raw speed, and gaze belongs in a context-aware accelerator role",
          de: "Drei Kernaussagen: Leistung ist distanzabhängig, Vorhersagbarkeit schlägt reine Geschwindigkeit, und Blicksteuerung gehört in die Rolle eines kontextsensitiven Beschleunigers",
        },
        span: 2,
        className: "w-full h-auto block"
      }
  ],

  outcome: {
    body: {
      en: "The thesis delivered three evidence-based design directions for gaze-assisted pointing, set out under Implications: trigger gaze at the screen boundary, snap to UI targets, and make the active cursor unmistakable.",
      de: "Die Masterarbeit lieferte drei evidenzbasierte Gestaltungsrichtungen für blickgestütztes Zeigen, ausgeführt unter Implikationen: Blick an der Bildschirmgrenze auslösen, an UI-Ziele einrasten und den aktiven Cursor unverwechselbar machen.",
    },
    adoption: "academic",
  },

  // Both quotes are verbatim participant quotes published in the thesis
  // (Phase I pre-study, Theme T3, §3.1; Phase II main study, Theme 6, §4.6.1).
  verbatims: [
    {
      quote: {
        en: "Sometimes when I'm very much focused on the task, I just don't get [where the cursor] is, and then I have to shake it.",
        de: "Manchmal, wenn ich sehr auf die Aufgabe konzentriert bin, weiß ich einfach nicht, [wo der Cursor] ist, und dann muss ich ihn schütteln.",
      },
      attribution: {
        en: "P03 (engineer), Phase I pre-study (n=20) — on losing the cursor in everyday multi-display work",
        de: "P03 (Ingenieur:in), Vorstudie Phase I (n=20) — zum Cursor-Verlust in der alltäglichen Multi-Display-Arbeit",
      },
    },
    {
      quote: {
        en: "It's a mix of Mouse and MAGIC — you get the best out of both. It makes switching monitors faster while putting less strain on the eyes.",
        de: "Es ist eine Mischung aus Maus und MAGIC — man bekommt das Beste aus beidem. Der Monitorwechsel wird schneller, und die Augen werden weniger belastet.",
      },
      attribution: {
        en: "P21 on Ninja Cursors, Phase II study (N=30) — 60% preferred it despite the mouse scoring higher on SUS",
        de: "P21 zu Ninja Cursors, Phase-II-Studie (N=30) — 60 % bevorzugten es trotz des höheren SUS-Werts der Maus",
      },
    },
  ],

  tagEvidence: [
    { tag: "Python", evidence: "process:Adapting an Existing Experiment Platform — AprilTag markers and position calculations in the Python service", status: "evidenced" },
    { tag: "Eye-Tracking", evidence: "solution: Pupil Labs Neon head-mounted tracker, AprilTag surface mapping", status: "evidenced" },
    { tag: "Mixed-Methods Research", evidence: "methodology: \"A two-phase mixed-methods design. Phase I:... Phase II:...\"", status: "evidenced" },
    { tag: "Experimental Design", evidence: "process:A 3×2×6 Within-Subjects Protocol", status: "evidenced" },
    { tag: "Semi-Structured Interviews", evidence: "process:Characterising Real Multi-Display Work — 20 participants in ~30-minute semi-structured sessions on screen roles, input preferences, and cross-display pain points", status: "evidenced" },
    { tag: "Thematic Analysis", evidence: "process:Predictability Beats Speed — seven themes coded from open feedback (N=30), from the \"transport advantage\" (23/30) to the \"landing penalty\" (22/30); methods: \"Reflexive Thematic Analysis\"", status: "evidenced" },
    { tag: "Quantitative UX Research", evidence: "process:RM-ANOVA: A Distance-Dependent Crossover — N=30 within-subjects experiment", status: "evidenced" },
    { tag: "Statistical Analysis (R)", evidence: "process:RM-ANOVA: A Distance-Dependent Crossover — repeated-measures ANOVA run in R, η²ₚ=.690", status: "evidenced" },
    { tag: "SUS Evaluation", evidence: "process:Predictability Beats Speed — SUS after each block (N=30)", status: "evidenced" },
    { tag: "Figma", evidence: "process:Characterising Real Multi-Display Work — participants recreated their workstation on a shared Figma canvas; methodology: \"a Figma-based workspace visualisation task\"", status: "evidenced" },
  ],
};

export default projectData;
