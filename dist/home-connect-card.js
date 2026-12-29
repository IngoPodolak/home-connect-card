/*
 * Home Connect Card – Home-Assistant-Dashboard-Karte für Home-Connect-Geräte im Bubble-Card-Stil.
 * Kombiniert Home Connect (offiziell), Home Connect Alt, Home Connect Local (homeconnect_ws)
 * und Home Connect Oven Private. Lokale Daten haben Vorrang.
 * https://github.com/IngoPodolak/home-connect-card
 */
const HC_VERSION = "1.35.1";

// Eingebautes Foto-Bildpaket (KI-generiert mit Google Gemini): liegt neben der Karte in images/
const PHOTO_KEYS = new Set("espresso ristretto doppio espressomacchiato caffecrema caffexl cappuccino lattemacchiato milkcoffee flatwhite milkfroth warmmilk hotwater coldbrew chocolate caffegrande caffelatte americano blackeye cafeaulait cafeconleche cafecortado coldbrewmacchiato cortado deadeye galao garoto grosserbrauner kaapi kleinerbrauner koffieverkeerd redeye slowbrew verlaengerter verlaengerterbraun wienermelange meat poultry_whole poultry_pieces ham meatballs skewers stew fish bread breadrolls pretzel puffpastry stollen cake muffins fruittart quiche pizza filledpastry scones cookies meringue souffle crumble gratin potatoes sweetpotatoes fries hashbrowns rice couscous grains polenta vegetables cheese reheat cup popcorn odourfilter".split(" "));
// Neue Adresse, damit ein früher gemerktes „fehlt“ aus Browser- oder Proxy-Speicher nicht mehr greift
const PHOTO_V = "?p=2";
let _photoBase = null;
function photoBase() {
  if (_photoBase) return _photoBase;
  const sc = [...document.querySelectorAll("script[src]")].map((e) => e.src).find((u) => /home-connect-card\.js/.test(u));
  const web = "https://cdn.jsdelivr.net/gh/IngoPodolak/home-connect-card@main/dist/images";
  _photoBase = sc ? sc.replace(/[?#].*$/, "").replace(/\/[^/]*$/, "") + "/images" : web;
  // Manche Installationen legen nur die Kartendatei ab. Fehlen die Bilder daneben, kommen sie aus dem Repository.
  if (sc) { const im = new Image(); im.onerror = () => { _photoBase = web; window.dispatchEvent(new Event("ha-design-store")); }; im.src = `${_photoBase}/espresso.jpg${PHOTO_V}`; }
  return _photoBase;
}
setTimeout(photoBase, 0); // früh prüfen, damit das Designmenü beim ersten Öffnen schon die richtigen Bilder kennt

/* ------------------------------------------------------------------ */
/* Quellen                                                             */
/* ------------------------------------------------------------------ */
const SOURCES = {
  homeconnect_ws: { rank: 0, local: true },
  homeconnect_oven_private: { rank: 1, local: false },
  home_connect_alt: { rank: 2, local: false },
  home_connect: { rank: 3, local: false },
};
const NAME_PRIORITY = ["home_connect", "home_connect_alt", "homeconnect_ws", "homeconnect_oven_private"];

/* ------------------------------------------------------------------ */
/* Texte                                                               */
/* ------------------------------------------------------------------ */
const I18N = {
  de: {
    run: "Läuft", pause: "Pausiert", finished: "Fertig", ready: "Bereit", inactive: "Aus", off: "Aus",
    delayedstart: "Startet später", actionrequired: "Aktion nötig", error: "Fehler", aborting: "Bricht ab",
    offline: "Nicht verbunden", standby: "Standby",
    remaining: "Restzeit", zone: "Kochzone", zone_on: "an, ohne Timer", residual: "Restwärme", ends: "Fertig um", progress: "Fortschritt", starts_in: "Start in",
    program: "Programm", programs: "Programme", search: "Suchen …", results: "Treffer", no_results: "Keine Treffer",
    tab_fav: "Favoriten", tab_dish: "Gerichte", tab_heat: "Heizarten", tab_micro: "Mikrowelle", tab_steam: "Dampf",
    tab_clean: "Pflege", tab_drink: "Getränke", tab_world: "Kaffeewelt", tab_prog: "Programme",
    options: "Optionen", settings: "Einstellungen", consumables: "Status & Pflege", more: "Weitere Einstellungen",
    start: "Starten", pause_btn: "Pausieren", resume: "Fortsetzen", stop: "Stopp", power: "Ein/Aus", light: "Licht",
    browning: "Bräunung", level: "Stufe", pick_prog: "Programm wählen", camera: "Kamera", live: "LIVE", waiting_dev: "Warte auf das Gerät …", lock_t: "Wird gerade am Gerät bedient.", lock_d: "Fernsteuerung ist für ein paar Sekunden gesperrt – Auswahl und Start warten automatisch.", cam_disabled: "Kamera am Gerät ausgeschaltet", cam_on_btn: "Kamera einschalten", cam_off_btn: "Kamera aus", cam_error: "Kamerafehler",
    tl_start: "Zeitraffer aufnehmen", tl_stop: "Aufnahme stoppen", tl_stop_n: "Aufnahme stoppen · {n} Bilder", tl_build: "Zeitraffer erstellen", tl_play: "Zeitraffer ansehen", tl_download: "Zeitraffer laden", tl_error: "Zeitraffer", tl_building: "Video wird erstellt …", tl_rec_note: "Aufnahme läuft – ein neues Bild kommt hinzu, sobald der Ofen ein neues Foto hochlädt (meist alle 1–5 Minuten). Beim Stoppen wird das Video erstellt – automatisch auch, wenn der Ofen aus- oder 1 Minute fertig ist.",
    camhint_t: "Kamerabild im Ofen", camhint_d: "Dein Ofen hat vermutlich eine Kamera. Mit der Integration „Home Connect Oven Private“ zeigt die Karte das Bild, „Jetzt wenden“-Hinweise und Zeitraffer.", camhint_btn: "Integration installieren", recognized: "Gericht erkannt / vorgeschlagen", apply_start: "Starten",
    other_dish: "Anderes Gericht", target: "Ziel", temperature: "Temperatur", duration: "Dauer", start_in: "Startzeit",
    now: "Sofort", local: "LOKAL", cloud: "CLOUD", both: "LOKAL + CLOUD", door_open: "Tür offen", door_closed: "Tür zu",
    beans: "Bohnenmenge", fill: "Füllmenge", ratio: "Kaffee / Milch", coffee: "Kaffee", milk: "Milch",
    water_temp: "Wassertemperatur", size: "Größe", aroma: "Aroma", cups: "Tassen", double: "2 Tassen",
    wash_temp: "Temperatur", spin: "Schleudern (U/min)", level: "Stufe", meat_probe: "Kerntemperatur",
    energy: "Energie", water: "Wasser", phase: "Phase", turn_food: "Jetzt wenden",
    show_all: "Alle {n} anzeigen", show_less: "Weniger anzeigen", ago: "vor {t}", refresh: "Aktualisieren",
    cam_old: "Kamerabild ist älter als {m} min", idos: "i-DOS Dosierung", detergent: "Waschmittel", softener: "Weichspüler",
    left: "noch {n}", m_idos: "i-DOS", days: "Tagen", e_camage: "Kamerabild max. Alter (Minuten)", e_camhint: "Hinweis auf Ofen-Kamera-Integration", ch_auto: "Automatisch (Ofen mit Kamera)", ch_show: "Immer anzeigen", ch_hide: "Nie anzeigen",
    no_device: "Kein Gerät gewählt", choose_device: "Bitte im Karten-Editor ein Home-Connect-Gerät oder einen Demo-Typ wählen.",
    not_found: "Gerät nicht gefunden", demo: "DEMO", demo_note: "Demo – keine echte Steuerung",
    ok: "OK", low: "Bald leer", empty: "Leer", full: "Voll", not_inserted: "Fehlt", needed: "Fällig",
    in_cups: "in {n} Bezügen", water_tank: "Wassertank", drip_tray: "Auffangschale", bean_container: "Bohnenbehälter",
    salt: "Salz", rinse_aid: "Klarspüler", descale: "Entkalken", clean: "Reinigen", calcnclean: "calc'nClean",
    water_filter: "Wasserfilter", idos1: "i-DOS 1", idos2: "i-DOS 2", counters: "Zähler",
    unavailable: "nicht verfügbar", min: "min", h: "h",
    e_device: "Gerät", e_demo: "Demo-Gerät (ohne echtes Gerät)", e_layout: "Darstellung", e_name: "Name (optional)",
    e_nav: "Navigation beim Antippen (z. B. #backofen für Bubble-Popup)", e_hide: "Module ausblenden", e_color: "Akzentfarbe (leer = Standardfarbe des Gerätetyps)",
    l_full: "Vollständig (für Popup)", l_compact: "Kompakt (Bubble-Button)", none: "– keins –",
    e_cprog: "Fortschritt in der Kompakt-Ansicht", cp_both: "Balken + Hintergrund", cp_bar: "Nur Balken", cp_fill: "Hintergrund (Standard)", cp_none: "Aus",
    m_camera: "Kamera", m_graph: "Verlauf", g_temp: "Temperatur", g_hum: "Luftfeuchte", g_pm25: "PM2.5", g_pm10: "PM10", g_pm1: "PM1", g_co2: "CO₂", g_voc: "VOC", g_aqi: "Luftqualität", g_power: "Leistung", g_min: "Min", g_max: "Max", g_avg: "Ø", g_target: "Ziel", g_nodata: "Noch keine Verlaufsdaten", g_loading: "Lade Verlauf …", e_graph: "Verlaufs-Graph anzeigen", m_banner: "Hinweise", m_hero: "Status", m_programs: "Programme", m_controls: "Einstellungen",
    m_options: "Optionen", m_consumables: "Status & Pflege", m_actions: "Aktionen", m_more: "Weitere Einstellungen",
    t_oven: "Backofen", t_dishwasher: "Geschirrspüler", t_washer: "Waschmaschine", t_dryer: "Trockner",
    t_washerdryer: "Waschtrockner", t_coffee: "Kaffeevollautomat", t_fridge: "Kühlschrank", t_freezer: "Gefrierschrank",
    t_hob: "Kochfeld", t_hood: "Dunstabzug", t_warmingdrawer: "Wärmeschublade", t_generic: "Hausgerät",
    t_winecooler: "Weinklimaschrank", t_cleaningrobot: "Saugroboter", t_cookprocessor: "Küchenmaschine", t_microwave: "Mikrowelle",
    cheapest: "Günstigster Start", off_title: "Gerät ist ausgeschaltet", off_text: "Für diese Aktion muss es zuerst eingeschaltet werden.", switch_on: "Einschalten", cancel: "Abbrechen", offrun_title: "Wirklich ausschalten?", offrun_text: "„{p}“ läuft gerade und wird beim Ausschalten abgebrochen.", offrun_ok: "Ausschalten", stop_title: "Programm wirklich abbrechen?", stop_text: "„{p}“ läuft gerade und wird abgebrochen.", stop_ok: "Abbrechen", keep_running: "Weiterlaufen", program_generic: "Das Programm", plan: "Planen", plan_title: "Planung", planned: "Geplant", plan_del: "Planung löschen", plan_deleted: "Planung gelöscht", days_short: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"], plan_text: "Programm und Einstellungen jetzt wählen – sie werden erst zum Termin ans Gerät gesendet.", plan_when: "Start am", plan_save: "Planen", plan_saved: "Geplant für {t} – im Kalender eingetragen", plan_nocal: "Kein Planungskalender gefunden (schedule_calendar)", plan_steps: "Auswahl", plan_none: "Noch nichts gewählt", e_schedcal: "Kalender für Planungen", switching_on: "Schalte ein …", not_ready: "Gerät meldet sich nicht bereit – bitte am Gerät prüfen", preselected: "vorausgewählt – wird beim Start gesetzt", cheap_in: "+{h} h · Ø {p}", save: "spart ca. {p} %", e_type: "Gerätetyp (nur falls falsch erkannt)",
    e_price: "Strompreis-Prognose (für günstigsten Start)", e_power: "Leistungs-Sensor der Steckdose (automatisch)", e_energy: "Energiezähler der Steckdose (automatisch)", power_now: "Leistung", consumption: "Verbrauch", e_cheapdef: "Günstigste Startzeit vorauswählen", e_subbtn: "Schnellwahl-Knöpfe in der Kompakt-Ansicht", e_pview: "Programmansicht", pv_icons: "Symbole", pv_icons: "Symbole", pv_images: "Vorschaubilder", pv_photos: "Fotos", pv_display: "Wie am Gerätedisplay", selected: "Ausgewählt", choose: "Auswählen", e_pimg: "Ordner der eigenen Bilder (z. B. /local/hc-bilder)", e_isrc: "Bildquelle", src_drawn: "Gezeichnet (eingebaut)", src_photo: "Fotos (eingebautes Bildpaket)", src_custom: "Eigene Bilder aus Ordner", e_dishph: "Fotos für alle Gerichte (optional, werden nach Bestätigung einmalig in Home Assistant geladen)", dp_title: "Fotos für alle Gerichte laden?", dp_text: "{n} Fotos (ca. {mb} MB) werden einmalig von GitHub heruntergeladen und in Home Assistant gespeichert – danach stehen sie auf allen Geräten und für alle Nutzer bereit.", dp_admin: "Ein Administrator muss das Foto-Paket einmalig in Home Assistant laden.", dp_load: "Herunterladen", dp_later: "Später", dp_no: "Nein", dp_loading: "Fotos werden geladen …", dp_error: "Nicht alle Fotos konnten geladen werden.", dp_retry: "Erneut versuchen", e_valtopic: "Valetudo MQTT-Topic (nur falls abweichend, z. B. valetudo/MeinRoboter)", auto: "automatisch", no_price: "keine Preisprognose gefunden",
    battery: "Akku", cleaning: "Reinigen", docked: "In der Station", rooms: "Räume", bottles: "Zonen", speed: "Geschwindigkeit",
    ph_prerinse: "Vorspülen", ph_mainwash: "Reinigen", ph_finalrinse: "Klarspülen", ph_drying: "Trocknen",
    ph_wash: "Waschen", ph_rinse: "Spülen", ph_spin: "Schleudern", ph_dry: "Trocknen", ph_done: "Fertig",
    ph_grinding: "Mahlen", ph_coffeebrewing: "Brühen", ph_milkfroth: "Milchschaum", ph_hotwaterdispensing: "Heißwasser",
    ph_rinsephase: "Spülen", ph_startphase: "Start", ph_preliminary: "Vorbereitung", ph_warmmilk: "Warme Milch",
    fridge: "Kühlen", freezer: "Gefrieren", zones: "Kochzonen", fan: "Lüfter",
  },
  en: {
    run: "Running", pause: "Paused", finished: "Finished", ready: "Ready", inactive: "Off", off: "Off",
    delayedstart: "Delayed start", actionrequired: "Action required", error: "Error", aborting: "Aborting",
    offline: "Not connected", standby: "Standby",
    remaining: "Remaining", zone: "Zone", zone_on: "on, no timer", residual: "Residual heat", ends: "Ends at", progress: "Progress", starts_in: "Starts in",
    program: "Program", programs: "Programs", search: "Search …", results: "results", no_results: "No results",
    tab_fav: "Favorites", tab_dish: "Dishes", tab_heat: "Heating", tab_micro: "Microwave", tab_steam: "Steam",
    tab_clean: "Care", tab_drink: "Drinks", tab_world: "Coffee world", tab_prog: "Programs",
    options: "Options", settings: "Settings", consumables: "Status & care", more: "More settings",
    start: "Start", pause_btn: "Pause", resume: "Resume", stop: "Stop", power: "Power", light: "Light",
    browning: "Browning", level: "Level", pick_prog: "choose a program", camera: "Camera", live: "LIVE", waiting_dev: "Waiting for the appliance …", lock_t: "Being operated on the appliance.", lock_d: "Remote control is locked for a few seconds – selection and start wait automatically.", cam_disabled: "Camera switched off on the appliance", cam_on_btn: "Turn camera on", cam_off_btn: "Camera off", cam_error: "Camera error",
    tl_start: "Record time-lapse", tl_stop: "Stop recording", tl_stop_n: "Stop recording · {n} frames", tl_build: "Create time-lapse", tl_play: "Watch time-lapse", tl_download: "Fetch time-lapse", tl_error: "Time-lapse", tl_building: "Creating video …", tl_rec_note: "Recording – a new frame is added whenever the oven uploads a new photo (usually every 1–5 minutes). Stopping creates the video.",
    camhint_t: "Oven camera", camhint_d: "Your oven probably has a camera. With the \"Home Connect Oven Private\" integration the card shows the picture, \"turn now\" hints and time-lapses.", camhint_btn: "Install integration", recognized: "Dish detected / suggested", apply_start: "Start",
    other_dish: "Other dish", target: "Target", temperature: "Temperature", duration: "Duration", start_in: "Start time",
    now: "Now", local: "LOCAL", cloud: "CLOUD", both: "LOCAL + CLOUD", door_open: "Door open", door_closed: "Door closed",
    beans: "Bean amount", fill: "Fill quantity", ratio: "Coffee / milk", coffee: "Coffee", milk: "Milk",
    water_temp: "Water temperature", size: "Size", aroma: "Aroma", cups: "Cups", double: "2 cups",
    wash_temp: "Temperature", spin: "Spin (rpm)", level: "Level", meat_probe: "Core temperature",
    energy: "Energy", water: "Water", phase: "Phase", turn_food: "Turn food now",
    show_all: "Show all {n}", show_less: "Show less", ago: "{t} ago", refresh: "Refresh",
    cam_old: "Camera image is older than {m} min", idos: "i-DOS dosing", detergent: "Detergent", softener: "Softener",
    left: "{n} left", m_idos: "i-DOS", days: "days", e_camage: "Camera image max. age (minutes)", e_camhint: "Hint for the oven camera integration", ch_auto: "Automatic (oven with camera)", ch_show: "Always show", ch_hide: "Never show",
    no_device: "No device selected", choose_device: "Choose a Home Connect device or a demo type in the card editor.",
    not_found: "Device not found", demo: "DEMO", demo_note: "Demo – no real control",
    ok: "OK", low: "Low", empty: "Empty", full: "Full", not_inserted: "Missing", needed: "Due",
    in_cups: "in {n} drinks", water_tank: "Water tank", drip_tray: "Drip tray", bean_container: "Bean container",
    salt: "Salt", rinse_aid: "Rinse aid", descale: "Descale", clean: "Clean", calcnclean: "calc'nClean",
    water_filter: "Water filter", idos1: "i-DOS 1", idos2: "i-DOS 2", counters: "Counters",
    unavailable: "unavailable", min: "min", h: "h",
    e_device: "Device", e_demo: "Demo device (no real appliance)", e_layout: "Layout", e_name: "Name (optional)",
    e_nav: "Navigation on tap (e.g. #oven for a Bubble pop-up)", e_hide: "Hide modules", e_color: "Accent color (empty = default color of the appliance type)",
    l_full: "Full (for pop-up)", l_compact: "Compact (bubble button)", none: "– none –",
    e_cprog: "Progress in compact view", cp_both: "Bar + background", cp_bar: "Bar only", cp_fill: "Background (default)", cp_none: "Off",
    m_camera: "Camera", m_graph: "History", g_temp: "Temperature", g_hum: "Humidity", g_pm25: "PM2.5", g_pm10: "PM10", g_pm1: "PM1", g_co2: "CO₂", g_voc: "VOC", g_aqi: "Air quality", g_power: "Power", g_min: "Min", g_max: "Max", g_avg: "Avg", g_target: "Target", g_nodata: "No history yet", g_loading: "Loading history …", e_graph: "Show history graph", m_banner: "Hints", m_hero: "Status", m_programs: "Programs", m_controls: "Settings",
    m_options: "Options", m_consumables: "Status & care", m_actions: "Actions", m_more: "More settings",
    t_oven: "Oven", t_dishwasher: "Dishwasher", t_washer: "Washing machine", t_dryer: "Dryer",
    t_washerdryer: "Washer dryer", t_coffee: "Coffee machine", t_fridge: "Fridge", t_freezer: "Freezer",
    t_hob: "Hob", t_hood: "Hood", t_warmingdrawer: "Warming drawer", t_generic: "Appliance",
    t_winecooler: "Wine cooler", t_cleaningrobot: "Robot vacuum", t_cookprocessor: "Cook processor", t_microwave: "Microwave",
    cheapest: "Cheapest start", off_title: "Appliance is switched off", off_text: "It has to be switched on first for this action.", switch_on: "Switch on", cancel: "Cancel", offrun_title: "Really switch off?", offrun_text: "\"{p}\" is running and will be cancelled when switching off.", offrun_ok: "Switch off", stop_title: "Really cancel the program?", stop_text: "\"{p}\" is running and will be cancelled.", stop_ok: "Cancel program", keep_running: "Keep running", program_generic: "The program", plan: "Schedule", plan_title: "Schedule", planned: "Scheduled", plan_del: "Delete schedule", plan_deleted: "Schedule deleted", days_short: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], plan_text: "Choose program and settings now – they are sent to the appliance at the scheduled time.", plan_when: "Start at", plan_save: "Schedule", plan_saved: "Scheduled for {t} – added to calendar", plan_nocal: "No schedule calendar found (schedule_calendar)", plan_steps: "Selection", plan_none: "Nothing selected yet", e_schedcal: "Calendar for schedules", switching_on: "Switching on …", not_ready: "Appliance did not become ready – please check it", preselected: "preselected – applied on start", cheap_in: "+{h} h · avg {p}", save: "saves approx. {p} %", e_type: "Appliance type (only if misdetected)",
    e_price: "Electricity price forecast (for cheapest start)", e_power: "Smart plug power sensor (automatic)", e_energy: "Smart plug energy meter (automatic)", power_now: "Power", consumption: "Energy used", e_cheapdef: "Preselect cheapest start time", e_subbtn: "Quick buttons in compact view", e_pview: "Program view", pv_icons: "Icons", pv_images: "Preview images", pv_photos: "Photos", pv_display: "Like the appliance display", selected: "Selected", choose: "Select", e_pimg: "Folder with your own images (e.g. /local/hc-images)", e_isrc: "Image source", src_drawn: "Drawn (built-in)", src_photo: "Photos (built-in image pack)", src_custom: "Own images from folder", e_dishph: "Photos for all dishes (optional, downloaded after confirmation)", dp_title: "Load photos for all dishes?", dp_text: "{n} photos (approx. {mb} MB) will be downloaded once from GitHub and stored in Home Assistant – then they are available on all devices and for all users.", dp_admin: "An administrator has to load the photo pack into Home Assistant once.", dp_load: "Download", dp_later: "Later", dp_no: "No", dp_loading: "Loading photos …", dp_error: "Not all photos could be loaded.", dp_retry: "Retry", e_valtopic: "Valetudo MQTT topic (only if different, e.g. valetudo/MyRobot)", auto: "automatic", no_price: "no price forecast found",
    battery: "Battery", cleaning: "Cleaning", docked: "Docked", rooms: "Rooms", bottles: "Zones", speed: "Speed",
    ph_prerinse: "Pre-rinse", ph_mainwash: "Main wash", ph_finalrinse: "Final rinse", ph_drying: "Drying",
    ph_wash: "Washing", ph_rinse: "Rinsing", ph_spin: "Spinning", ph_dry: "Drying", ph_done: "Done",
    ph_grinding: "Grinding", ph_coffeebrewing: "Brewing", ph_milkfroth: "Milk froth", ph_hotwaterdispensing: "Hot water",
    ph_rinsephase: "Rinsing", ph_startphase: "Start", ph_preliminary: "Preparing", ph_warmmilk: "Warm milk",
    fridge: "Fridge", freezer: "Freezer", zones: "Cooking zones", fan: "Fan",
  },
};

/* Programmnamen (Endstück des Programmschlüssels, nur a-z0-9) */
const PROG_NAMES = {
  // Backofen – Heizarten
  hotair: ["Heißluft", "Hot air"], hotair3d: ["Heißluft 3D", "3D hot air"], hotairgentle: ["Heißluft sanft", "Gentle hot air"],
  hotaireco: ["Heißluft Eco", "Hot air eco"], hotairgrilling: ["Umluftgrillen", "Hot air grilling"],
  topbottomheating: ["Ober-/Unterhitze", "Top/bottom heating"], topbottomheatingeco: ["Ober-/Unterhitze Eco", "Top/bottom eco"],
  bottomheating: ["Unterhitze", "Bottom heating"], pizzasetting: ["Pizzastufe", "Pizza setting"], intensiveheat: ["Intensivhitze", "Intensive heat"],
  slowcook: ["Niedertemperaturgaren", "Slow cook"], defrost: ["Auftauen", "Defrost"], desiccation: ["Dörren", "Dehydrate"],
  keepwarm: ["Warmhalten", "Keep warm"], preheatovenware: ["Geschirr vorwärmen", "Preheat ovenware"], preheating: ["Vorheizen", "Preheating"],
  grilllargearea: ["Grill, groß", "Grill, large"], grillsmallarea: ["Grill, klein", "Grill, small"], airfry: ["Air Fry", "Air fry"],
  letrest: ["Ruhen lassen", "Let rest"], doughproving: ["Teig gehen lassen", "Dough proving"], reheat: ["Regenerieren", "Reheat"],
  microwavemax: ["Mikrowelle max", "Microwave max"], pyrolysis: ["Pyrolyse", "Pyrolysis"], easyclean: ["EasyClean", "EasyClean"],
  descale: ["Entkalken", "Descale"], drying: ["Trocknen", "Drying"], draining: ["Entleeren", "Draining"], flushing: ["Spülen", "Flushing"],
  // Geschirrspüler
  auto1: ["Auto 35–45 °C", "Auto 35–45 °C"], auto2: ["Auto 45–65 °C", "Auto 45–65 °C"], auto3: ["Auto 65–75 °C", "Auto 65–75 °C"],
  eco50: ["Eco 50 °C", "Eco 50 °C"], intensiv70: ["Intensiv 70 °C", "Intensive 70 °C"], intensiv45: ["Intensiv 45 °C", "Intensive 45 °C"],
  glas40: ["Glas 40 °C", "Glass 40 °C"], quick45: ["Speed 45 °C", "Quick 45 °C"], quick65: ["Schnell 65 °C", "Quick 65 °C"],
  prerinse: ["Vorspülen", "Pre-rinse"], nightwash: ["Silence", "Night wash"], machinecare: ["Maschinenpflege", "Machine care"],
  kurz60: ["Kurz 60 °C", "Short 60 °C"], express: ["Express", "Express"], hygieneplus: ["Hygiene+", "Hygiene+"],
  // Kaffee
  espresso: ["Espresso", "Espresso"], espressodoppio: ["Espresso doppio", "Espresso doppio"], coffee: ["Caffè Crema", "Caffè crema"],
  caffegrande: ["Caffè Grande", "Caffè grande"], xlcoffee: ["XL Kaffee", "XL coffee"], cappuccino: ["Cappuccino", "Cappuccino"],
  lattemacchiato: ["Latte Macchiato", "Latte macchiato"], caffelatte: ["Milchkaffee", "Caffè latte"], milkfroth: ["Milchschaum", "Milk froth"],
  warmmilk: ["Warme Milch", "Warm milk"], hotwater: ["Heißes Wasser", "Hot water"], ristretto: ["Ristretto", "Ristretto"],
  espressomacchiato: ["Espresso Macchiato", "Espresso macchiato"], americano: ["Americano", "Americano"], flatwhite: ["Flat White", "Flat white"],
  cortado: ["Cortado", "Cortado"], doppio: ["Doppio", "Doppio"], wienermelange: ["Wiener Melange", "Wiener Melange"],
  verlaengerter: ["Verlängerter", "Verlängerter"], verlaengerterbraun: ["Verlängerter Braun", "Verlängerter braun"],
  kleinerbrauner: ["Kleiner Brauner", "Kleiner Brauner"], grosserbrauner: ["Großer Brauner", "Großer Brauner"],
  cafeaulait: ["Café au Lait", "Café au lait"], cafeconleche: ["Café con Leche", "Café con leche"], koffieverkeerd: ["Koffie Verkeerd", "Koffie verkeerd"],
  cafecortado: ["Café Cortado", "Café cortado"], galao: ["Galão", "Galão"], garoto: ["Garoto", "Garoto"], kaapi: ["Kaapi", "Kaapi"],
  redeye: ["Red Eye", "Red eye"], blackeye: ["Black Eye", "Black eye"], deadeye: ["Dead Eye", "Dead eye"], coldbrew: ["Cold Brew", "Cold brew"],
  coldbrewmacchiato: ["Cold Brew Macchiato", "Cold brew macchiato"], slowbrew: ["Slow Brew", "Slow brew"],
  calcnclean: ["calc'nClean", "calc'nClean"], clean: ["Reinigen", "Clean"], rinsemilksystem: ["Milchsystem spülen", "Rinse milk system"],
  applianceonrinsing: ["Einschaltspülen", "Rinse on power-up"], applianceoffrinsing: ["Ausschaltspülen", "Rinse on power-off"],
  // Waschen / Trocknen
  cotton: ["Baumwolle", "Cotton"], cottoneco: ["Baumwolle Eco", "Cotton eco"], eco4060: ["Eco 40-60", "Eco 40-60"], easycare: ["Pflegeleicht", "Easy care"],
  mix: ["Mix", "Mix"], delicatessilk: ["Fein/Seide", "Delicates/silk"], wool: ["Wolle", "Wool"], sensitive: ["Sensitiv", "Sensitive"],
  synthetic: ["Pflegeleicht", "Synthetics"], super153045: ["Super 15/30", "Super 15/30"], super1530: ["Super 15/30", "Super 15/30"],
  shirtsblouses: ["Hemden/Blusen", "Shirts/blouses"], darkwash: ["Dunkle Wäsche", "Dark wash"], sportfitness: ["Sport/Fitness", "Sport/fitness"],
  towels: ["Handtücher", "Towels"], outdoor: ["Outdoor", "Outdoor"], downduvet: ["Daunen", "Down duvet"], rinse: ["Spülen", "Rinse"],
  spin: ["Schleudern", "Spin"], drainspin: ["Abpumpen/Schleudern", "Drain/spin"], drumclean: ["Trommelreinigung", "Drum clean"],
  hygiene: ["Hygiene", "Hygiene"], blankets: ["Decken", "Blankets"], businessshirts: ["Businesshemden", "Business shirts"],
  downfeathers: ["Daunen", "Down/feathers"], jeans: ["Jeans", "Jeans"], pillow: ["Kissen", "Pillow"], super40: ["Super 40", "Super 40"],
  timecold: ["Zeit kalt", "Time cold"], timewarm: ["Zeit warm", "Time warm"], refresh: ["Auffrischen", "Refresh"], delicates: ["Fein", "Delicates"],
};

/* Wörter für Gerichte (EN -> DE) – zum Zerlegen der Programmnamen */
const DISH_WORDS = {
  pizza: "Pizza", pizzas: "Pizzen", minipizzas: "Mini-Pizzen", frozen: "tiefgekühlt", fresh: "frisch", chilled: "gekühlt",
  bread: "Brot", breads: "Brote", rolls: "Brötchen", breadrolls: "Brötchen", baguette: "Baguette", flatbread: "Fladenbrot",
  chicken: "Hähnchen", breast: "Brust", fillet: "Filet", drumsticks: "Unterschenkel", legs: "Keulen", whole: "ganz",
  lasagne: "Lasagne", flat: "flach", high: "hoch", chips: "Pommes", potato: "Kartoffel", potatoes: "Kartoffeln",
  wedges: "Spalten", baked: "gebacken", roast: "Braten", roasted: "geröstet", pork: "Schwein", beef: "Rind", veal: "Kalb",
  lamb: "Lamm", duck: "Ente", goose: "Gans", turkey: "Pute", fish: "Fisch", salmon: "Lachs", vegetables: "Gemüse",
  grilled: "gegrillt", cake: "Kuchen", cakes: "Kuchen", muffins: "Muffins", biscuits: "Kekse", cookies: "Plätzchen",
  tart: "Tarte", tarts: "Törtchen", quiche: "Quiche", strudel: "Strudel", sweet: "süß", savoury: "herzhaft",
  sponge: "Biskuit", spongecake: "Biskuitkuchen", yeast: "Hefe", dough: "Teig", puff: "Blätter", pastry: "teig",
  rice: "Reis", pasta: "Pasta", reheat: "Aufwärmen", stew: "Schmorgericht", goulash: "Gulasch", meat: "Fleisch",
  meatballs: "Fleischbällchen", meatloaf: "Hackbraten", minced: "Hack", joint: "Braten", knuckle: "Haxe", loin: "Lende",
  ribs: "Rippchen", tenderloin: "Filet", sirloin: "Roastbeef", medium: "medium", rare: "englisch", welldone: "durch",
  stuffed: "gefüllt", unstuffed: "ungefüllt", halved: "halbiert", partcooked: "vorgebacken", bone: "Knochen",
  boneless: "ohne Knochen", with: "mit", tray: "Blech", tin: "Form", tins: "Formen", loaf: "Laib", levels: "Ebenen",
  multigrain: "Mehrkorn", wholemeal: "Vollkorn", white: "Weiß", rye: "Roggen", wheat: "Weizen", ciabatta: "Ciabatta",
  croissants: "Croissants", pretzels: "Brezeln", scones: "Scones", macaroons: "Makronen", meringue: "Baiser",
  souffles: "Soufflés", cheese: "Käse", breaded: "paniert", escalopes: "Schnitzel", fingers: "Stäbchen", squid: "Tintenfisch",
  rings: "Ringe", nuggets: "Nuggets", croquettes: "Kroketten", gratin: "Gratin", augratin: "überbacken", popcorn: "Popcorn",
  cup: "Tasse", small: "klein", amounts: "Mengen", plated: "Teller", meal: "Gericht", oven: "Ofen", hashbrowns: "Rösti",
  french: "", fries: "Pommes", frenchfries: "Pommes", sweetpotatoes: "Süßkartoffeln", boiled: "gekocht", skin: "Schale",
  basmati: "Basmati", brown: "Natur", longgrain: "Langkorn", parboiled: "Parboiled", couscous: "Couscous", millet: "Hirse",
  polenta: "Polenta", risotto: "Risotto", barley: "Graupen", pearl: "Perl", spinach: "Spinat", poultry: "Geflügel",
  portions: "Portionen", moist: "saftig", dry: "trocken", deep: "tief", shallow: "flach", topping: "Belag", base: "Boden",
  crumble: "Crumble", fruit: "Obst", cheesecake: "Käsekuchen", muffin: "Muffin", gammon: "Kochschinken", ham: "Schinken",
  belly: "Bauch", roulade: "Roulade", christmas: "Weihnachts", stollen: "Stollen", bundtcake: "Gugelhupf", leavened: "Hefe",
  danish: "Plunder", choux: "Brand", sausages: "Würstchen", skewers: "Spieße", oyster: "Auster", vealossobuco: "Ossobuco",
  ossobuco: "Ossobuco", pavlova: "Pavlova", mooncake: "Mondkuchen", empanada: "Empanada", boerek: "Börek", pierogi: "Piroggen",
  tarteflambee: "Flammkuchen", yorkshirepudding: "Yorkshire Pudding", victoriaspongecake: "Victoria Sponge", swissroll: "Biskuitrolle",
  quichetart: "Quiche", volauvents: "Pasteten", eggplant: "Aubergine", pumpkin: "Kürbis", slices: "Scheiben",
  pepper: "Paprika", rabbit: "Kaninchen", venison: "Hirsch", roevenison: "Reh", wildboar: "Wildschwein", shoulder: "Schulter",
  neck: "Nacken", crackling: "Kruste", saddle: "Rücken", rump: "Hüfte", topside: "Oberschale", rolled: "Roll",
  smoked: "geräuchert", poulard: "Poularde", fry: "Kotelett", chop: "Kotelett", leg: "Keule", thigh: "Oberkeule",
  crown: "Krone", plaited: "Zopf", savarin: "Savarin", baklava: "Baklava", odourfilter: "Geruchsfilter",
  cannelloni: "Cannelloni", goujons: "Streifen", pockets: "Taschen", filled: "gefüllt", thin: "dünn", thick: "dick",
  crust: "Boden", slice: "Stück", bakeditems: "Backwaren", reheatvegetables: "Gemüse aufwärmen", onepizza: "1 Pizza",
  wholefish: "ganzer Fisch", stuffedpepper: "gefüllte Paprika", soft: "weich", spelt: "Dinkel", grain: "Getreide",
  coarse: "grob", ground: "gemahlen", unripe: "Grün", softwheat: "Weichweizen", mushroom: "Pilz", bacon: "Speck", roll: "Rolle",
  jam: "Marmeladen", piped: "Spritz", individual: "einzeln", molds: "Förmchen", rich: "reich", blindbake: "blind backen",
  victoria: "Victoria", british: "britisch", style: "", gbstyle: "", egs: "", fatless: "fettfrei", cooked: "gegart", ingredients: "Zutaten", raw: "roh",
  onbakingtray: "auf dem Blech", onabakingtray: "auf dem Blech", inaloaftin: "in Kastenform", onthebone: "mit Knochen",
  on2levels: "auf 2 Ebenen", inpizzatray: "im Pizzablech", inindividualmolds: "in Förmchen", indeeptins: "in hohen Formen",
  inshallowtins: "in flachen Formen", intins: "in Formen", withskin: "mit Schale", wskin: "mit Schale", withvegetables: "mit Gemüse",
  withcracklingegshoulder: "mit Kruste", withcrackling: "mit Kruste", withpastrybase: "mit Mürbeteigboden", withdrytopping: "mit trockenem Belag",
  withmoisttopping: "mit saftigem Belag", withyeastinaloaftin: "mit Hefe in Kastenform", madefromfreshmincedmeat: "aus frischem Hack",
  roastjoint: "Braten", slowroastjoint: "Niedertemperaturbraten", porkroast: "Schweinebraten", wholechicken: "Hähnchen, ganz",
  freshbreadrolls: "Frische Brötchen", freshsweetbreadrolls: "Süße Brötchen", bakingtray: "Blech", baking: "Back",
  partcookedbreadrolls: "Aufbackbrötchen", partcookedbreadrollsorbaguette: "Aufbackbrötchen/Baguette", partcookedrollsorbaguettefrozen: "Aufbackbrötchen, tiefgekühlt",
  potatogratin: "Kartoffelgratin", vegetablesaugratin: "Gemüse überbacken", fishfingers: "Fischstäbchen", fishfillet: "Fischfilet",
  chickenbreastfillet: "Hähnchenbrustfilet", chickendrumsticks: "Hähnchenunterschenkel", chickenlegs: "Hähnchenkeulen", chickenparts: "Hähnchenteile",
  duckbreast: "Entenbrust", goosebreast: "Gänsebrust", gooselegs: "Gänsekeulen", turkeybreast: "Putenbrust", turkeythigh: "Putenoberkeule",
  filletofbeef: "Rinderfilet", filletofpork: "Schweinefilet", knuckleofpork: "Schweinshaxe", knuckleofveal: "Kalbshaxe", legoflamb: "Lammkeule",
  saddleofveal: "Kalbsrücken", jointofveal: "Kalbsbraten", jointofpork: "Schweinebraten", breastofveal: "Kalbsbrust", roastporkloin: "Schweinelende",
  porkneckjoint: "Schweinenacken", rolledporkjoint: "Rollbraten", rolledturkeyjoint: "Putenrollbraten", roastbeef: "Roastbeef",
  potatowedges: "Kartoffelspalten", bakedpotatoes: "Ofenkartoffeln", lasagneflat: "Lasagne, flach", lasagnehigh: "Lasagne, hoch",
  chipsfrozen: "Pommes, tiefgekühlt", pizzafrozen: "Pizza, tiefgekühlt", pizzachilled: "Pizza, gekühlt", pizzabaguettefrozen: "Pizzabaguette, tiefgekühlt",
  breadrollsfrozen: "Brötchen, tiefgekühlt", strudelfrozen: "Strudel, tiefgekühlt", lasagnefrozen: "Lasagne, tiefgekühlt",
  sweetstrudel: "Süßer Strudel", spongecakewithdrytopping: "Rührkuchen mit trockenem Belag", whitebread: "Weißbrot", wholemealbread: "Vollkornbrot",
  drying: "Trocknen", fruits: "Früchte", herbs: "Kräuter", melting: "Schmelzen", butter: "Butter", chocolate: "Schokolade",
  oil: "Öl", flavouring: "aromatisieren", large: "groß", slowcook: "Niedertemperatur", yoghurt: "Joghurt", warming: "Wärmen",
  plates: "Teller", cups: "Tassen", proving: "gehen lassen", eggs: "Eier", defrosting: "Auftauen", keepwarm: "Warmhalten",
  reheatplatedmeal: "Tellergericht aufwärmen", reheatsmallamounts: "Kleine Mengen aufwärmen", cup: "Tasse",
};
const DISH_MOD = {
  steam: ["Dampf", "steam"], microwave: ["Mikrowelle", "microwave"], meatprobe: ["Bratenthermometer", "meat probe"],
  bakingsensor: ["Backsensor", "baking sensor"], browningdetection: ["Bräunungserkennung", "browning detection"],
};

/* ------------------------------------------------------------------ */
/* Hilfsfunktionen                                                     */
/* ------------------------------------------------------------------ */
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const canon = (s) => String(s ?? "").toLowerCase().replace(/[^a-z0-9]/g, "");
const norm = (s) => String(s ?? "").toLowerCase()
  .replace(/ä/g, "a").replace(/ö/g, "o").replace(/ü/g, "u").replace(/ß/g, "ss");
// Dateipfad/URL eines Videos in eine im Browser abspielbare Adresse umwandeln
const _selMem = new Map(); // Gerät -> zuletzt ausgewähltes Programm {raw, t}
function hcMediaUrl(v) {
  const s = String(v ?? "").trim();
  if (!s || BAD.has(s.toLowerCase())) return null;
  if (/^https?:\/\//i.test(s) || /^\/(local|api)\//.test(s)) return s;
  const m = /^\/?config\/www\/(.+)$/.exec(s) || /^\/?homeassistant\/www\/(.+)$/.exec(s) || /^www\/(.+)$/.exec(s);
  return m ? `/local/${m[1]}` : null;
}
const BAD = new Set(["unavailable", "unknown", "", "none", undefined, null]);
const okState = (st) => st && !BAD.has(st.state);
const lastSeg = (v) => String(v ?? "").split(".").pop();
const cap = (s) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

function fmtDur(sec, lang) {
  if (sec == null || isNaN(sec)) return "–";
  sec = Math.max(0, Math.round(sec));
  if (sec >= 3600) {
    const tm = Math.round(sec / 60), h = Math.floor(tm / 60), m = tm % 60;
    return `${h}:${String(m).padStart(2, "0")} h`;
  }
  return `${Math.max(sec > 0 ? 1 : 0, Math.round(sec / 60))} min`;
}
function fmtClock(date) {
  if (!date) return "–";
  return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
}
function toSeconds(st) {
  if (!okState(st)) return null;
  const v = parseFloat(st.state);
  if (isNaN(v)) return null;
  const u = (st.attributes.unit_of_measurement || "s").toLowerCase();
  if (u === "h") return v * 3600;
  if (u === "min") return v * 60;
  if (u === "d") return v * 86400;
  return v;
}

/* Programmschlüssel analysieren */
const PROG_PREFIXES = [
  "cookingovenprogram", "dishcaredishwasherprogram", "consumerproductscoffeemakerprogram", "laundrycarewasherdryerprogram",
  "laundrycarewasherprogram", "laundrycaredryerprogram", "cookinghoodprogram", "cookinghobprogram", "consumerproductscleaningrobotprogram",
  "refrigerationprogram", "cookingcommonprogram", "bshcommonprogram",
];
function progInfo(raw) {
  const c = canon(raw);
  let rest = c;
  for (const p of PROG_PREFIXES) if (rest.startsWith(p)) { rest = rest.slice(p.length); break; }
  let cat = "prog";
  if (/^favorite/.test(rest)) cat = "fav";
  else if (/^(dish|individualizer)/.test(rest)) cat = "dish";
  else if (/^heatingmode/.test(rest)) cat = "heat";
  else if (/^microwave/.test(rest)) cat = "micro";
  else if (/^steammodes/.test(rest)) cat = "steam";
  else if (/^(cleaning|cleaningmodes)/.test(rest)) cat = "clean";
  else if (/^subsequentmode/.test(rest)) cat = "hidden";
  else if (/^beverage/.test(rest)) cat = "drink";
  else if (/^coffeeworld/.test(rest)) cat = "world";
  const tail = rest.replace(/^(heatingmode|steammodes|cleaningmodes|cleaning|beverage|coffeeworld|subsequentmode)/, "");
  return { canon: c, rest, tail, cat };
}

/* Gerichtename aus Rohschlüssel bauen (z. B. cooking_oven_program_dish_recommendation_conv_bakingsensor_pizza) */
const DISH_KEYS = Object.keys(DISH_WORDS).sort((a, b) => b.length - a.length);
function segmentWords(str) {
  const out = [];
  let i = 0, unknown = "";
  while (i < str.length) {
    if (/\d/.test(str[i])) {
      let j = i; while (j < str.length && /\d/.test(str[j])) j++;
      if (unknown) { out.push({ raw: unknown }); unknown = ""; }
      out.push({ num: str.slice(i, j) }); i = j; continue;
    }
    const w = DISH_KEYS.find((k) => k && str.startsWith(k, i));
    if (w) {
      if (unknown) { out.push({ raw: unknown }); unknown = ""; }
      out.push({ word: w }); i += w.length;
    } else { unknown += str[i]; i++; }
  }
  if (unknown) out.push({ raw: unknown });
  return out;
}
/* Feste, grammatisch richtige Namen aller Ofen-Gerichte (de/en) */
const DISH_NAME = {"bakeditems":["Backwaren","Baked goods"],"beefroulade":["Rinderroulade","Beef roulade"],"belly":["Schweinebauch","Pork belly"],"bread":["Brot","Bread"],"breadrollsbaguette":["Brötchen & Baguette","Bread rolls & baguette"],"chinesecheesecake":["Chinesischer Käsekuchen","Chinese cheesecake"],"fishwholestew":["Ganzer Fisch, geschmort","Whole fish, braised"],"goosebreast":["Gänsebrust","Goose breast"],"goulash":["Gulasch","Goulash"],"grilledvegetables":["Gegrilltes Gemüse","Grilled vegetables"],"cannelloni":["Cannelloni","Cannelloni"],"chickengoujonsnuggets":["Hähnchen-Nuggets","Chicken goujons & nuggets"],"chickenlegswithvegetables":["Hähnchenkeulen mit Gemüse","Chicken legs with vegetables"],"chips":["Pommes frites","Chips"],"croquettes":["Kroketten","Croquettes"],"defrostbreadrolls":["Brötchen auftauen","Defrost bread rolls"],"lasagnefrozen":["Lasagne, tiefgekühlt","Lasagne, frozen"],"meatloafmadefromfreshmincedmeat":["Hackbraten","Meatloaf"],"minipizzas":["Mini-Pizzen","Mini pizzas"],"pizzathickcrust1slicefrozen":["Pizza, dicker Boden, 1 Stück, tiefgekühlt","Pizza, thick crust, 1 slice, frozen"],"pizzathincrust1slice":["Pizza, dünner Boden, 1 Stück","Pizza, thin crust, 1 slice"],"potatopocketsfilled":["Gefüllte Kartoffeltaschen","Filled potato pockets"],"squidringsbreaded":["Panierte Tintenfischringe","Breaded squid rings"],"bakesavouryfreshcookedingredients":["Herzhafter Auflauf (gegarte Zutaten)","Savoury bake (cooked ingredients)"],"bonelessporkneckjoint":["Schweinenackenbraten ohne Knochen","Boneless pork neck joint"],"fatlessspongecake":["Fettfreier Biskuit","Fatless sponge cake"],"flatbread":["Fladenbrot","Flatbread"],"halvedchicken":["Halbes Hähnchen","Halved chicken"],"jointofporkwithcracklingegshoulder":["Krustenbraten","Pork joint with crackling"],"pastadumplingspotatoesrice":["Nudeln, Klöße, Kartoffeln, Reis","Pasta, dumplings, potatoes, rice"],"potatogratinrawingredients4cmdeep":["Kartoffelgratin (roh, 4 cm hoch)","Potato gratin (raw, 4 cm deep)"],"reheatplatedmeal":["Tellergericht aufwärmen","Reheat plated meal"],"turkeybreast":["Putenbrust","Turkey breast"],"unstuffedchicken":["Hähnchen, ungefüllt","Chicken, unstuffed"],"wheatbreadmultigrainwheatbreadinaloaftin":["Weizen-/Mehrkornbrot in der Kastenform","Wheat / multigrain bread in a loaf tin"],"wheatbreadmultigrainwheatbreadonbakingtray":["Weizen-/Mehrkornbrot auf dem Blech","Wheat / multigrain bread on a tray"],"whitebreadinaloaftin":["Weißbrot in der Kastenform","White bread in a loaf tin"],"whitebreadonabakingtray":["Weißbrot auf dem Blech","White bread on a tray"],"wholebakedpotatoes":["Ganze Ofenkartoffeln","Whole baked potatoes"],"mooncake":["Mondkuchen","Mooncake"],"pavlova":["Pavlova","Pavlova"],"potroastedbeef":["Rinderschmorbraten","Pot roast beef"],"reheatvegetables":["Gemüse aufwärmen","Reheat vegetables"],"roastjoint":["Braten","Roast joint"],"salmonfillet":["Lachsfilet","Salmon fillet"],"scandinavianchristmasham":["Skandinavischer Weihnachtsschinken","Scandinavian Christmas ham"],"slowroastjoint":["Niedertemperaturbraten","Slow roast joint"],"bonelesslegoflambmedium":["Lammkeule ohne Knochen, medium","Boneless leg of lamb, medium"],"bonelesslegoflambwelldone":["Lammkeule ohne Knochen, durchgegart","Boneless leg of lamb, well done"],"bonelesslegofroevenison":["Rehkeule ohne Knochen","Boneless leg of roe venison"],"bonelesslegofvenison":["Hirschkeule ohne Knochen","Boneless leg of venison"],"breastofvealstuffed":["Gefüllte Kalbsbrust","Stuffed breast of veal"],"chickenparts":["Hähnchenteile","Chicken pieces"],"filletofbeefmedium":["Rinderfilet, medium","Fillet of beef, medium"],"fishfilletgratinated":["Überbackenes Fischfilet","Fish fillet au gratin"],"fishfilletstew":["Fischfilet, geschmort","Fish fillet, braised"],"jointofveallean":["Kalbsbraten, mager","Joint of veal, lean"],"jointofvealmarbled":["Kalbsbraten, durchwachsen","Joint of veal, marbled"],"knuckleofpork":["Schweinshaxe","Knuckle of pork"],"knuckleofveal":["Kalbshaxe","Knuckle of veal"],"legoflambonthebonewelldone":["Lammkeule mit Knochen, durchgegart","Leg of lamb on the bone, well done"],"multigrainryebreadwithyeastinaloaftin":["Mehrkorn-Roggenbrot mit Hefe in der Kastenform","Multigrain rye bread with yeast in a loaf tin"],"norwegianchristmasbelly":["Norwegischer Weihnachtsbauch (Ribbe)","Norwegian Christmas belly"],"pizzawiththickbaseonepizza":["Pizza mit dickem Boden, 1 Stück","Pizza with thick base, 1 pizza"],"pizzawiththinbaseonepizza":["Pizza mit dünnem Boden, 1 Stück","Pizza with thin base, 1 pizza"],"porkchopfryonthebone":["Schweinekotelett mit Knochen","Pork chop on the bone"],"poulardunstuffed":["Poularde, ungefüllt","Poularde, unstuffed"],"roastporkloin":["Schweinelendenbraten","Roast pork loin"],"roastwholefish":["Ganzer Fisch, gebraten","Roast whole fish"],"roastbeefenglish":["Roastbeef, englisch","Roast beef, rare"],"roastbeefmedium":["Roastbeef, medium","Roast beef, medium"],"rolledporkjoint":["Schweinerollbraten","Rolled pork joint"],"saddleofvenisononthebone":["Hirschrücken mit Knochen","Saddle of venison on the bone"],"smokedporkbonedrolledfry":["Kasseler ohne Knochen, gerollt","Smoked pork, boned and rolled"],"smokedporkonthebone":["Kasseler mit Knochen","Smoked pork on the bone"],"topsideandtoprump":["Rinderoberschale & Hüfte","Topside & top rump"],"unstuffedduck":["Ente, ungefüllt","Duck, unstuffed"],"unstuffedgoose":["Gans, ungefüllt","Goose, unstuffed"],"unstuffedsmallturkey":["Kleine Pute, ungefüllt","Small turkey, unstuffed"],"wholerabbit":["Ganzes Kaninchen","Whole rabbit"],"wholemealbreadonbakingtray":["Vollkornbrot auf dem Blech","Wholemeal bread on a tray"],"wildboarroast":["Wildschweinbraten","Wild boar roast"],"stewwithmeat":["Schmorgericht mit Fleisch","Stew with meat"],"stewwithvegetables":["Schmorgericht mit Gemüse","Stew with vegetables"],"vealossobuco":["Ossobuco vom Kalb","Veal ossobuco"],"wholeroastsweetpotatoes":["Ganze gebackene Süßkartoffeln","Whole roast sweet potatoes"],"basmatirice":["Basmatireis","Basmati rice"],"boiledpotatoes":["Salzkartoffeln","Boiled potatoes"],"boiledpotatoeswskin":["Pellkartoffeln","Boiled potatoes in skin"],"brownrice":["Naturreis","Brown rice"],"cakedrydefrost":["Trockenen Kuchen auftauen","Defrost dry cake"],"couscous":["Couscous","Couscous"],"defrostcakesmoist":["Saftigen Kuchen auftauen","Defrost moist cake"],"defrostfishfillet":["Fischfilet auftauen","Defrost fish fillet"],"defrostfishwhole":["Ganzen Fisch auftauen","Defrost whole fish"],"defrostmeat":["Fleisch auftauen","Defrost meat"],"defrostmultigrainbread":["Mehrkornbrot auftauen","Defrost multigrain bread"],"defrostpoultryportions":["Geflügelteile auftauen","Defrost poultry portions"],"defrostspinach":["Spinat auftauen","Defrost spinach"],"defrostwhitebread":["Weißbrot auftauen","Defrost white bread"],"defrostwholepoultry":["Ganzes Geflügel auftauen","Defrost whole poultry"],"defrostwholemealbread":["Vollkornbrot auftauen","Defrost wholemeal bread"],"longgrainrice":["Langkornreis","Long-grain rice"],"millet":["Hirse","Millet"],"parboiledrice":["Parboiled-Reis","Parboiled rice"],"pearlbarley":["Perlgraupen","Pearl barley"],"polenta":["Polenta","Polenta"],"risotto":["Risotto","Risotto"],"softwheatwhole":["Weichweizen, ganz","Whole soft wheat"],"unripespeltgraincoarseground":["Grünkern, grob geschrotet","Green spelt, coarsely ground"],"vegetablesfresh":["Frisches Gemüse","Fresh vegetables"],"vegetablesfrozen":["Tiefkühlgemüse","Frozen vegetables"],"bakedfrenchfriesfresh":["Frische Ofen-Pommes","Fresh oven chips"],"bakedpotatoes":["Ofenkartoffeln","Baked potatoes"],"bakedpotatoeson2levels":["Ofenkartoffeln auf 2 Ebenen","Baked potatoes on 2 levels"],"breadrolls":["Brötchen","Bread rolls"],"cakesindeeptins":["Kuchen in hohen Formen","Cakes in deep tins"],"cakesinshallowtins":["Kuchen in flachen Formen","Cakes in shallow tins"],"cakesintins":["Kuchen in Formen","Cakes in tins"],"cakesonbakingtray":["Blechkuchen","Cakes on a baking tray"],"flantart":["Flan","Flan tart"],"leavenedcake":["Hefekuchen","Leavened cake"],"muffins":["Muffins","Muffins"],"pizza":["Pizza","Pizza"],"puffpastry":["Blätterteig","Puff pastry"],"savourycakesquiche":["Herzhafte Kuchen & Quiche","Savoury cakes & quiche"],"scones":["Scones","Scones"],"tarteflambee":["Flammkuchen","Tarte flambée"],"biscuits":["Kekse","Biscuits"],"blindbakepastrybase":["Teigboden blindbacken","Blind-bake pastry base"],"boerek":["Börek","Börek"],"bonlessrolledshoulder":["Schulter ohne Knochen, gerollt","Boneless rolled shoulder"],"breadrollsfrozen":["Brötchen, tiefgekühlt","Bread rolls, frozen"],"breadedescalopes":["Panierte Schnitzel","Breaded escalopes"],"chipsfrozen":["Pommes frites, tiefgekühlt","Chips, frozen"],"lasagneflat":["Lasagne, flach","Lasagne, flat"],"lasagneflatfrozen":["Lasagne, flach, tiefgekühlt","Lasagne, flat, frozen"],"lasagnehigh":["Lasagne, hoch","Lasagne, high"],"partcookedbreadrolls":["Aufbackbrötchen","Part-baked bread rolls"],"partcookedbreadrollsfrozen":["Aufbackbrötchen, tiefgekühlt","Part-baked bread rolls, frozen"],"pizzafrozen":["Pizza, tiefgekühlt","Pizza, frozen"],"potatowedges":["Kartoffelspalten","Potato wedges"],"chickenbreastfillet":["Hähnchenbrustfilet","Chicken breast fillet"],"chickenbreastfilletgrill":["Hähnchenbrustfilet, gegrillt","Chicken breast fillet, grilled"],"chickendrumsticks":["Hähnchenunterschenkel","Chicken drumsticks"],"chilledlasagne":["Lasagne, gekühlt","Chilled lasagne"],"empanada":["Empanada","Empanada"],"fishfilletbreaded":["Paniertes Fischfilet","Breaded fish fillet"],"fishfingers":["Fischstäbchen","Fish fingers"],"fruitcrumble":["Obst-Crumble","Fruit crumble"],"fruittartorcheesecakewithpastrybase":["Obstkuchen oder Käsekuchen mit Mürbeteigboden","Fruit tart or cheesecake with pastry base"],"gammonjoint":["Schinkenbraten","Gammon joint"],"gratinatebreadslices":["Überbackene Brotscheiben","Gratinated bread slices"],"grillbread":["Grillbrot","Grill bread"],"grilledeggplantslices":["Gegrillte Auberginenscheiben","Grilled aubergine slices"],"grilledpumpkinwedges":["Gegrillte Kürbisspalten","Grilled pumpkin wedges"],"hashbrowns":["Rösti","Hash browns"],"hashbrownsgb":["Rösti (UK)","Hash browns (UK)"],"jamtarts":["Marmeladentörtchen","Jam tarts"],"jamtarts2levels":["Marmeladentörtchen auf 2 Ebenen","Jam tarts on 2 levels"],"lambkarree":["Lammkarree","Rack of lamb"],"loinjoint":["Lendenbraten","Loin joint"],"macaroons":["Makronen","Macaroons"],"stuffedchicken":["Hähnchen, gefüllt","Chicken, stuffed"],"meatballs":["Fleischbällchen","Meatballs"],"meringue":["Baiser","Meringue"],"freshlasagne":["Frische Lasagne","Fresh lasagne"],"duckbreast":["Entenbrust","Duck breast"],"roasthalvedpotatoes":["Halbierte Ofenkartoffeln","Roast halved potatoes"],"simplespongecake":["Einfacher Rührkuchen","Simple sponge cake"],"spongefruitflan":["Obstboden (Biskuit)","Sponge fruit flan"],"mushroombaconroll":["Pilz-Speck-Rolle","Mushroom & bacon roll"],"odourfilter":["Geruchsfilter","Odour filter"],"ovencheese":["Ofenkäse","Oven cheese"],"ovencheesebreaded":["Panierter Ofenkäse","Breaded oven cheese"],"pierogi":["Piroggen","Pierogi"],"pipedcookies":["Spritzgebäck","Piped cookies"],"pizzabaguettefrozen":["Pizzabaguette, tiefgekühlt","Pizza baguette, frozen"],"pizzachilled":["Pizza, gekühlt","Pizza, chilled"],"pizzafreshonbakingtray":["Frische Pizza auf dem Blech","Fresh pizza on a tray"],"pizzafreshthinbaseinpizzatray":["Frische Pizza, dünner Boden, im Pizzablech","Fresh thin-base pizza in a pizza tray"],"porkribsjoint":["Schweinerippchen","Pork ribs"],"porkroast":["Schweinebraten","Pork roast"],"quichetart":["Quiche","Quiche"],"richfruitcake":["Englischer Früchtekuchen","Rich fruit cake"],"roastfreshoyster":["Gebratene frische Austern","Roast fresh oysters"],"roastskewers":["Grillspieße","Roast skewers"],"roastsquid":["Gebratener Tintenfisch","Roast squid"],"scones2levels":["Scones auf 2 Ebenen","Scones on 2 levels"],"shortcrustpastrydishes":["Mürbeteiggebäck","Shortcrust pastry dishes"],"shortcrustpastryflanbase":["Mürbeteig-Tortenboden","Shortcrust flan base"],"shortcrustpastrywithmoisttopping":["Mürbeteig mit saftigem Belag","Shortcrust pastry with moist topping"],"shoulderonthebone":["Schulter mit Knochen","Shoulder on the bone"],"slicesofmeatinsauceegschnitzelstew":["Fleisch in Soße (z. B. Geschnetzeltes)","Meat slices in sauce (e.g. stew)"],"smallcakes":["Kleingebäck","Small cakes"],"smallcakes2levels":["Kleingebäck auf 2 Ebenen","Small cakes on 2 levels"],"soufflesinindividualmolds":["Soufflés in Förmchen","Soufflés in individual moulds"],"spongecakewithdrytopping":["Rührkuchen mit trockenem Belag","Sponge cake with dry topping"],"spongecakewithmoisttopping":["Rührkuchen mit saftigem Belag","Sponge cake with moist topping"],"spongeflanbase":["Biskuit-Tortenboden","Sponge flan base"],"bakesweetfresh":["Süßer Auflauf","Sweet bake"],"baklava":["Baklava","Baklava"],"chouxpastry":["Brandteiggebäck","Choux pastry"],"ciabatta":["Ciabatta","Ciabatta"],"croissantsdough":["Croissants","Croissants"],"danishpastry":["Plundergebäck","Danish pastry"],"filletofpork":["Schweinefilet","Fillet of pork"],"freshbreadrolls":["Frische Brötchen","Fresh bread rolls"],"freshsweetbreadrolls":["Frische süße Brötchen","Fresh sweet bread rolls"],"gooselegs":["Gänsekeulen","Goose legs"],"goosestuffed":["Gans, gefüllt","Goose, stuffed"],"roastporkchoponthebone":["Schweinekotelett mit Knochen, gebraten","Roast pork chop on the bone"],"rolledturkeyjoint":["Putenrollbraten","Rolled turkey joint"],"saddleofveal":["Kalbsrücken","Saddle of veal"],"sirloinmedium":["Roastbeef, medium","Sirloin, medium"],"sirloinrare":["Roastbeef, englisch","Sirloin, rare"],"tenderloinmedium":["Filet, medium","Tenderloin, medium"],"turkeythigh":["Putenoberkeule","Turkey thigh"],"partcookedbreadrollsorbaguette":["Aufbackbrötchen oder Baguette","Part-baked rolls or baguette"],"partcookedrollsorbaguettefrozen":["Aufbackbrötchen oder Baguette, tiefgekühlt","Part-baked rolls or baguette, frozen"],"pretzelsdough":["Brezeln","Pretzels"],"savarinplaitedloaf":["Savarin & Hefezopf","Savarin & plaited loaf"],"stuffedduck":["Ente, gefüllt","Duck, stuffed"],"stuffedpepper":["Gefüllte Paprika","Stuffed peppers"],"sweetstrudel":["Süßer Strudel","Sweet strudel"],"whitebread":["Weißbrot","White bread"],"yeastleavenedbundtcake":["Hefe-Gugelhupf","Yeast bundt cake"],"yeaststollen":["Hefestollen","Yeast stollen"],"strudelfrozen":["Strudel, tiefgekühlt","Strudel, frozen"],"stuffedvegetables":["Gefülltes Gemüse","Stuffed vegetables"],"swissroll":["Biskuitrolle","Swiss roll"],"swissrollgb":["Biskuitrolle (UK)","Swiss roll (UK)"],"tart":["Tarte","Tart"],"turkeycrownbritishstyle":["Putenbrust am Knochen (britisch)","Turkey crown, British style"],"vegetablesaugratin":["Gemüse, überbacken","Vegetables au gratin"],"victoriaspongecake":["Victoria Sponge Cake","Victoria sponge cake"],"victoriaspongecake2levels":["Victoria Sponge Cake auf 2 Ebenen","Victoria sponge cake on 2 levels"],"volauvents":["Pastetchen","Vol-au-vents"],"wholechicken":["Ganzes Hähnchen","Whole chicken"],"yeastcakewithdrytopping":["Hefekuchen mit trockenem Belag","Yeast cake with dry topping"],"yeastcakewithmoisttopping":["Hefekuchen mit saftigem Belag","Yeast cake with moist topping"],"yorkshirepudding":["Yorkshire Pudding","Yorkshire pudding"],"cup":["Tasse","Cup"],"microwavepopcornsavoury":["Popcorn, salzig","Popcorn, savoury"],"microwavepopcornsweet":["Popcorn, süß","Popcorn, sweet"],"reheatsmallamounts":["Kleine Mengen aufwärmen","Reheat small amounts"]};
function dishLabel(raw, lang) {
  const parts = String(raw).toLowerCase().split(/[_.]/).filter(Boolean);
  const idx = parts.findIndex((p) => p === "dish" || p === "individualizer");
  let tail = idx >= 0 ? parts.slice(idx + 1) : parts.slice(-1);
  tail = tail.filter((p) => !["automatic", "recommendation", "conv"].includes(p));
  const mods = [];
  const names = [];
  for (const p of tail) {
    if (DISH_MOD[p]) mods.push(DISH_MOD[p][lang === "de" ? 0 : 1]);
    else names.push(p);
  }
  const name = names.join("");
  if (!name) return null;
  const fx = DISH_NAME[name.replace(/[^a-z0-9]/g, "")];
  if (fx) return { label: fx[lang === "de" ? 0 : 1], mods };
  let label;
  if (lang === "de") {
    const seg = segmentWords(name);
    const unknownLen = seg.filter((s) => s.raw).reduce((a, s) => a + s.raw.length, 0);
    if (unknownLen > 2) label = cap(name);
    else {
      const words = seg.map((s) => (s.num ? (s.num === "2" ? "2" : s.num) : s.word ? DISH_WORDS[s.word] : s.raw)).filter((w) => w !== "" && w != null);
      label = words.join(" ").replace(/ teig/g, "teig").replace(/Blätter teig/g, "Blätterteig").replace(/\s+/g, " ").trim();
      label = cap(label);
    }
  } else {
    const seg = segmentWords(name);
    const unknownLen = seg.filter((s) => s.raw).reduce((a, s) => a + s.raw.length, 0);
    label = unknownLen > 2 ? cap(name) : cap(seg.map((s) => s.num || s.word || s.raw).join(" "));
  }
  return { label, mods };
}

/* ------------------------------------------------------------------ */
/* Geräteerkennung                                                     */
/* ------------------------------------------------------------------ */
const TYPE_RULES = [
  ["washerdryer", /washerdryer|waschtrockner/],
  ["dishwasher", /dishwasher|dishcare|geschirrspul|spulmaschine/],
  ["washer", /laundrycarewasher|(^|[^a-z])washer|waschmaschine/],
  ["dryer", /dryer|trockner/],
  ["coffee", /coffee|kaffee/],
  ["winecooler", /winecooler|weinkuhl|weinklima|wine/],
  ["cleaningrobot", /cleaningrobot|roxxter|saugrobot|robotvacuum/],
  ["humidifier", /humidifier|luftbefeucht|luftentfeucht/],
  ["purifier", /purifier|luftreinig|air.?clean/],
  ["cookprocessor", /cookprocessor|cookit|kuchenmaschine|kochmaschine/],
  ["warmingdrawer", /warmingdrawer|warmeschublade|warming/],
  ["oven", /oven|backofen|herd|cookingoven|dampfgarer|steamer/],
  ["microwave", /^microwave$|mikrowelle/],
  ["fridge", /fridgefreezer|refrigerator|fridge|kuhlschrank|kuhl-gefrier|refrigeration/],
  ["freezer", /freezer|gefrier/],
  ["hob", /(^|[^a-z])hob|kochfeld|cookinghob/],
  ["hood", /hood|dunstabzug|abzugshaube/],
];
const TYPE_META = {
  oven: { color: "#ff8a3d", icon: "oven" }, dishwasher: { color: "#5aa9ff", icon: "dishwasher" },
  washer: { color: "#36cfc4", icon: "washer" }, dryer: { color: "#f2a65a", icon: "dryer" }, washerdryer: { color: "#36cfc4", icon: "washer" },
  coffee: { color: "#e0a96d", icon: "coffee" }, fridge: { color: "#8fb8ff", icon: "fridge" }, freezer: { color: "#9ad7ff", icon: "fridge" },
  hob: { color: "#ff6a4d", icon: "hob" }, hood: { color: "#a0b4c8", icon: "hood" }, warmingdrawer: { color: "#ffb26b", icon: "drawer" },
  winecooler: { color: "#d46a8c", icon: "fridge" }, cleaningrobot: { color: "#5fd08a", icon: "robot" },
  cookprocessor: { color: "#f2c14e", icon: "cookit" }, microwave: { color: "#b3a6ff", icon: "micro" },
  generic: { color: "#9d8cff", icon: "generic" },
};
function detectType(text) {
  const t = norm(text).replace(/\s+/g, "");
  for (const [type, re] of TYPE_RULES) if (re.test(t)) return type;
  return "generic";
}

let _discCache = null;
function discover(hass) {
  if (_discCache && _discCache.d === hass.devices && _discCache.e === hass.entities) return _discCache.r;
  const r = _discover(hass);
  _discCache = { d: hass.devices, e: hass.entities, r };
  return r;
}
function _discover(hass) {
  const groups = new Map();
  const byDevice = new Map();
  const devices = hass.devices || {};
  for (const [id, dev] of Object.entries(devices)) {
    const ids = dev.identifiers || [];
    const ident = ids.find((i) => SOURCES[i[0]]);
    if (!ident) continue;
    const platform = ident[0];
    if (canon(ident[1]) === "homeconnect") continue; // Dienst-Gerät von Home Connect Alt
    const m = String(ident[1]).match(/\d{9,}/);
    const key = m ? m[0] : canon(ident[1]) || id;
    if (!groups.has(key)) groups.set(key, { key, devices: [], entities: [] });
    const g = groups.get(key);
    g.devices.push({ id, platform, dev });
    byDevice.set(id, { g, platform });
  }
  for (const ent of Object.values(hass.entities || {})) {
    const hit = byDevice.get(ent.device_id);
    if (!hit) continue;
    const platform = SOURCES[ent.platform] ? ent.platform : hit.platform;
    hit.g.entities.push({ eid: ent.entity_id, platform, rank: SOURCES[platform].rank, reg: ent, devName: (hit.g.devices.find((d) => d.id === ent.device_id)?.dev) });
  }
  for (const g of groups.values()) {
    const named = [...g.devices].sort((a, b) => NAME_PRIORITY.indexOf(a.platform) - NAME_PRIORITY.indexOf(b.platform))[0];
    g.name = named.dev.name_by_user || named.dev.name;
    const txt = g.devices.map((d) => `${d.dev.model || ""} ${d.dev.name || ""} ${d.dev.name_by_user || ""}`).join(" ")
      + " " + g.entities.slice(0, 40).map((e) => e.eid).join(" ");
    // ws-Modell (z. B. "Oven", "CoffeeMaker") zuerst prüfen
    const ws = g.devices.find((d) => d.platform === "homeconnect_ws");
    g.type = ws ? detectType(ws.dev.model || "") : "generic";
    if (g.type === "generic") g.type = detectType(txt);
    g.platforms = [...new Set(g.devices.map((d) => d.platform))];
    g.entities.sort((a, b) => a.rank - b.rank);
  }
  return [...groups.values()];
}

/* ------------------------------------------------------------------ */
/* Begriffe -> Entitäten                                               */
/* ------------------------------------------------------------------ */
function entName(hass, e) {
  const st = hass.states[e.eid];
  let n = st?.attributes?.friendly_name || e.eid;
  const dn = e.devName ? (e.devName.name_by_user || e.devName.name) : "";
  if (dn && n.startsWith(dn)) n = n.slice(dn.length).trim();
  if (n.includes(" - ")) n = n.split(" - ").pop();
  return n.trim() || e.eid;
}
function enrich(hass, g) {
  for (const e of g.entities) {
    e.domain = e.eid.split(".")[0];
    e.st = hass.states[e.eid];
    e.name = entName(hass, e);
    e.k = norm(`${e.eid} ${e.reg.translation_key || ""} ${e.name}`);
    e.key = canon(norm(e.name));
    e.cat = e.reg.entity_category || null;
    e.avail = okState(e.st);
  }
}
const isOpState = (e) => e.domain === "sensor" && e.st && (
  (Array.isArray(e.st.attributes.options) && e.st.attributes.options.some((o) => ["run", "finished", "delayedstart", "delayed_start"].includes(o)))
  || /OperationState/.test(e.st.state) || /operation_?state/.test(e.k));
const CONCEPTS = {
  op: { test: isOpState },
  power: { d: ["switch"], re: /einschalter|power|netzschalter/ },
  remaining: { d: ["sensor"], re: /remaining|verbleibende|restzeit/, not: /estimation_?state|autocount/ },
  endtime: { d: ["sensor"], re: /endzeit|end_?time|finish_?time|programmende(?!_)/, test2: (e) => e.st?.attributes?.device_class === "timestamp" },
  progress: { d: ["sensor"], re: /progress|fortschritt/ },
  activeProg: { d: ["sensor", "select"], re: /active_?program|aktives_?programm/ },
  selectedProg: { d: ["select"], re: /selected_?program|ausgewahltes_?programm|_programs( |$)|\.programs/ },
  selectedSensor: { d: ["sensor"], re: /selected_?program/ },
  programName: { d: ["sensor"], re: /program_?name|programname/ },
  baseProgram: { d: ["sensor"], re: /base_?program|baseprogram/ },
  phase: { d: ["sensor"], re: /programmphase|programphase|prozessphase|process_?phase|program_?phase/ },
  door: { d: ["sensor", "binary_sensor"], re: /(^|[._ ])(tur|door|doorstate)([._ 0-9]|$)|doorstate/, not: /alarm|camera_door/ },
  cavity: { d: ["sensor"], re: /cavity|garraum|aktuelle_temperatur|current_?temp/, not: /camera/ },
  setpoint: { d: ["number"], re: /setpoint|solltemperatur|sollwert_?temp|target_?temp/ },
  duration: { d: ["number"], re: /(^|[._ ])(duration|dauer)([._ ]|$)|option_duration/ },
  startIn: { d: ["number", "select"], re: /start_?in|starten_?in|startinrelative|fertig_?in|finish_?in/ },
  light: { d: ["light"], re: /./ },
  lightSwitch: { d: ["switch"], re: /beleuchtung|light/ },
  lightStatus: { d: ["binary_sensor"], re: /innenbeleuchtung|illumination/ },
  camera: { d: ["camera"], re: /./ },
  start: { d: ["button"], re: /(^|[._ ])start([._ ]|$)/, not: /pause|starten_?in|start_?in|timelapse/ },
  startPause: { d: ["button"], re: /start_?pause/ },
  pause: { d: ["button"], re: /pause|pausieren/, not: /start_?pause/ },
  resume: { d: ["button"], re: /fortsetzen|resume/ },
  stop: { d: ["button"], re: /(^|[._ ])stop|abbrechen|stoppen/, not: /timelapse/ },
  childlock: { d: ["switch"], re: /kindersicherung|childlock|child_?lock/ },
  fastpreheat: { d: ["switch"], re: /vorheizen|fastpreheat|fast_?pre_?heat/ },
  alarm: { d: ["number"], re: /wecker|alarm/ },
  waterTank: { d: ["sensor"], re: /wassertank|water_?tank/ },
  meatprobe: { d: ["sensor"], re: /meatprobe|meat_?probe|kerntemp/ },
  level: { d: ["select"], re: /(^|[._ ])stufe|steamassistlevel|microwave_?power/, not: /pyrolys/ },
  notification: { d: ["sensor"], re: /latest_notification_title/ },
  turnFood: { d: ["binary_sensor"], re: /turn_food_now/ },
  snapTime: { d: ["sensor"], re: /image_acquisition_time|last_snapshot_time|snapshot_time|image_time/ },
  snapAge: { d: ["sensor"], re: /snapshot_age|image_age/ },
  camRefresh: { d: ["button"], re: /refresh_snapshot|refresh_image|snapshot_refresh|refresh_camera/ },
  camEnabled: { d: ["switch"], re: /camera_?enabled|kamera_?(aktiv|ein)/ },
  camState: { d: ["sensor"], re: /camera_?state|kamera_?status/, not: /enabled/ },
  camTemp: { d: ["sensor"], re: /camera_?temp|kamera_?temp/ },
  tlRec: { d: ["binary_sensor"], re: /timelapse_?recording|zeitraffer_?aufnahme/ },
  tlStart: { d: ["button"], re: /start_\w*timelapse|timelapse_?start/ },
  tlStop: { d: ["button"], re: /stop_\w*timelapse|timelapse_?stop/ },
  tlBuild: { d: ["button"], re: /build_\w*timelapse|timelapse_?build/ },
  tlDownload: { d: ["button"], re: /download_\w*timelapse/ },
  tlFrames: { d: ["sensor"], re: /timelapse_?frame_?count/ },
  tlFile: { d: ["sensor"], re: /local_?timelapse_?file/ },
  tlLatest: { d: ["sensor"], re: /latest_?timelapse_?file/ },
  tlAvail: { d: ["binary_sensor"], re: /timelapse_?available/ },
  tlError: { d: ["sensor"], re: /timelapse_?error/ },
  browning: { d: ["sensor", "select"], re: /browning|braunung|bräunung/ },
  idosLevel: { d: ["sensor"], re: /i_?dos|dosier/, not: /active|aktiv/ },
  idosSwitch: { d: ["switch", "select"], re: /i_?dos|auto_?dos|dosier|stain|flecken/ },
  turnFoodMsg: { d: ["sensor"], re: /turn_food_message/ },
  salt: { d: ["sensor"], re: /(^|[._ ])(salz|salt)/ },
  rinseAid: { d: ["sensor"], re: /klarspuler|rinse_?aid|rinseaid/ },
  energyF: { d: ["sensor"], re: /energ/, test2: (e) => e.st?.attributes?.unit_of_measurement === "%" },
  waterF: { d: ["sensor"], re: /wasserverbrauch|water_?forecast|waterforecast|wasser/, not: /tank|temperatur|filter|harte/, test2: (e) => e.st?.attributes?.unit_of_measurement === "%" },
  beans: { d: ["select"], re: /bohnenmenge|bean_?amount|beanamount/ },
  fill: { d: ["number"], re: /fullmenge|fill_?quantity|fillquantity/ },
  ratio: { d: ["select"], re: /kaffee_?milch|milk_?ratio|milkratio|coffeemilkratio/ },
  size: { d: ["select"], re: /getrankegrosse|beverage_?size|drink_?size/ },
  waterTemp: { d: ["select"], re: /wassertemperatur|water_?temp|hotwatertemp|coffeetemperature|coffee_temperature/ },
  aroma: { d: ["select"], re: /aroma/ },
  cups: { d: ["select"], re: /(^|[._ ])(tassen|cups)([._ ]|$)/ },
  multi: { d: ["switch"], re: /mehrere|multiple_?bev|multiplebev|doppelbezug/ },
  dripTray: { d: ["sensor"], re: /auffangschale|drip_?tray|driptray/ },
  beanEmpty: { d: ["binary_sensor"], re: /bohnenbehalter|bean_?container/ },
  descaleIn: { d: ["sensor"], re: /entkalkung|descal/ },
  cleanIn: { d: ["sensor"], re: /reinigung_notwendig|clean(ing)?_?(in|count|required)/ },
  calcInfo: { d: ["sensor"], re: /calc_?n_?clean/ },
  filterIn: { d: ["sensor"], re: /wasserfilter|water_?filter/ },
  washTemp: { d: ["select"], re: /temperatur|temperature/, not: /wasser|water|kuhl|gefrier|fridge|freez/ },
  spin: { d: ["select"], re: /schleuder|spin/ },
  idos1: { d: ["sensor"], re: /idos_?1|i_dos_?1|dosier.*1/ },
  idos2: { d: ["sensor"], re: /idos_?2|i_dos_?2|dosier.*2/ },
  counterDrinks: { d: ["sensor"], re: /anzahl|counter/ },
  fridgeSet: { d: ["number"], re: /(kuhl|fridge|refrigerator|chiller).*(temp|soll|setpoint)|setpoint_?temperature_?refrigerator/ },
  freezerSet: { d: ["number"], re: /(gefrier|freezer).*(temp|soll|setpoint)|setpoint_?temperature_?freezer/ },
};
function pick(g, name, opts = {}) {
  const c = CONCEPTS[name];
  const list = g.entities.filter((e) => {
    if (c.test) { if (!c.test(e)) return false; }
    else {
      if (c.d && !c.d.includes(e.domain)) return false;
      if (c.re && !c.re.test(e.k)) return false;
      if (c.not && c.not.test(e.k)) return false;
    }
    if (c.test2 && !c.test2(e)) return false;
    return !!e.st;
  });
  if (opts.all) return list;
  return list.find((e) => e.avail) || list[0] || null;
}

/* ------------------------------------------------------------------ */
/* Modell aus HA-Daten                                                 */
/* ------------------------------------------------------------------ */
function optionLabel(hass, st, opt, lang) {
  try {
    if (hass.formatEntityState && st) {
      const f = hass.formatEntityState(st, opt);
      if (f && f !== opt) return f;
    }
  } catch (e) { /* ignorieren */ }
  const o = String(opt);
  let m;
  if ((m = o.match(/^(\d+)percent$/))) return `${m[1]} %`;
  if ((m = o.match(/^(\d+)c$/))) return `${m[1]} °C`;
  if ((m = o.match(/^level0?(\d+)$/))) return `${lang === "de" ? "Stufe" : "Level"} ${m[1]}`;
  if ((m = o.match(/^rpm(\d+)$/i))) return `${m[1]}`;
  const map = {
    de: { mild: "Mild", normal: "Normal", strong: "Stark", verystrong: "Sehr stark", doubleshot: "Doppio", doubleshotplus: "Doppio+",
      small: "Klein", medium: "Mittel", large: "Groß", verylarge: "Sehr groß", fine: "Fein", balanced: "Ausgewogen", distinctive: "Kräftig",
      two: "2", four: "4", six: "6", on: "An", off: "Aus", cold: "Kalt", gc20: "20 °C", gc30: "30 °C", gc40: "40 °C", gc60: "60 °C", gc90: "90 °C" },
    en: { verystrong: "Very strong", doubleshot: "Double shot", verylarge: "Very large", two: "2", four: "4", six: "6" },
  };
  const k = lastSeg(o).toLowerCase().replace(/[^a-z0-9]/g, "");
  if (map[lang]?.[k]) return map[lang][k];
  if ((m = k.match(/^(?:gc|ul)?(\d+)$/))) return m[1];
  const seg = lastSeg(o).replace(/_/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2");
  return cap(seg);
}

function programLabel(hass, raw, lang, ctx) {
  const info = progInfo(raw);
  if (info.cat === "fav") {
    const n = (ctx.favNames || {})[canon(raw)];
    const num = (raw.match(/(\d+)$/) || [])[1];
    return n || `${lang === "de" ? "Favorit" : "Favorite"} ${num ? parseInt(num, 10) : ""}`.trim();
  }
  let m;
  if ((m = info.rest.match(/^microwave(\d+)watt$/))) return `${lang === "de" ? "Mikrowelle" : "Microwave"} ${m[1]} W`;
  const dict = PROG_NAMES[info.tail] || PROG_NAMES[info.rest];
  if (dict) return dict[lang === "de" ? 0 : 1];
  if (info.cat === "dish") {
    const d = dishLabel(raw, lang);
    if (d) return d.label + (d.mods.length ? ` · ${d.mods.join(", ")}` : "");
  }
  // Übersetzung der offiziellen Integration nutzen
  if (ctx.officialSelect && hass.formatEntityState) {
    const opt = (ctx.officialSelect.attributes.options || []).find((o) => canon(o) === info.canon);
    if (opt) {
      try { const f = hass.formatEntityState(ctx.officialSelect, opt); if (f && f !== opt) return f; } catch (e) { /* */ }
    }
  }
  const camel = lastSeg(raw);
  if (/[A-Z]/.test(camel)) return camel.replace(/([a-z])([A-Z0-9])/g, "$1 $2");
  const parts = String(raw).split("_");
  return cap(parts.slice(-1)[0]);
}

function opCanon(st) {
  if (!okState(st)) return null;
  return lastSeg(st.state).toLowerCase().replace(/[^a-z]/g, "");
}

function buildModel(hass, g, cfg, lang) {
  enrich(hass, g);
  const T = I18N[lang];
  const used = new Set();
  const mark = (e) => { if (e) used.add(e.eid); return e; };
  const ov = cfg.entities || {};
  const P = (name, o) => {
    if (ov[name]) { const st = hass.states[ov[name]]; if (st) return mark({ eid: ov[name], st, avail: okState(st), domain: ov[name].split(".")[0], platform: "override", name: st.attributes.friendly_name, k: norm(ov[name]) }); }
    const list = pick(g, name, { all: true });
    list.forEach(mark);
    if (o && o.all) return list;
    return list.find((e) => e.avail) || list[0] || null;
  };
  const srcUsed = new Set();
  const src = (e) => { if (e && e.avail && e.platform !== "override") srcUsed.add(e.platform); return e; };

  const model = {
    type: cfg.device_type || g.type, name: cfg.name || g.name, key: g.key, demo: false,
    programs: [], options: [], consumables: [], controls: {}, actions: {}, more: [], counters: [],
  };

  // Betriebszustand
  const ops = pick(g, "op", { all: true }).filter((e) => e.avail);
  ops.forEach(mark);
  const op = ops[0];
  src(op);
  let status = opCanon(op?.st);
  const power = src(P("power"));
  const connected = g.entities.filter((e) => e.domain === "binary_sensor" && /verbindung|connected|konnektivitat/.test(e.k));
  const anyAvail = g.entities.some((e) => e.avail);
  if (!status) status = power && power.st.state === "off" ? "off" : (anyAvail ? "inactive" : "offline");
  if (status === "inactive" && power && power.st.state === "on") status = "ready";
  if (!anyAvail || (connected.length && connected.every((e) => e.st?.state === "off"))) status = "offline";
  model.status = status;
  model.running = ["run", "pause", "actionrequired", "delayedstart"].includes(status);
  model.power = power ? { entity: power.eid, on: power.st.state === "on" } : null;

  // Zeiten
  const rem = src(P("remaining"));
  const prog = src(P("progress"));
  const endt = P("endtime");
  let remaining = rem && rem.avail ? toSeconds(rem.st) : null;
  if ((remaining == null) && endt && endt.avail) {
    const d = new Date(endt.st.state);
    if (!isNaN(d)) remaining = Math.max(0, (d - Date.now()) / 1000);
    src(endt);
  }
  model.remaining = model.running ? remaining : null;
  // Kochfeld: die Integrationen melden die Kochzonen-Timer nicht, nur eine abgelaufene Programm-Restzeit (0) – dann gar nichts anzeigen
  if (model.remaining != null && model.remaining <= 0) model.remaining = null;
  model.estDuration = !model.running && remaining ? remaining : null;
  const pv = prog && prog.avail ? parseFloat(prog.st.state) : NaN;
  model.progress = model.running && !isNaN(pv) ? Math.max(0, Math.min(100, pv)) : (status === "finished" ? 100 : null);
  // Kochfeld: Kochzonen (Home Connect Local liefert je Zone Status, Leistungsstufe, Timer-Restzeit und Fortschritt)
  if (model.type === "hob") {
    const zmap = {};
    for (const e of g.entities) {
      const mm = /zone_(\d{3})_(state|remaining_program_time|duration|power_level|program_progress)$/.exec(e.eid.split(".")[1] || "");
      if (!mm || !e.st) continue;
      (zmap[mm[1]] = zmap[mm[1]] || { id: mm[1] })[mm[2]] = e.st;
      src(e);
    }
    const zones = Object.values(zmap).map((z) => {
      const rem = z.remaining_program_time ? toSeconds(z.remaining_program_time) : null;
      const dur = z.duration ? toSeconds(z.duration) : null;
      const st = z.state?.state, lvl = z.power_level?.state;
      const pr = parseFloat(z.program_progress?.state);
      return { id: z.id, label: `${T.zone || "Kochzone"} ${z.id[0]}`, active: st === "active" || (rem > 0), heat: st === "residuelheat",
        remaining: rem > 0 ? rem : null, duration: dur > 0 ? dur : null, progress: rem > 0 && !isNaN(pr) ? pr : null,
        level: lvl && !BAD.has(lvl) && lvl !== "off" ? lvl.replace(/^boost/, "Boost ") : null };
    }).filter((z) => z.active).sort((x, y) => (x.remaining ?? 1e9) - (y.remaining ?? 1e9));
    model.zones = zones;
    const timed = zones.find((z) => z.remaining);
    if (timed) { model.remaining = timed.remaining; model.progress = timed.progress; model.end = new Date(Date.now() + timed.remaining * 1000); model.timerZone = timed.label; }
  }
  if (model.type === "hob" && model.remaining == null) model.progress = null; // ohne Kochzonen-Timer gibt es keine echte Laufzeit
  model.end = model.remaining != null ? new Date(Date.now() + model.remaining * 1000) : null;
  const si = P("startIn");
  if (si && si.avail && status === "delayedstart") model.startsIn = toSeconds(si.st);

  // Programme
  const selList = pick(g, "selectedProg", { all: true });
  selList.forEach(mark);
  const selAvail = selList.filter((e) => e.avail || (e.st && e.st.attributes.options));
  const officialSelect = selList.find((e) => e.platform === "home_connect")?.st || null;
  const favNames = Object.assign({}, cfg.favorites ? Object.fromEntries(Object.entries(cfg.favorites).map(([k, v]) => [canon(k), v])) : {}, loadFavNames(g.key));
  const ctx = { officialSelect, favNames };
  // Programmliste: die Quelle mit den meisten Optionen gewinnt (meist lokal), Reihenfolge nach Rang
  const optSources = selList.filter((e) => Array.isArray(e.st?.attributes?.options));
  optSources.sort((a, b) => (b.st.attributes.options.length - a.st.attributes.options.length) || (a.rank - b.rank));
  const progSource = optSources[0] || null;
  const writable = selList.filter((e) => e.avail).sort((a, b) => a.rank - b.rank);
  model.programSelects = writable.map((e) => ({ entity: e.eid, options: e.st.attributes.options || [] }));
  // kurzzeitig nicht verfügbare Auswahllisten (lokale Integration) als Ausweichziel anhängen
  for (const e of selList) if (!e.avail && Array.isArray(e.st?.attributes?.options) && e.st.attributes.options.length && !model.programSelects.some((x) => x.entity === e.eid)) model.programSelects.push({ entity: e.eid, options: e.st.attributes.options, flaky: true });
  if (progSource) {
    const seen = new Set();
    for (const raw of progSource.st.attributes.options) {
      const info = progInfo(raw);
      if (info.cat === "hidden" || seen.has(info.canon)) continue;
      if (info.cat === "fav" && !favNames[info.canon]) continue; // unbenannte Favoriten ausblenden
      seen.add(info.canon);
      model.programs.push({ raw, canon: info.canon, cat: info.cat, tail: info.tail, label: programLabel(hass, raw, lang, ctx) });
    }
  }
  const actives = pick(g, "activeProg", { all: true }).filter((e) => e.avail);
  actives.forEach(mark);
  const sels = selList.filter((e) => e.avail);
  const selSensor = pick(g, "selectedSensor");
  if (selSensor) mark(selSensor);
  const progNameS = P("programName");
  const pickRaw = (arr) => arr.map((e) => e.st.state).find((v) => v && !BAD.has(v));
  const rawActive = pickRaw(actives);
  let rawSelected = pickRaw(sels) || (selSensor?.avail ? selSensor.st.state : null);
  // Lokale Integrationen melden das ausgewählte Programm oft nur sekundenweise (Wechsel auf „nicht verfügbar“):
  // zuletzt gesehenes bzw. in der Karte gewähltes Programm 3 Minuten merken, solange nichts läuft
  const mem = _selMem.get(g.key);
  if (rawSelected) _selMem.set(g.key, { raw: rawSelected, t: Date.now(), byCard: !!(mem?.byCard && canon(mem.raw) === canon(rawSelected)) });
  else if (mem && !model.running && Date.now() - mem.t < 180000 && !["run", "pause", "delayedstart", "finished", "off"].includes(status)) { rawSelected = mem.raw; model.selSticky = true; }
  if (model.running) _selMem.delete(g.key);
  const rawProg = model.running ? (rawActive || rawSelected) : (rawSelected || rawActive);
  if (rawProg) {
    const info = progInfo(rawProg);
    let label = programLabel(hass, rawProg, lang, ctx);
    const base = pick(g, "baseProgram");
    const baseMatch = base?.avail && canon(lastSeg(base.st.state)) === canon(lastSeg(info.tail ? info.tail : rawProg)) ;
    if (progNameS?.avail && (info.cat === "fav" || baseMatch || (base?.avail && canon(base.st.state) === info.canon))) {
      label = progNameS.st.state;
      if (info.cat === "fav") saveFavName(g.key, info.canon, label);
    }
    model.program = { raw: rawProg, canon: info.canon, cat: info.cat, tail: info.tail, label };
  } else if (progNameS?.avail) {
    model.program = { raw: progNameS.st.state, canon: canon(progNameS.st.state), cat: "prog", tail: "", label: progNameS.st.state };
  }
  model.selectedCanon = rawSelected ? canon(rawSelected) : null;

  // Phase
  const ph = P("phase");
  if (ph && ph.avail) {
    const k = lastSeg(ph.st.state).toLowerCase();
    if (k !== "none") { model.phaseKey = k; model.phase = T[`ph_${k}`] || optionLabel(hass, ph.st, ph.st.state, lang); }
  }

  // Temperaturen
  const cav = src(P("cavity"));
  const setp = src(P("setpoint"));
  model.temp = {
    current: cav?.avail ? Math.round(parseFloat(cav.st.state)) : null,
    target: setp?.avail ? Math.round(parseFloat(setp.st.state)) : null,
    unit: cav?.st?.attributes?.unit_of_measurement || "°C",
  };
  const mp = P("meatprobe");
  const maxT = { warmingdrawer: 100, fridge: 30, freezer: 30, winecooler: 30, coffee: 120 }[model.type] ?? 350;
  if (model.temp.current != null && (model.temp.current > maxT || model.temp.current < -40)) model.temp.current = null;
  if (mp?.avail && parseFloat(mp.st.state) > 0) model.temp.probe = Math.round(parseFloat(mp.st.state));

  // Tür, Licht, Kamera
  const door = P("door");
  if (door?.avail) {
    const v = door.st.state;
    model.door = ["on", "open"].includes(v) || /open/i.test(v) ? "open" : "closed";
  }
  const light = P("light") || P("lightSwitch");
  const lightStatus = P("lightStatus");
  if (light) model.light = { entity: light.eid, domain: light.domain, on: light.st.state === "on", control: true };
  else if (lightStatus?.avail) model.light = { entity: lightStatus.eid, on: lightStatus.st.state === "on", control: false };
  const cams = pick(g, "camera", { all: true });
  cams.forEach(mark);
  if (cams.length) {
    model.camera = cams[0].eid;
    const sT = P("snapTime"), sA = P("snapAge");
    if (sT?.avail && !isNaN(Date.parse(sT.st.state))) model.camTime = Date.parse(sT.st.state);
    else if (sA?.avail && !isNaN(parseFloat(sA.st.state))) model.camTime = Date.now() - toSeconds(sA.st) * 1000;
    const rb = P("camRefresh");
    if (rb) model.camRefresh = rb.eid;
    model.camMax = (parseFloat(cfg.camera_max_age) || 5) * 60;
    model.camStale = model.camTime != null && (Date.now() - model.camTime) / 1000 > model.camMax;
    // Kamera ein/aus (Oven Private: Schalter ist je nach Gerät nur lesbar)
    const ce = P("camEnabled");
    if (ce?.avail) model.camEnabled = { entity: ce.eid, on: ce.st.state === "on", control: ce.st.attributes?.raw?.constraints?.access !== "read" };
    const cs = P("camState");
    if (cs?.avail && /error|fehler/i.test(cs.st.state)) model.camError = true;
    const ct = P("camTemp");
    if (ct?.avail && !isNaN(parseFloat(ct.st.state))) model.camTemp = Math.round(parseFloat(ct.st.state));
    // Zeitraffer (lokal aufgenommen bzw. aus der Cloud)
    const tlRec = P("tlRec"), tlStart = P("tlStart"), tlStop = P("tlStop"), tlBuild = P("tlBuild"), tlDl = P("tlDownload");
    const tlFrames = P("tlFrames"), tlFile = P("tlFile"), tlLatest = P("tlLatest"), tlAvail = P("tlAvail"), tlErr = P("tlError");
    if (tlRec || tlStart || tlFile || tlLatest) {
      const url = hcMediaUrl(tlRec?.st?.attributes?.output_url) || hcMediaUrl(tlFile?.avail ? tlFile.st.state : null) || hcMediaUrl(tlLatest?.avail ? tlLatest.st.state : null);
      const frames = tlFrames?.avail ? parseInt(tlFrames.st.state, 10) : (tlRec?.st?.attributes?.frame_count ?? null);
      model.timelapse = {
        recording: tlRec?.st?.state === "on", rec: tlRec?.eid,
        frames: Number.isFinite(frames) ? frames : null,
        start: tlStart?.eid, stop: tlStop?.eid, build: tlBuild?.eid,
        download: tlAvail?.st?.state === "on" && tlDl ? tlDl.eid : null,
        url,
        error: tlErr?.avail && tlErr.st.state && !/^(none|ok|kein)/i.test(tlErr.st.state) ? tlErr.st.state : null,
      };
    }
  } else if (model.type === "oven" && !(g.platforms || []).includes("homeconnect_oven_private")) {
    // Hinweis: Ofen mit Kamera, aber ohne Integration „Home Connect Oven Private“
    const txt = (g.devices || []).map((d) => `${d.dev.model || ""} ${d.dev.model_id || ""}`).join(" ");
    const capable = /\b(HB|HM|HN|HS|CM|CS)[A-Z]?9[5-7]8/i.test(txt) || g.entities.some((e) => /camera|kamera/.test(e.k || ""));
    const ch = cfg.camera_hint === true ? "show" : cfg.camera_hint === false ? "hide" : (cfg.camera_hint || "auto");
    if (ch === "show" || (ch !== "hide" && capable)) model.camHint = true;
  }

  // Bräunungsgrad (z. B. Pizza mit Bräunungserkennung): Cooking.Oven.EnumType.Browning.Level04 → 4
  const brw = P("browning");
  if (brw?.avail) { const mm = /level0*(\d+)/i.exec(brw.st.state) || /^(\d+)$/.exec(brw.st.state); if (mm) model.browning = +mm[1]; }
  // Hinweise (Oven Private)
  const turn = P("turnFood"), turnMsg = P("turnFoodMsg"), notif = P("notification");
  if (turn?.st?.state === "on") model.banner = { kind: "turn", title: T.turn_food, text: turnMsg?.avail ? turnMsg.st.state : "" };
  // in der Karte selbst gewähltes Gericht ist kein „erkanntes“ Gericht -> normaler Start-Knopf statt Hinweis
  else if (model.type === "oven" && !model.running && model.program && model.program.cat === "dish" && ["ready", "inactive"].includes(status) && status !== "offline" && model.power?.on !== false
    && !(_selMem.get(g.key)?.byCard && canon(_selMem.get(g.key).raw) === model.program.canon)) {
    model.banner = { kind: "dish", title: T.recognized, text: model.program.label, program: model.program };
  }
  if (notif) mark(notif);

  // Einstellungen
  const ctl = (name, label, kind) => {
    const e = P(name);
    if (!e || !e.st) return;
    const a = e.st.attributes;
    model.controls[name] = {
      entity: e.eid, domain: e.domain, kind, label, avail: e.avail,
      value: e.st.state, options: a.options || null, min: a.min, max: a.max, step: a.step, unit: a.unit_of_measurement,
      device_class: a.device_class,
      optionLabels: (a.options || []).map((o) => optionLabel(hass, e.st, o, lang)),
    };
  };
  ctl("setpoint", T.temperature, "stepper");
  ctl("duration", T.duration, "stepper");
  ctl("startIn", T.start_in, "startin");
  ctl("level", T.level, "segment");
  if (model.type === "coffee") {
    ctl("beans", T.beans, "beans");
    ctl("fill", T.fill, "stepper");
    ctl("ratio", T.ratio, "ratio");
    ctl("size", T.size, "segment");
    ctl("waterTemp", T.water_temp, "segment");
    ctl("aroma", T.aroma, "segment");
    ctl("multi", T.double, "toggle");
  }
  if (["washer", "dryer", "washerdryer"].includes(model.type)) {
    ctl("washTemp", T.wash_temp, "segment");
    ctl("spin", T.spin, "segment");
  }
  if (["fridge", "freezer", "winecooler"].includes(model.type)) {
    ctl("fridgeSet", T.fridge, "stepper");
    ctl("freezerSet", T.freezer, "stepper");
  }
  P("alarm"); // nicht prominent zeigen
  // Günstigster Start nach Strompreis
  const sic = model.controls.startIn;
  if (sic && !sic.options && cfg.price_entity !== "none" && ["dishwasher", "washer", "dryer", "washerdryer"].includes(model.type)) {
    const pid = cfg.price_entity || findPriceEntity(hass);
    const prices = pid ? parsePrices(hass.states[pid]) : null;
    const u = sic.unit || "h";
    const toH = (v) => (u === "s" ? v / 3600 : u === "min" ? v / 60 : v);
    const maxH = Math.min(24, toH(parseFloat(sic.max ?? 24)));
    const stepH = Math.max(0.25, toH(parseFloat(sic.step) || 1));
    const dur = model.estDuration || { dishwasher: 3 * 3600, washer: 2 * 3600, dryer: 2 * 3600, washerdryer: 3.5 * 3600 }[model.type];
    const c = cheapestStart(prices, dur, maxH, stepH);
    if (c) { c.value = u === "s" ? c.h * 3600 : u === "min" ? c.h * 60 : c.h; sic.cheap = c; }
  }

  // i-DOS (Waschmaschine)
  if (["washer", "washerdryer"].includes(model.type)) {
    const lv = P("idosLevel", { all: true }).filter((e) => e.domain === "sensor" && e.avail);
    const sw = P("idosSwitch", { all: true }).filter((e) => e.domain === "switch");
    const tanks = []; const tSeen = new Set();
    for (const e of lv) {
      const n = parseFloat(e.st.state);
      const two = /2|weich|soft/.test(e.k);
      const key = two ? 2 : 1;
      if (tSeen.has(key)) continue; tSeen.add(key);
      let pct = isNaN(n) ? null : n; let text = isNaN(n) ? optionLabel(hass, e.st, e.st.state, lang) : `${Math.round(n)} %`;
      const lvl = String(e.st.state).toLowerCase();
      if (pct == null) pct = /empty|leer/.test(lvl) ? 6 : /low|nearly|niedrig/.test(lvl) ? 25 : 80;
      tanks.push({ label: two ? T.softener : T.detergent, pct, text, level: pct < 15 ? "bad" : pct < 30 ? "warn" : "ok" });
    }
    const sws = []; const sSeen = new Set();
    for (const e of sw) { const k = canon(norm(e.name)); if (sSeen.has(k)) continue; sSeen.add(k); sws.push({ entity: e.eid, label: e.name, on: e.st?.state === "on", avail: e.avail }); }
    if (tanks.length || sws.length) model.idos = { tanks, switches: sws };
  }
  // Optionen (Schalter)
  const childlock = P("childlock");
  const fast = P("fastpreheat");
  const optCand = [];
  if (fast) optCand.push(fast);
  // Optionsschalter nur aus der besten Quelle – andere Quellen benennen dieselben Optionen anders
  const progSw = (e) => e.domain === "switch" && (/_program_[a-z0-9]+$/.test(e.eid) || /^program\s/i.test(e.name || ""));
  g.entities.filter(progSw).forEach((e) => used.add(e.eid));
  const swAll = g.entities.filter((e) => e.domain === "switch" && !used.has(e.eid) && !e.cat
    && !/kamera|camera|tastenton|signal|einschalter|power/.test(e.k));
  const bestPlat = (swAll.find((e) => e.avail) || swAll[0])?.platform;
  swAll.forEach((e) => { if (e.platform === bestPlat) optCand.push(e); else used.add(e.eid); });
  if (childlock) optCand.push(childlock);
  const optSeen = new Set();
  for (const e of optCand) {
    const key = canon(norm(e.name)).replace(/(active|aktiv)$/, "");
    const alias = { fastpreheat: "schnellesvorheizen", childlock: "kindersicherung" }[key] || key;
    used.add(e.eid);
    if (optSeen.has(alias) || !e.st) continue;
    optSeen.add(alias);
    model.options.push({ entity: e.eid, label: e.name, on: e.st.state === "on", avail: e.avail });
  }
  // Duplikate aus anderen Quellen als "benutzt" markieren
  g.entities.filter((e) => e.domain === "switch").forEach((e) => {
    const key = canon(norm(e.name)); if (optSeen.has(key)) used.add(e.eid);
  });

  // Status & Pflege
  const cons = (name, label, kind) => {
    const e = P(name);
    if (!e || !e.avail) return;
    const v = e.st.state;
    let level = "ok", text = optionLabel(hass, e.st, v, lang), pct = null;
    const lv = String(v).toLowerCase();
    if (kind === "enum") {
      if (/nearly|low|almost|bald/.test(lv)) { level = "warn"; text = T.low; }
      else if (/notinserted|not_inserted|unplugged|missing/.test(lv)) { level = "bad"; text = T.not_inserted; }
      else if (/empty|leer/.test(lv)) { level = "bad"; text = T.empty; }
      pct = level === "bad" ? 6 : level === "warn" ? 25 : 90;
      if (/^(full|ok)$/.test(lv)) text = T.ok;
    } else if (kind === "tray") {
      if (/full|voll/.test(lv)) { level = "bad"; text = T.full; pct = 95; } else if (/nearly|almost|bald/.test(lv)) { level = "warn"; text = T.low; pct = 70; } else if (/notinserted|not_inserted/.test(lv)) { level = "bad"; text = T.not_inserted; pct = 0; } else { text = T.ok; pct = 15; }
    } else if (kind === "binEmpty") {
      level = v === "on" ? "bad" : "ok"; text = v === "on" ? T.empty : T.ok; pct = v === "on" ? 6 : 80;
    } else if (kind === "count") {
      const n = parseFloat(v);
      if (isNaN(n)) return;
      text = n <= 0 ? T.needed : T.left.replace("{n}", Math.round(n));
      level = n <= 0 ? "bad" : n <= 20 ? "warn" : "ok";
      pct = n <= 0 ? 4 : Math.max(8, Math.min(100, n <= 20 ? n * 1.5 : 30 + n / 5));
    } else if (kind === "pct") {
      const n = parseFloat(v); if (isNaN(n)) return;
      pct = n; text = `${Math.round(n)} %`; level = n < 15 ? "bad" : n < 30 ? "warn" : "ok";
    }
    model.consumables.push({ entity: e.eid, label, level, text, pct });
  };
  cons("waterTank", T.water_tank, "enum");
  cons("salt", T.salt, "enum");
  cons("rinseAid", T.rinse_aid, "enum");
  cons("dripTray", T.drip_tray, "tray");
  cons("beanEmpty", T.bean_container, "binEmpty");
  cons("descaleIn", T.descale, "count");
  cons("cleanIn", T.clean, "count");
  cons("calcInfo", T.calcnclean, "count");
  cons("filterIn", T.water_filter, "count");
  const fc = (name) => {
    const vals = pick(g, name, { all: true }).filter((e) => e.avail).map((e) => { used.add(e.eid); return parseFloat(e.st.state); }).filter((v) => !isNaN(v) && v >= 0);
    if (!vals.length) return null;
    const ok = vals.find((v) => v <= 100);
    return ok != null ? ok : 100;
  };
  const efv = fc("energyF"), wfv = fc("waterF");
  if (efv != null) model.forecast = Object.assign(model.forecast || {}, { energy: efv });
  if (wfv != null) model.forecast = Object.assign(model.forecast || {}, { water: wfv });
  const cSeen = new Set();
  g.entities.filter((e) => e.domain === "sensor" && /anzahl|counter|startanzahl/.test(e.k) && !/image|frame|snapshot|timelapse/.test(e.k) && e.avail)
    .forEach((e) => { used.add(e.eid); const k = canon(norm(e.name)); if (cSeen.has(k) || cSeen.size >= 4) return; cSeen.add(k); model.counters.push({ label: e.name, value: e.st.state }); });

  // Aktionen
  const btn = (name) => { const e = P(name); return e && e.st && e.st.state !== "unavailable" ? e.eid : null; };
  model.actions = { start: btn("start"), startPause: btn("startPause"), pause: btn("pause"), resume: btn("resume"), stop: btn("stop") };
  if (!model.actions.start && !model.actions.startPause) model.actions.startOff = P("start")?.eid || P("startPause")?.eid || null;
  // Gerät wird direkt bedient: lokale Integrationen nehmen dann für einige Sekunden die Fernsteuerung weg
  // (Einstellungen/Auswahl kurz „nicht verfügbar“, Betriebszustand weiter da)
  if (status !== "offline" && model.power?.on !== false) {
    const byPf = {};
    for (const e of g.entities) {
      if (!e.st || !["select", "number"].includes(e.domain) || e.cat === "config" || e.reg?.entity_category) continue;
      (byPf[e.platform] = byPf[e.platform] || { n: 0, off: 0 });
      byPf[e.platform].n++; if (e.st.state === "unavailable") byPf[e.platform].off++;
    }
    const opAlive = (pf) => g.entities.some((e) => e.platform === pf && e.domain === "sensor" && e.st && !BAD.has(e.st.state));
    model.localLock = Object.entries(byPf).some(([pf, c]) => c.n >= 2 && c.off / c.n >= 0.6 && opAlive(pf));
  }
  // offizielle Integration: Start über "Aktives Programm"
  const activeSelect = actives.find((e) => e.domain === "select") || pick(g, "activeProg", { all: true }).find((e) => e.domain === "select");
  model.activeSelect = activeSelect ? activeSelect.eid : null;

  // Weitere Einstellungen: übrige steuerbare Entitäten der besten Quelle, ohne Dubletten
  const moreSeen = new Set([...model.options.map((o) => canon(norm(o.label)))]);
  for (const e of g.entities) {
    if (used.has(e.eid) || !e.st || !["select", "number", "switch"].includes(e.domain)) continue;
    if (/einschalter|power|betriebszustand|operation|programs?$|programm$/.test(e.k) && e.domain !== "number") continue;
    const k = canon(norm(e.name));
    if (moreSeen.has(k)) continue;
    moreSeen.add(k);
    model.more.push({ entity: e.eid, domain: e.domain, label: e.name, avail: e.avail, st: e.st,
      optionLabels: (e.st.attributes.options || []).map((o) => optionLabel(hass, e.st, o, lang)) });
  }

  // Quellen
  g.entities.forEach((e) => { if (used.has(e.eid) && e.avail && e.platform !== "override") srcUsed.add(e.platform); });
  const local = [...srcUsed].some((p) => SOURCES[p]?.local);
  const cloud = [...srcUsed].some((p) => !SOURCES[p]?.local);
  model.source = status === "offline" ? "offline" : local && cloud ? "both" : local ? "local" : cloud ? "cloud" : "offline";
  return model;
}

/* ------------------------------------------------------------------ */
/* Strompreis-Prognose & günstigster Start                             */
/* ------------------------------------------------------------------ */
function parsePrices(st) {
  if (!st) return null;
  const a = st.attributes || {};
  const out = [];
  const add = (start, end, p) => {
    const t = new Date(start).getTime(); const e = end ? new Date(end).getTime() : NaN; const v = parseFloat(p);
    if (!isNaN(t) && !isNaN(v)) out.push({ t, e, p: v });
  };
  if (a.outlook_quarters && Array.isArray(a.outlook_quarters.prices)) {
    const t0 = new Date(a.outlook_quarters.start).getTime(); const mins = a.outlook_quarters.minutes || 15;
    a.outlook_quarters.prices.forEach((p, i) => add(t0 + i * mins * 60000, t0 + (i + 1) * mins * 60000, p));
  }
  if (!out.length && Array.isArray(a.outlook_hours)) a.outlook_hours.forEach((x) => add(x.start, x.end, x.price_mean ?? x.price ?? x.price_median));
  const lists = [a.data, a.prices, a.forecast, a.raw_today, a.raw_tomorrow, a.today_prices, a.tomorrow_prices, a.rates];
  if (!out.length) for (const l of lists) {
    if (!Array.isArray(l)) continue;
    for (const x of l) {
      if (!x || typeof x !== "object") continue;
      const start = x.start_time ?? x.start ?? x.startsAt ?? x.from ?? x.time;
      const end = x.end_time ?? x.end ?? x.endsAt ?? x.till ?? x.to;
      const price = x.price_ct_per_kwh ?? x.price_per_kwh ?? x.total ?? x.price ?? x.value ?? x.price_mean;
      add(start, end, price);
    }
  }
  if (!out.length) return null;
  out.sort((x, y) => x.t - y.t);
  out.forEach((x, i) => { if (isNaN(x.e)) x.e = out[i + 1] ? out[i + 1].t : x.t + 3600000; });
  const unit = a.unit_of_measurement || "";
  return { slots: out, unit };
}
// Entitäts-IDs aus der Registry statt aus hass.states: hass.states komplett zu durchlaufen
// ist teuer und schaltet die Update-Filterung von Kiosk-Apps (z. B. Kiosk Satellite) ab.
function registryIds(hass, prefix) {
  const reg = hass && hass.entities;
  return reg ? Object.keys(reg).filter((id) => id.startsWith(prefix)) : [];
}
const PRICE_PLATFORMS = /tibber|epex|nordpool|awattar|entsoe|energi_data|octopus|easyenergy|energyzero|frank_energie|strompreis|dynamic/;
let _priceCache = { t: 0, id: null, reg: null };
function findPriceEntity(hass) {
  // Ergebnis 10 min halten; nur neu suchen, wenn sich die Registry ändert (nicht bei jedem Zustandswechsel)
  if (Date.now() - _priceCache.t < 600000 && _priceCache.reg === hass.entities) return _priceCache.id;
  let best = null, score = 0;
  for (const id of registryIds(hass, "sensor.")) {
    const re = hass.entities[id];
    if (!PRICE_PLATFORMS.test(re?.platform || "") && !/price|preis|tarif/.test(id)) continue;
    const st = hass.states[id];
    if (!st) continue;
    const a = st.attributes || {};
    let sc = 0;
    if (a.outlook_quarters?.prices) sc = 5; else if (Array.isArray(a.outlook_hours)) sc = 4;
    else if (Array.isArray(a.data) && a.data[0] && ("price_per_kwh" in a.data[0] || "price_ct_per_kwh" in a.data[0])) sc = 3;
    else if (Array.isArray(a.raw_today)) sc = 2;
    if (sc > score) { score = sc; best = id; }
  }
  _priceCache = { t: Date.now(), id: best, reg: hass.entities };
  return best;
}
function cheapestStart(prices, durSec, maxH, stepH) {
  if (!prices || !durSec) return null;
  const now = Date.now();
  const slots = prices.slots.filter((x) => x.e > now);
  if (!slots.length) return null;
  const dataEnd = slots[slots.length - 1].e;
  const avgAt = (s) => {
    const e = s + durSec * 1000; if (e > dataEnd) return null;
    let sum = 0;
    for (const x of slots) { const o = Math.min(e, x.e) - Math.max(s, x.t); if (o > 0) sum += o * x.p; }
    return sum / (durSec * 1000);
  };
  const nowAvg = avgAt(now);
  let best = null;
  for (let h = 0; h <= maxH + 1e-9; h += stepH) {
    const v = avgAt(now + h * 3600000);
    if (v == null) break;
    if (!best || v < best.avg - 1e-9) best = { h, avg: v };
  }
  if (!best) return null;
  return { h: best.h, avg: best.avg, now: nowAvg, unit: prices.unit };
}
function fmtPrice(v, unit) {
  if (v == null) return "–";
  const ct = /ct|cent/i.test(unit) ? v : v * 100;
  return `${ct.toFixed(1).replace(".", ",")} ct`;
}

/* Favoriten-Namen merken (aus "Program Name" von Home Connect Alt) */
function loadFavNames(key) {
  try { return JSON.parse(localStorage.getItem(`hc-card-fav-${key}`) || "{}"); } catch (e) { return {}; }
}
function saveFavName(key, canonKey, name) {
  try {
    const m = loadFavNames(key);
    if (m[canonKey] !== name) { m[canonKey] = name; localStorage.setItem(`hc-card-fav-${key}`, JSON.stringify(m)); }
  } catch (e) { /* */ }
}

/* ------------------------------------------------------------------ */
/* Andere Geräte (nicht Home Connect): Gruppen & automatische Profile  */
/* ------------------------------------------------------------------ */
const MAIN_DOMAINS = ["vacuum", "lawn_mower", "climate", "humidifier", "fan"];
const PROFILE_I18N = {
  de: {
    v_cleaning: "Reinigt", v_docked: "In der Station", v_returning: "Fährt zurück", v_idle: "Bereit", v_paused: "Pausiert", v_error: "Fehler",
    mw_mowing: "Mäht", mw_docked: "In der Ladestation", mw_returning: "Fährt zur Station", mw_paused: "Pausiert", mw_error: "Fehler", mw_off: "Aus",
    hv_off: "Aus", hv_heat: "Heizen", hv_cool: "Kühlen", hv_auto: "Auto", hv_dry: "Entfeuchten", hv_fan_only: "Lüften", hv_heat_cool: "Heizen/Kühlen",
    ha_heating: "heizt", ha_cooling: "kühlt", ha_drying: "entfeuchtet", ha_fan: "lüftet", ha_idle: "im Leerlauf", ha_off: "aus",
    battery: "Akku", area: "Fläche", time: "Dauer", room: "Raum", next_start: "Nächster Start", humidity: "Luftfeuchte",
    current_t: "Ist", target_t: "Soll", mode: "Modus", fan_mode: "Lüfter", swing: "Lamellen", swing_h: "Lamellen horizontal", preset: "Profil",
    start_clean: "Starten", resume_clean: "Fortsetzen", go_home: "Zur Station", locate: "Orten", start_mow: "Mähen starten",
    rooms: "Räume", clean_rooms: "{n} Räume reinigen", clean_room1: "1 Raum reinigen", map_hint: "Räume auf der Karte antippen", sel_clear: "Auswahl löschen", hours_left: "noch {n} h", error_t: "Fehler", modes: "Betriebsart",
    t_lawnmower: "Mähroboter", t_aircon: "Klimaanlage", t_humidifier: "Luftbefeuchter", t_purifier: "Luftreiniger", aq: "Luftqualität", aq_good: "Gut", aq_mod: "Mäßig", aq_bad: "Schlecht", aq_vbad: "Sehr schlecht", speed: "Stufe", preset: "Modus", e_entity: "Andere Integration: Hauptentität (Sauger, Mäher, Klima, Luftbefeuchter …)",
    target_hum: "Zielfeuchte", water_tank: "Wassertank", tank_empty: "Wassertank leer", tank_empty_t: "Bitte Wasser nachfüllen.", hu_humid: "Befeuchtet", hu_dry: "Entfeuchtet", hu_idle: "Zielfeuchte erreicht", hu_on: "An",
    e_hadevice: "Andere Integration: beliebiges Gerät", e_extra: "Zusätzliche Entitäten", e_roles: "Entitäten selbst zuordnen",
  },
  en: {
    v_cleaning: "Cleaning", v_docked: "Docked", v_returning: "Returning", v_idle: "Ready", v_paused: "Paused", v_error: "Error",
    mw_mowing: "Mowing", mw_docked: "Docked", mw_returning: "Returning", mw_paused: "Paused", mw_error: "Error", mw_off: "Off",
    hv_off: "Off", hv_heat: "Heat", hv_cool: "Cool", hv_auto: "Auto", hv_dry: "Dry", hv_fan_only: "Fan", hv_heat_cool: "Heat/Cool",
    ha_heating: "heating", ha_cooling: "cooling", ha_drying: "drying", ha_fan: "fan", ha_idle: "idle", ha_off: "off",
    battery: "Battery", area: "Area", time: "Time", room: "Room", next_start: "Next start", humidity: "Humidity",
    current_t: "Current", target_t: "Target", mode: "Mode", fan_mode: "Fan", swing: "Swing", swing_h: "Horizontal swing", preset: "Preset",
    start_clean: "Start", resume_clean: "Resume", go_home: "Return to dock", locate: "Locate", start_mow: "Start mowing",
    rooms: "Rooms", clean_rooms: "Clean {n} rooms", clean_room1: "Clean 1 room", map_hint: "Tap rooms on the map", sel_clear: "Clear selection", hours_left: "{n} h left", error_t: "Error", modes: "Mode",
    t_lawnmower: "Robot mower", t_aircon: "Air conditioner", t_humidifier: "Humidifier", t_purifier: "Air purifier", aq: "Air quality", aq_good: "Good", aq_mod: "Moderate", aq_bad: "Poor", aq_vbad: "Very poor", speed: "Speed", preset: "Mode", e_entity: "Other integration: main entity (vacuum, mower, climate, humidifier …)",
    target_hum: "Target humidity", water_tank: "Water tank", tank_empty: "Water tank empty", tank_empty_t: "Please refill water.", hu_humid: "Humidifying", hu_dry: "Dehumidifying", hu_idle: "Target reached", hu_on: "On",
    e_hadevice: "Other integration: any device", e_extra: "Additional entities", e_roles: "Assign entities manually",
  },
};
Object.assign(I18N.de, PROFILE_I18N.de);
Object.assign(I18N.en, PROFILE_I18N.en);
Object.assign(TYPE_META, { lawnmower: { color: "#7cc35a", icon: "mower" }, aircon: { color: "#4fb7ff", icon: "aircon" }, humidifier: { color: "#5ac8fa", icon: "humidifier" }, purifier: { color: "#7bd389", icon: "purifier" } });

let _gfdCache = new Map();
function groupFromDevice(hass, deviceId, extra = [], xdev = []) {
  const ck = `${deviceId}|${extra.join(",")}|${xdev.join(",")}`;
  const c = _gfdCache.get(ck);
  if (c && c.e === hass.entities && c.d === hass.devices) return c.g;
  const dev = deviceId ? hass.devices?.[deviceId] : null;
  const ents = [];
  if (deviceId) for (const e of Object.values(hass.entities || {})) if (e.device_id === deviceId && !e.hidden) ents.push({ eid: e.entity_id, platform: e.platform, rank: 0, reg: e, devName: dev });
  // weitere gewählte Geräte (z. B. zweite Integration fürs selbe Auto) und Unter-Geräte (z. B. AMS am 3D-Drucker)
  const kids = deviceId ? Object.values(hass.devices || {}).filter((d) => d.via_device_id === deviceId).map((d) => d.id) : [];
  for (const [ids, child] of [[xdev, false], [kids, true]]) for (const id of ids) {
    if (!id || id === deviceId) continue;
    const dv = hass.devices?.[id];
    for (const e of Object.values(hass.entities || {})) if (e.device_id === id && !e.hidden && !ents.some((x) => x.eid === e.entity_id)) ents.push({ eid: e.entity_id, platform: e.platform, rank: child ? 1 : 0, reg: e, devName: dv, child });
  }
  for (const id of extra) if (id && !ents.some((x) => x.eid === id)) ents.push({ eid: id, platform: hass.entities?.[id]?.platform || "extra", rank: 0, reg: hass.entities?.[id] || { entity_id: id }, devName: dev });
  const first = ents[0];
  const g = {
    key: deviceId || extra[0], name: dev ? (dev.name_by_user || dev.name) : (hass.states[extra[0]]?.attributes?.friendly_name || extra[0]),
    devices: dev ? [{ id: deviceId, platform: first?.platform, dev }] : [], entities: ents, platforms: [...new Set(ents.map((e) => e.platform))], generic: true,
  };
  g.type = detectType(`${dev?.model || ""} ${dev?.name || ""} ${ents.slice(0, 30).map((e) => e.eid).join(" ")}`);
  _gfdCache.set(ck, { e: hass.entities, d: hass.devices, g });
  return g;
}
function attrLabel(hass, st, attr, v, lang) {
  try { if (hass.formatEntityAttributeValue) { const f = hass.formatEntityAttributeValue(st, attr, v); if (f && f !== v) return f; } } catch (e) { /* */ }
  const T = I18N[lang];
  if (attr === "hvac_mode" || attr === "hvac_modes") return T[`hv_${v}`] || cap(String(v).replace(/_/g, " "));
  const de = { off: "Aus", on: "An", low: "Niedrig", medium: "Mittel", middle: "Mittel", high: "Hoch", auto: "Auto", eco: "Eco", comfort: "Komfort",
    boost: "Boost", sleep: "Schlafen", away: "Abwesend", home: "Zuhause", silent: "Leise", quiet: "Leise", standard: "Standard", strong: "Stark",
    turbo: "Turbo", max: "Max", min: "Min", both: "Beide", vertical: "Vertikal", horizontal: "Horizontal", none: "Keine",
    manual: "Manuell", night: "Nacht", baby: "Baby", normal: "Normal", favorite: "Favorit", smart: "Smart", constant_humidity: "Konstant", continuous: "Dauerbetrieb", strong_dry: "Stark entfeuchten", clothes_drying: "Wäsche trocknen", sleeping: "Schlafen" };
  const k = String(v).toLowerCase();
  if (lang === "de" && de[k]) return de[k];
  return cap(String(v).replace(/_/g, " "));
}
// Lamellen: swing_mode / swing_horizontal_mode -> {v, h}
function swingInfo(sw, swh) {
  const s = String(sw ?? "").toLowerCase().replace(/[\s-]/g, "_");
  const h2 = String(swh ?? "").toLowerCase();
  const off = (x) => !x || /^(off|stop|stopped|fixed|none|aus|false|0)$/.test(x) || /^(position|pos)_?\d|^(top|middle|bottom|left|right|center|centre)$/.test(x);
  let v = false, h = false;
  if (!off(s)) {
    if (/both|3d|all|swing_all|full/.test(s)) { v = true; h = true; }
    else if (/horiz|left_?right|leftright/.test(s)) h = true;
    else v = true; // on, swing, vertical, up_down, auto …
  }
  if (h2 && !off(h2)) h = true;
  return { v, h };
}
// Affine Abbildung Roboter-Koordinaten -> Bildpixel aus 3 Kalibrierpunkten
function affineFromCalibration(cp) {
  if (!Array.isArray(cp) || cp.length < 3) return null;
  const P = cp.slice(0, 3).map((p) => [+p.vacuum?.x, +p.vacuum?.y, +p.map?.x, +p.map?.y]);
  if (P.some((p) => p.some((v) => isNaN(v)))) return null;
  const [[x0, y0, u0, v0], [x1, y1, u1, v1], [x2, y2, u2, v2]] = P;
  const det = (x1 - x0) * (y2 - y0) - (x2 - x0) * (y1 - y0);
  if (!det) return null;
  const a = ((u1 - u0) * (y2 - y0) - (u2 - u0) * (y1 - y0)) / det;
  const b = ((u2 - u0) * (x1 - x0) - (u1 - u0) * (x2 - x0)) / det;
  const d = ((v1 - v0) * (y2 - y0) - (v2 - v0) * (y1 - y0)) / det;
  const e = ((v2 - v0) * (x1 - x0) - (v1 - v0) * (x2 - x0)) / det;
  return (x, y) => [u0 + a * (x - x0) + b * (y - y0), v0 + d * (x - x0) + e * (y - y0)];
}
const OK_ERR = /^(none|no_?error|no error|ok|0|fehler 0|kein fehler|normal|unknown|unavailable|)$/i;

function buildProfileModel(hass, g, cfg, lang, main) {
  enrich(hass, g);
  const T = I18N[lang];
  const st = main.st;
  const a = st?.attributes || {};
  const used = new Set([main.eid]);
  const ov = cfg.entities || {};
  const ovSt = (k) => (ov[k] && hass.states[ov[k]] ? { eid: ov[k], st: hass.states[ov[k]], avail: okState(hass.states[ov[k]]) } : null);
  const find = (fn) => g.entities.find((e) => !used.has(e.eid) && e.st && fn(e));
  const findAll = (fn) => g.entities.filter((e) => !used.has(e.eid) && e.st && fn(e));
  const type = cfg.device_type || (main.domain === "vacuum" ? "cleaningrobot" : main.domain === "lawn_mower" ? "lawnmower" : main.domain === "humidifier" ? "humidifier" : main.domain === "fan" ? "purifier" : "aircon");
  const model = {
    type, name: cfg.name || g.name, key: g.key, demo: false, profile: main.domain,
    programs: [], options: [], consumables: [], controls: {}, actions: {}, more: [], counters: [], svcActions: [], info: [],
    temp: {}, source: "ext", platformLabel: (main.platform || "").replace(/_/g, " ").toUpperCase(),
  };
  const s = st?.state;
  if (!okState(st)) { model.status = "offline"; }

  // Akku
  let bat = ovSt("battery");
  if (!bat) bat = find((e) => e.domain === "sensor" && (e.st.attributes.device_class === "battery" || /battery|akku/.test(e.k)) && !/voltage|spannung|temp|_0$/.test(e.k) && !isNaN(parseFloat(e.st.state)));
  let battery = bat?.avail ? parseFloat(bat.st.state) : NaN;
  if (bat) used.add(bat.eid);
  if (isNaN(battery)) battery = parseFloat(a.battery_level ?? a.battery);
  if (!isNaN(battery)) model.battery = Math.round(battery);

  // Kamera / Karte
  const camOv = ovSt("camera");
  const cams = camOv ? [camOv] : findAll((e) => e.domain === "camera" && !(e.platform === "mqtt" && /map_?data/.test(e.k)));
  cams.forEach((e) => used.add(e.eid));
  const cam = cams.find((e) => /map|karte/.test(e.k) && !/_\d+$/.test(e.eid)) || cams[0];
  if (cam) model.camera = cam.eid;

  // Fehler
  const errE = ovSt("error") || find((e) => e.domain === "sensor" && /(^|[._ ])(error|fehler)([._ ]|$)|error_message|errormessage/.test(e.k) && !/code|reset/.test(e.k));
  if (errE) used.add(errE.eid);
  const errTxt = errE?.avail && !OK_ERR.test(String(errE.st.state).trim()) ? errE.st.state : (a.error && !OK_ERR.test(String(a.error)) ? a.error : null);
  if (errTxt && s !== "unavailable") model.banner = { kind: "error", title: T.error_t, text: String(errTxt) };

  // Schalter -> Optionen (Chips)
  const sws = findAll((e) => (e.domain === "switch" || e.domain === "light") && !e.cat);
  sws.forEach((e) => { used.add(e.eid); model.options.push({ entity: e.eid, label: e.name, on: e.st.state === "on", avail: e.avail }); });

  // Verbrauchsmaterial
  const consRe = /brush|bürste|burste|filter|mop|pad|blade|messer|sensor_?(dirty|clean)|dust|bag|beutel|detergent|reinigungsmittel|water_?tank|wassertank|consumable|verschleiss/;
  const pctSensors = findAll((e) => e.domain === "sensor" && consRe.test(e.k) && e.st.attributes.unit_of_measurement === "%");
  const covered = new Set();
  for (const e of pctSensors) {
    used.add(e.eid);
    const n = parseFloat(e.st.state); if (isNaN(n)) continue;
    const base = e.eid.replace(/_left$|_life$|_percent$/, "");
    covered.add(base);
    model.consumables.push({ entity: e.eid, label: e.name, pct: n, text: `${Math.round(n)} %`, level: n < 10 ? "bad" : n < 25 ? "warn" : "ok" });
  }
  for (const e of findAll((e) => e.domain === "sensor" && consRe.test(e.k) && ["h", "min", "s", "d"].includes(e.st.attributes.unit_of_measurement))) {
    used.add(e.eid);
    const base = e.eid.replace(/_time_left$|_left$|_remaining$/, "");
    if (covered.has(base) || [...covered].some((c) => e.eid.startsWith(c))) continue;
    const sec = toSeconds(e.st); if (sec == null) continue;
    const h = Math.round(sec / 3600);
    model.consumables.push({ entity: e.eid, label: e.name, pct: Math.max(4, Math.min(100, h / 3)), text: T.hours_left.replace("{n}", h), level: h <= 0 ? "bad" : h < 10 ? "warn" : "ok" });
  }
  for (const e of findAll((e) => e.domain === "sensor" && /tank|bag|beutel|detergent|dust_bag|mop_pad|wassertank/.test(e.k) && e.st.attributes.unit_of_measurement == null && isNaN(parseFloat(e.st.state)))) {
    used.add(e.eid);
    const v = String(e.st.state).toLowerCase();
    const bad = /not_?installed|missing|empty|full|error|leer|voll/.test(v) && !/not_?full/.test(v);
    const warn = /low|nearly|warning/.test(v);
    model.consumables.push({ entity: e.eid, label: e.name, pct: bad ? 6 : warn ? 25 : 85, text: bad || warn ? optionLabel(hass, e.st, e.st.state, lang) : T.ok, level: bad ? "bad" : warn ? "warn" : "ok" });
  }
  if (model.consumables.length > 9) model.consumables = model.consumables.slice(0, 9);

  // Einstellungen (Auswahllisten) und weitere Entitäten
  const ctlSel = (e, label) => {
    used.add(e.eid);
    if (!e.avail || !(e.st.attributes.options || []).length) return;
    const opts = e.st.attributes.options || [];
    model.controls[`sel_${e.eid}`] = { entity: e.eid, domain: "select", kind: "segment", label: label || e.name, avail: e.avail, value: e.st.state, options: opts, optionLabels: opts.map((o) => optionLabel(hass, e.st, o, lang)) };
  };

  if (main.domain === "vacuum") {
    const map = { cleaning: "run", returning: "run", paused: "pause", docked: "docked", idle: "ready", error: "error" };
    model.status = okState(st) ? (map[s] || "ready") : "offline";
    model.running = ["cleaning", "returning", "paused"].includes(s);
    model.statusText = okState(st) ? [T[`v_${s}`] || cap(s), model.battery != null ? `${model.battery} %` : null].filter(Boolean).join(" · ") : T.offline;
    model.phase = s === "returning" ? T.v_returning : null;
    model.program = { canon: s === "cleaning" ? "cleaning" : "idle", cat: "prog", label: T[`v_${s}`] || s };
    model.ringPct = model.battery; model.ringLabel = T.battery;
    // Saugstufe
    const fanSel = find((e) => e.domain === "select" && /suction|fan|saug/.test(e.k) && !/room|raum/.test(e.k));
    if (fanSel) ctlSel(fanSel);
    else if (Array.isArray(a.fan_speed_list) && a.fan_speed_list.length) {
      model.controls.fan = { entity: main.eid, kind: "segment", label: lang === "de" ? "Saugstufe" : "Suction", avail: okState(st), value: a.fan_speed, options: a.fan_speed_list,
        optionLabels: a.fan_speed_list.map((o) => attrLabel(hass, st, "fan_speed", o, lang)), svc: ["vacuum", "set_fan_speed"], svcKey: "fan_speed" };
    }
    for (const e of findAll((e) => e.domain === "select" && /clean.*mode|reinigungsmodus|mop|wisch|water|wasser|humid|feucht|route|wetness/.test(e.k) && !/room_?\d|raum_?\d|language|sprache|map|karte|rotation|frequency|history/.test(e.k)).slice(0, 4)) ctlSel(e);
    // Statistik
    const area = find((e) => e.domain === "sensor" && (/cleaned_area|current_statistics_area|clean_area/.test(e.k) || e.st.attributes.device_class === "area") && !/total/.test(e.k));
    const time = find((e) => e.domain === "sensor" && /cleaning_time|current_statistics_time|clean_time/.test(e.k) && !/total/.test(e.k));
    const room = find((e) => e.domain === "sensor" && /current_room|aktueller_raum/.test(e.k));
    [area, time, room].forEach((e) => e && used.add(e.eid));
    if (area?.avail) { let v = parseFloat(area.st.state); const u = area.st.attributes.unit_of_measurement || "m²"; if (/cm/.test(u) || (!area.st.attributes.unit_of_measurement && v > 5000)) v = v / 10000; model.info.push({ label: T.area, value: `${Math.round(v * 10) / 10} m²` }); }
    if (time?.avail) { const sec = toSeconds(time.st.attributes.unit_of_measurement ? time.st : { state: time.st.state, attributes: { unit_of_measurement: "s" } }); if (sec != null) model.info.push({ label: T.time, value: fmtDur(sec, lang) }); }
    if (room?.avail) model.info.push({ label: T.room, value: room.st.state });
    // Räume (Dreame / Xiaomi Miio / Roborock: Attribut "rooms")
    let rooms = [];
    if (a.rooms && typeof a.rooms === "object") {
      const lists = Array.isArray(a.rooms) ? [a.rooms] : Object.values(a.rooms);
      const cur = a.selected_map && a.rooms[a.selected_map] ? [a.rooms[a.selected_map]] : lists;
      for (const l of cur) if (Array.isArray(l)) for (const r of l) if (r && r.id != null) rooms.push({ id: r.id, name: r.name || `#${r.id}`, icon: r.icon });
    }
    // Räume mit Koordinaten aus der Karten-Kamera (Dreame, Xiaomi Cloud Map Extractor …)
    const camA = cam ? hass.states[cam.eid]?.attributes || {} : {};
    const aff = affineFromCalibration(camA.calibration_points);
    if (aff && camA.rooms && typeof camA.rooms === "object") {
      const mr = [];
      for (const [k, r] of Object.entries(camA.rooms)) {
        if (!r || r.x0 == null || r.y0 == null || r.x1 == null || r.y1 == null) continue;
        if (r.visibility && !/visible/i.test(r.visibility)) continue;
        const id = r.room_id ?? r.id ?? (isNaN(+k) ? k : +k);
        const pts = [[r.x0, r.y0], [r.x1, r.y0], [r.x1, r.y1], [r.x0, r.y1]].map(([x, y]) => aff(x, y));
        const c = r.x != null && r.y != null ? aff(r.x, r.y) : aff((r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2);
        mr.push({ id, name: r.name || `#${id}`, pts, c, area: Math.abs((r.x1 - r.x0) * (r.y1 - r.y0)) });
        if (!rooms.some((x) => String(x.id) === String(id))) rooms.push({ id, name: r.name || `#${id}`, icon: r.icon });
      }
      if (mr.length) model.mapRooms = mr.sort((x, y) => y.area - x.area);
    }
    // Valetudo (MQTT): Sensor "Map segments" mit {id: Name}
    const dev0 = g.devices?.[0]?.dev;
    const segSens = find((e) => e.domain === "sensor" && /map_segments|mapsegments/.test(e.k));
    if (segSens) used.add(segSens.eid);
    const isValetudo = /valetudo/i.test(`${dev0?.manufacturer || ""} ${main.eid}`);
    if (segSens && !rooms.length) {
      for (const [k, v] of Object.entries(segSens.st.attributes || {})) {
        if (["friendly_name", "icon", "unit_of_measurement", "device_class", "state_class"].includes(k) || typeof v !== "string") continue;
        rooms.push({ id: isNaN(+k) ? k : +k, name: v });
      }
    }
    if (rooms.length) {
      model.rooms = rooms;
      const pf = main.platform;
      let vTopic = null;
      if (isValetudo || (pf === "mqtt" && segSens)) {
        const ident = (dev0?.identifiers || []).find((x) => Array.isArray(x) && x[0] === "mqtt")?.[1];
        if (cfg.valetudo_topic) vTopic = cfg.valetudo_topic.replace(/\/+$/, "");
        else if (ident) vTopic = `valetudo/${ident}`;
      }
      model.roomSvc = pf === "dreame_vacuum" ? ["dreame_vacuum", "vacuum_clean_segment", "segments"]
        : pf === "xiaomi_miio" ? ["xiaomi_miio", "vacuum_clean_segment", "segments"]
        : pf === "roborock" ? ["vacuum", "send_command", "app_segment_clean"]
        : vTopic ? ["mqtt", "publish", `${vTopic}/MapSegmentationCapability/clean/set`] : null;
    }
    // Aktionen
    const A = (id, label, icon, svc, primary) => ({ id, label, icon, svc, primary });
    if (s === "cleaning") model.svcActions = [A("pause", T.pause_btn, "pause", ["vacuum", "pause"], true), A("home", T.go_home, "home2", ["vacuum", "return_to_base"])];
    else if (s === "paused") model.svcActions = [A("start", T.resume_clean, "play", ["vacuum", "start"], true), A("home", T.go_home, "home2", ["vacuum", "return_to_base"])];
    else if (s === "returning") model.svcActions = [A("pause", T.pause_btn, "pause", ["vacuum", "pause"], true), A("stop", T.stop, "stop", ["vacuum", "stop"])];
    else if (okState(st)) model.svcActions = [A("start", T.start_clean, "play", ["vacuum", "start"], true), A("locate", T.locate, "target", ["vacuum", "locate"])];
  } else if (main.domain === "lawn_mower") {
    const map = { mowing: "run", returning: "run", paused: "pause", docked: "docked", error: "error" };
    model.status = okState(st) ? (map[s] || "ready") : "offline";
    model.running = ["mowing", "returning", "paused"].includes(s);
    const plain = find((e) => e.domain === "sensor" && /status_plain|status_text|activity|aktivitat/.test(e.k));
    if (plain) used.add(plain.eid);
    model.statusText = okState(st) ? [plain?.avail ? plain.st.state : (T[`mw_${s}`] || cap(s)), model.battery != null ? `${model.battery} %` : null].filter(Boolean).join(" · ") : T.offline;
    model.program = { canon: s === "mowing" ? "mowing" : "idle", cat: "prog", label: T[`mw_${s}`] || s };
    model.ringPct = model.battery; model.ringLabel = T.battery;
    const next = find((e) => e.domain === "sensor" && (/next_?start|timer_next|next_schedule|nachster_start|next_mow/.test(e.k)));
    if (next) used.add(next.eid);
    const nd = next?.avail ? new Date(next.st.state) : (a.timer_next_unix ? new Date(a.timer_next_unix) : null);
    if (nd && !isNaN(nd)) model.info.push({ label: T.next_start, value: `${nd.toLocaleDateString(lang === "de" ? "de-DE" : "en-GB", { weekday: "short" })} ${fmtClock(nd)}` });
    const hours = find((e) => e.domain === "sensor" && /statistic_hours|total_?hours|mowing_time|betriebsstunden/.test(e.k));
    if (hours?.avail) { used.add(hours.eid); model.counters.push({ label: hours.name, value: `${hours.st.state} ${hours.st.attributes.unit_of_measurement || "h"}` }); }
    const height = find((e) => e.domain === "number" && /height|schnitt|cutting/.test(e.k));
    if (height) { used.add(height.eid); const ha = height.st.attributes; model.controls.cut = { entity: height.eid, domain: "number", kind: "stepper", label: height.name, avail: height.avail, value: height.st.state, min: ha.min, max: ha.max, step: ha.step, unit: ha.unit_of_measurement }; }
    for (const e of findAll((e) => e.domain === "select" && !e.cat).slice(0, 3)) ctlSel(e);
    // Betriebsarten über Tasten (z. B. Robonect: Auto, Manuell, Home, Feierabend)
    const modeBtns = findAll((e) => e.domain === "button" && /(^|_)(auto|man|manual|home|eod|end_of_day|feierabend|job)$/.test(e.eid));
    modeBtns.forEach((e) => used.add(e.eid));
    if (modeBtns.length) model.modeButtons = modeBtns.map((e) => ({ entity: e.eid, label: { auto: "Auto", man: lang === "de" ? "Manuell" : "Manual", manual: lang === "de" ? "Manuell" : "Manual", home: "Home", eod: lang === "de" ? "Feierabend" : "End of day" }[e.eid.split("_").pop()] || e.name }));
    const A = (id, label, icon, svc, primary) => ({ id, label, icon, svc, primary });
    if (s === "mowing") model.svcActions = [A("pause", T.pause_btn, "pause", ["lawn_mower", "pause"], true), A("dock", T.go_home, "home2", ["lawn_mower", "dock"])];
    else if (s === "paused") model.svcActions = [A("start", T.resume_clean, "play", ["lawn_mower", "start_mowing"], true), A("dock", T.go_home, "home2", ["lawn_mower", "dock"])];
    else if (s === "returning") model.svcActions = [A("pause", T.pause_btn, "pause", ["lawn_mower", "pause"], true)];
    else if (okState(st)) model.svcActions = [A("start", T.start_mow, "play", ["lawn_mower", "start_mowing"], true), A("dock", T.go_home, "home2", ["lawn_mower", "dock"])];
  } else if (main.domain === "climate") {
    const mode = s;
    model.status = !okState(st) ? "offline" : mode === "off" ? "off" : "run";
    model.running = false;
    const action = a.hvac_action;
    const modeColor = { cool: "#4fb7ff", heat: "#ff8a3d", dry: "#36cfc4", fan_only: "#a0b4c8", heat_cool: "#9d8cff", auto: "#9d8cff" }[mode];
    if (modeColor) model.color = modeColor;
    model.climateMode = action === "heating" ? "heat" : action === "cooling" ? "cool" : action === "drying" ? "dry" : action === "fan" ? "fan_only" : action === "idle" ? "idle" : mode;
    const cur = parseFloat(a.current_temperature), tgt = parseFloat(a.temperature);
    const min = parseFloat(a.min_temp ?? 16), max = parseFloat(a.max_temp ?? 30);
    model.temp = { current: isNaN(cur) ? null : cur, target: isNaN(tgt) ? null : tgt, unit: a.temperature_unit || "°C" };
    model.ringPct = isNaN(tgt) ? null : Math.max(2, Math.min(100, ((tgt - min) / (max - min)) * 100));
    model.ringLabel = T.target_t;
    const parts = [T[`hv_${mode}`] || cap(mode)];
    if (!isNaN(cur)) parts.push(!isNaN(tgt) && mode !== "off" ? `${cur} → ${tgt} °C` : `${cur} °C`);
    model.statusText = okState(st) ? parts.join(" · ") : T.offline;
    if (!isNaN(cur)) model.info.push({ label: T.current_t, value: `${cur} °C`, big: true });
    if (!isNaN(tgt)) model.info.push({ label: T.target_t, value: `${tgt} °C` });
    if (a.current_humidity != null) model.info.push({ label: T.humidity, value: `${a.current_humidity} %` });
    if (action) model.info.push({ label: T.modes, value: T[`ha_${action}`] || action });
    model.power = { entity: main.eid, on: mode !== "off", svcDomain: "climate" };
    if (!isNaN(tgt)) model.controls.setpoint = { entity: main.eid, kind: "stepper", label: T.temperature, avail: okState(st), value: String(tgt), min, max, step: parseFloat(a.target_temp_step) || 0.5, unit: "°C", svc: ["climate", "set_temperature"], svcKey: "temperature", fine: true };
    const segA = (key, attrList, attr, label, svc) => {
      const list = a[attrList];
      if (!Array.isArray(list) || !list.length) return;
      model.controls[key] = { entity: main.eid, kind: "segment", label, avail: okState(st), value: attr === "hvac_mode" ? mode : a[attr], options: list,
        optionLabels: list.map((o) => attrLabel(hass, st, attr, o, lang)), svc: ["climate", svc], svcKey: attr };
    };
    segA("hvac", "hvac_modes", "hvac_mode", T.mode, "set_hvac_mode");
    segA("fanm", "fan_modes", "fan_mode", T.fan_mode, "set_fan_mode");
    segA("swing", "swing_modes", "swing_mode", T.swing, "set_swing_mode");
    segA("swingh", "swing_horizontal_modes", "swing_horizontal_mode", T.swing_h, "set_swing_horizontal_mode");
    segA("preset", "preset_modes", "preset_mode", T.preset, "set_preset_mode");
    model.swing = swingInfo(a.swing_mode, a.swing_horizontal_mode);
    const dispE = (ov.display && hass.states[ov.display] ? { eid: ov.display, st: hass.states[ov.display] } : null)
      || g.entities.find((e) => e.st && ["light", "switch"].includes(e.domain) && /display|anzeige|hintergrund|backlight|beleuchtung|screen|led|panel_?light/.test(e.k));
    if (dispE) model.display = { entity: dispE.eid, on: dispE.st.state === "on", avail: okState(dispE.st) };
  } else if (main.domain === "humidifier") {
    const on = s === "on";
    const act = a.action;
    const dehum = a.device_class === "dehumidifier";
    model.status = !okState(st) ? "offline" : on ? "run" : "off";
    model.running = false;
    // „Ziel erreicht“-Sensor (hass-dreo u. a.) gilt wie action = idle
    const reachedS = find((e) => e.domain === "sensor" && /target.?(humidity.?)?reached|ziel.*erreicht/.test(e.k));
    if (reachedS) used.add(reachedS.eid);
    const reached = reachedS?.avail && /^(yes|on|true|ja)$/i.test(reachedS.st.state);
    model.humidMode = !on ? "off" : (act === "idle" || reached) ? "idle" : (act === "drying" || (dehum && act !== "humidifying")) ? "dry" : "humid";
    // Modusabhängig: manuell = feste Nebelstufe, Auto = Zielfeuchte, Schlafen = eigene Zielfeuchte (falls vorhanden)
    const modeNow = String(a.mode || "").toLowerCase();
    const manualMode = /^(normal|manual|manuell|mist|level|continuous)$/.test(modeNow);
    const sleepMode = /sleep|schlaf|night|nacht/.test(modeNow);
    const sleepTgt = find((e) => e.domain === "number" && /(sleep|schlaf).*(target|ziel|humid|feucht)|(target|ziel).*(sleep|schlaf)/.test(e.k));
    if (sleepTgt) used.add(sleepTgt.eid);
    const mistSel = find((e) => e.domain === "select" && /mist|nebel|fog/.test(e.k));
    const mistNum = find((e) => e.domain === "number" && /mist|nebel|fog/.test(e.k));
    if (mistSel && mistNum) used.add(mistNum.eid);
    model.color = model.humidMode === "dry" ? "#36cfc4" : "#5ac8fa";
    let cur = parseFloat(a.current_humidity);
    const humS = ovSt("humidity") || find((e) => e.domain === "sensor" && (e.st.attributes.device_class === "humidity" || /(^|_)humidity|luftfeuchte/.test(e.k)) && !/target|ziel/.test(e.k));
    if (humS) { used.add(humS.eid); if (isNaN(cur) && humS.avail) cur = parseFloat(humS.st.state); }
    const tgt = parseFloat(a.humidity);
    const min = parseFloat(a.min_humidity ?? 30), max = parseFloat(a.max_humidity ?? 80);
    const tmpS = ovSt("temperature") || find((e) => e.domain === "sensor" && e.st.attributes.device_class === "temperature");
    if (tmpS) used.add(tmpS.eid);
    const wl = ovSt("water") || find((e) => e.domain === "sensor" && /water|wasser|tank/.test(e.k) && (e.st.attributes.unit_of_measurement === "%" || !isNaN(parseFloat(e.st.state))) && !/temp/.test(e.k));
    if (wl) used.add(wl.eid);
    let wlPct = wl?.avail ? parseFloat(wl.st.state) : NaN;
    if (!isNaN(wlPct)) { wlPct = Math.max(0, Math.min(100, wlPct)); model.waterPct = wlPct; }
    const tankB = find((e) => e.domain === "binary_sensor" && /tank|water|wasser/.test(e.k));
    if (tankB) used.add(tankB.eid);
    const emptyRe = /empty|leer|lack|shortage|no_?water|low/;
    const tankEmpty = tankB?.avail && ((tankB.st.state === "on" && (emptyRe.test(tankB.k) || tankB.st.attributes.device_class === "problem")) || (tankB.st.state === "off" && /installed|present|eingesetzt/.test(tankB.k)))
      || (!isNaN(wlPct) && wlPct <= 3) || /water_?shortage|no_?water|tank_?empty/i.test(String(a.status || a.error || ""));
    if (tankEmpty && okState(st)) model.banner = { kind: "error", title: T.tank_empty, text: T.tank_empty_t };
    model.ringPct = !isNaN(cur) ? Math.max(2, Math.min(100, cur)) : !isNaN(tgt) ? tgt : null;
    model.ringLabel = T.humidity;
    const modeLab = a.mode ? (/^(normal|manual)$/i.test(a.mode) ? (lang === "de" ? "Manuell" : "Manual") : attrLabel(hass, st, "mode", a.mode, lang)) : null;
    const stateLab = !on ? T.hv_off : model.humidMode === "idle" ? T.hu_idle : model.humidMode === "dry" ? T.hu_dry : act ? T.hu_humid : (modeLab || T.hu_on);
    const parts = [stateLab];
    // Wirksames Ziel: Schlafmodus-Ziel, im manuellen Modus keins
    const effT = manualMode ? NaN : sleepMode && sleepTgt?.avail ? parseFloat(sleepTgt.st.state) : tgt;
    if (on && modeLab && stateLab !== modeLab) parts.push(modeLab);
    if (on && manualMode && mistSel?.avail) parts.push(`${lang === "de" ? "Stufe" : "Level"} ${(() => { try { const f = hass.formatEntityState?.(mistSel.st); if (f && f !== mistSel.st.state) return f; } catch (e) { /* */ } return attrLabel(hass, mistSel.st, "mode", mistSel.st.state, lang); })()}`);
    if (!isNaN(cur)) parts.push(on && !isNaN(effT) ? `${Math.round(cur)} → ${Math.round(effT)} %` : `${Math.round(cur)} %`);
    model.statusText = okState(st) ? parts.join(" · ") : T.offline;
    if (!isNaN(cur)) model.info.push({ label: T.humidity, value: `${Math.round(cur)} %`, big: true });
    if (!isNaN(effT)) model.info.push({ label: T.target_hum, value: `${Math.round(effT)} %` });
    if (tmpS?.avail) model.info.push({ label: T.temperature, value: `${tmpS.st.state} ${tmpS.st.attributes.unit_of_measurement || "°C"}` });
    if (!isNaN(wlPct)) model.consumables.unshift({ entity: wl.eid, label: T.water_tank, pct: Math.max(3, wlPct), text: `${Math.round(wlPct)} %`, level: wlPct < 10 ? "bad" : wlPct < 25 ? "warn" : "ok" });
    else if (tankB?.avail) model.consumables.unshift({ entity: tankB.eid, label: T.water_tank, pct: tankEmpty ? 6 : 85, text: tankEmpty ? T.tank_empty : T.ok, level: tankEmpty ? "bad" : "ok" });
    model.power = { entity: main.eid, on, svcDomain: "humidifier" };
    if (sleepMode && sleepTgt?.avail) {
      const sa = sleepTgt.st.attributes;
      model.controls.setpoint = { entity: sleepTgt.eid, kind: "stepper", label: T.target_hum, avail: true, value: String(Math.round(parseFloat(sleepTgt.st.state))), min: sa.min ?? min, max: sa.max ?? max, step: 5, unit: "%", domain: "number" };
    } else if (!isNaN(tgt) && !manualMode) model.controls.setpoint = { entity: main.eid, kind: "stepper", label: T.target_hum, avail: okState(st), value: String(Math.round(tgt)), min, max, step: parseFloat(a.target_humidity_step) || 5, unit: "%", svc: ["humidifier", "set_humidity"], svcKey: "humidity" };
    const modeLabel = (o) => /^(normal|manual)$/i.test(o) ? (lang === "de" ? "Manuell" : "Manual") : attrLabel(hass, st, "mode", o, lang);
    if (Array.isArray(a.available_modes) && a.available_modes.length) model.controls.hmode = { entity: main.eid, kind: "segment", label: T.mode, avail: okState(st), value: a.mode, options: a.available_modes, optionLabels: a.available_modes.map(modeLabel), svc: ["humidifier", "set_mode"], svcKey: "mode" };
    // Nebelstufe nur im manuellen Modus (sonst regelt das Gerät selbst)
    for (const e of findAll((e) => e.domain === "select" && !e.cat && /level|speed|fan|stufe|mode|modus|mist|nebel|fog/.test(e.k)).slice(0, 3)) {
      if (/mist|nebel|fog/.test(e.k) && !manualMode) { used.add(e.eid); continue; }
      ctlSel(e);
    }
    if (manualMode && mistSel) model.mistKey = Object.keys(model.controls).find((k) => model.controls[k].entity === mistSel.eid) || null;
    const dispE = (ov.display && hass.states[ov.display] ? { eid: ov.display, st: hass.states[ov.display] } : null)
      || g.entities.find((e) => e.st && ["light", "switch"].includes(e.domain) && /display|anzeige|screen|led(?!_?brightness)|panel_?light/.test(e.k) && !/sound|ton|buzzer/.test(e.k));
    if (dispE) { model.display = { entity: dispE.eid, on: dispE.st.state === "on", avail: okState(dispE.st) }; model.options = model.options.filter((o) => o.entity !== dispE.eid); }
    if (lang === "de") {
      const tr = [[/panel.?sound|buzzer|beep|sound|ton/i, "Tastenton"], [/ambient.?light|mood.?light|night.?light/i, "Ambiente-Licht"], [/child.?lock|kindersich/i, "Kindersicherung"], [/display|screen|led/i, "Display"], [/dry(ing)?.?mode|auto.?dry/i, "Trocknung"], [/humlight.?low/i, "Feuchte-Licht unten"], [/humlight.?high/i, "Feuchte-Licht oben"], [/mist.?level|nebel/i, "Nebelstufe"], [/fan.?level|fan.?speed/i, "Lüfterstufe"]];
      const de = (l) => { const n = String(l || ""); for (const [re, t] of tr) if (re.test(n)) return t; return n; };
      model.options.forEach((o) => { o.label = de(o.label); });
      Object.values(model.controls).forEach((c) => { if (c.entity !== main.eid) c.label = de(c.label); });
      model.humTr = de;
    }
  } else if (main.domain === "fan") {
    const on = s === "on";
    model.status = !okState(st) ? "offline" : on ? "run" : "off";
    model.running = false;
    const pmS = ovSt("pm25") || find((e) => e.domain === "sensor" && (e.st.attributes.device_class === "pm25" || /pm2[._]?5|pm25/.test(e.k)));
    if (pmS) used.add(pmS.eid);
    const pm = pmS?.avail ? parseFloat(pmS.st.state) : NaN;
    const pct = a.percentage != null ? Math.round(parseFloat(a.percentage)) : NaN;
    model.purifier = !!pmS || /purif|reinig|clean/.test(`${main.k} ${g.name || ""}`.toLowerCase());
    const aqLvl = isNaN(pm) ? null : pm <= 12 ? "good" : pm <= 35 ? "mod" : pm <= 55 ? "bad" : "vbad";
    model.aq = aqLvl;
    model.color = aqLvl ? { good: "#4cd964", mod: "#ffd60a", bad: "#ff9f0a", vbad: "#ff453a" }[aqLvl] : "#7bd389";
    model.fanPct = isNaN(pct) ? (on ? 50 : 0) : pct;
    if (!isNaN(pm)) { model.ringPct = Math.max(3, Math.min(100, pm / 75 * 100)); model.ringLabel = "PM2.5"; }
    else if (!isNaN(pct)) { model.ringPct = on ? Math.max(3, pct) : 0; model.ringLabel = T.speed; }
    const presetLab = a.preset_mode ? attrLabel(hass, st, "preset_mode", a.preset_mode, lang) : null;
    const parts = [on ? (presetLab || (!isNaN(pct) ? `${pct} %` : T.hu_on)) : T.hv_off];
    if (aqLvl) parts.push(`PM2.5 ${Math.round(pm)} · ${T[`aq_${aqLvl}`]}`);
    model.statusText = okState(st) ? parts.join(" · ") : T.offline;
    if (!isNaN(pm)) model.info.push({ label: "PM2.5", value: `${Math.round(pm)} µg/m³`, big: true }, { label: T.aq, value: T[`aq_${aqLvl}`] });
    if (on && !isNaN(pct)) model.info.push({ label: T.speed, value: `${pct} %` });
    if (on && presetLab) model.info.push({ label: T.preset, value: presetLab });
    model.power = { entity: main.eid, on, svcDomain: "fan" };
    const fs = a.supported_features || 0;
    if (fs & 1 && !isNaN(pct)) model.controls.setpoint = { entity: main.eid, kind: "stepper", label: T.speed, avail: okState(st), value: String(pct), min: 0, max: 100, step: parseFloat(a.percentage_step) || 10, unit: "%", svc: ["fan", "set_percentage"], svcKey: "percentage" };
    if (Array.isArray(a.preset_modes) && a.preset_modes.length) model.controls.hmode = { entity: main.eid, kind: "segment", label: T.preset, avail: okState(st), value: a.preset_mode, options: a.preset_modes, optionLabels: a.preset_modes.map((o) => attrLabel(hass, st, "preset_mode", o, lang)), svc: ["fan", "set_preset_mode"], svcKey: "preset_mode" };
    if (fs & 2 && a.oscillating != null) model.controls.osc = { entity: main.eid, kind: "segment", label: lang === "de" ? "Schwenken" : "Oscillate", avail: okState(st), value: a.oscillating ? "on" : "off", options: ["off", "on"], optionLabels: [T.off || (lang === "de" ? "Aus" : "Off"), T.hu_on], svc: ["fan", "oscillate"], svcKey: "oscillating", map: { on: true, off: false } };
    for (const e of findAll((e) => e.domain === "select" && !e.cat && /level|speed|fan|stufe|mode|modus/.test(e.k)).slice(0, 2)) ctlSel(e);
  }
  // Übrige Entitäten -> "Weitere Einstellungen"
  const moreSeen = new Set();
  for (const e of g.entities) {
    if (used.has(e.eid) || !e.st || !["select", "number", "switch", "button"].includes(e.domain)) continue;
    if (/room_?\d|raum_?\d/.test(e.k) && e.domain !== "button") continue;
    const k = canon(norm(e.name)); if (moreSeen.has(k)) continue; moreSeen.add(k);
    model.more.push({ entity: e.eid, domain: e.domain, label: model.humTr ? model.humTr(e.name) : e.name, avail: e.avail, st: e.st, optionLabels: (e.st.attributes.options || []).map((o) => optionLabel(hass, e.st, o, lang)) });
  }
  if (model.consumables.length === 0 && model.battery != null && !["climate", "humidifier", "fan"].includes(main.domain)) {
    model.consumables.push({ label: T.battery, pct: model.battery, text: `${model.battery} %`, level: model.battery < 15 ? "bad" : model.battery < 30 ? "warn" : "ok" });
  }
  if (["climate", "humidifier", "fan"].includes(main.domain) && cfg.graph !== false) model.graph = graphSeries(hass, g, main, T);
  return model;
}

// Verlaufs-Graph: nur Messwerte des Geräts selbst (Sensoren desselben HA-Geräts + Ist-Werte der Hauptentität)
const GRAPH_KINDS = [
  { k: "temp", dc: ["temperature"], re: /temperat|temp(_|$)/, unit: "°C", color: "#ff8a3d", attr: "current_temperature", tgt: "temperature" },
  { k: "hum", dc: ["humidity"], re: /humid|feucht/, unit: "%", color: "#5ac8fa", attr: "current_humidity", tgt: "humidity" },
  { k: "pm25", dc: ["pm25"], re: /pm2[._]?5|pm25/, unit: "µg/m³", color: "#7bd389" },
  { k: "pm10", dc: ["pm10"], re: /pm10/, unit: "µg/m³", color: "#a3c47b" },
  { k: "pm1", dc: ["pm1"], re: /pm1([._ ]|$)/, unit: "µg/m³", color: "#9bd3b0" },
  { k: "co2", dc: ["carbon_dioxide"], re: /co2|kohlendioxid/, unit: "ppm", color: "#bf9bff" },
  { k: "voc", dc: ["volatile_organic_compounds", "volatile_organic_compounds_parts"], re: /voc|tvoc/, color: "#e6a1ff" },
  { k: "aqi", dc: ["aqi"], re: /(^|[._ ])aqi|air_?quality|luftqualit/, color: "#ffd60a" },
  { k: "power", dc: ["power"], re: /(^|[._ ])(power|leistung)([._ ]|$)/, unit: "W", color: "#ffcc00" },
];
function graphSeries(hass, g, main, T) {
  const devId = hass.entities?.[main.eid]?.device_id;
  const own = g.entities.filter((e) => e.domain === "sensor" && e.st && devId && e.reg?.device_id === devId && e.avail && !isNaN(parseFloat(e.st.state)));
  const out = [];
  for (const K of GRAPH_KINDS) {
    const s = own.find((e) => K.dc.includes(e.st.attributes.device_class)) || own.find((e) => !e.st.attributes.device_class && K.re.test(e.k) && !/target|ziel|soll|schwelle|threshold|filter|life|lebensdauer/.test(e.k));
    const attrV = K.attr ? parseFloat(main.st?.attributes?.[K.attr]) : NaN;
    if (!s && isNaN(attrV)) continue;
    const tgtV = K.tgt ? parseFloat(main.st?.attributes?.[K.tgt]) : NaN;
    const label = T[`g_${K.k}`] || K.k.toUpperCase();
    const unit = s?.st.attributes.unit_of_measurement || K.unit || "";
    out.push({ k: K.k, label, unit, color: K.color, eid: s ? s.eid : main.eid, attr: s ? null : K.attr,
      now: s ? parseFloat(s.st.state) : attrV, target: !isNaN(tgtV) ? { eid: main.eid, attr: K.tgt, now: tgtV } : null });
  }
  return out.slice(0, 4);
}

/* ------------------------------------------------------------------ */
/* Demo-Modelle                                                        */
/* ------------------------------------------------------------------ */
const DEMO_TYPES = ["oven", "microwave", "dishwasher", "washer", "dryer", "washerdryer", "coffee", "fridge", "freezer", "winecooler", "hob", "hood", "warmingdrawer", "cookprocessor", "cleaningrobot", "lawnmower", "aircon", "humidifier", "purifier", "car", "printer3d"];
function demoModel(type, lang, cfg, state) {
  const T = I18N[lang];
  const cycle = 240; // Sekunden
  const t = (Date.now() / 1000) % cycle;
  const pct = (t / cycle) * 100;
  const total = { oven: 2700, dishwasher: 12600, washer: 7200, dryer: 6000, washerdryer: 9600, coffee: 60, warmingdrawer: 3600 }[type] || 3600;
  const remaining = total * (1 - pct / 100);
  const pl = (k) => PROG_NAMES[k]?.[lang === "de" ? 0 : 1] || k;
  const m = {
    type, name: cfg.name || T[`t_${type}`], key: `demo-${type}`, demo: true, source: "local",
    status: "run", running: true, progress: pct, remaining, end: new Date(Date.now() + remaining * 1000),
    programs: [], options: [], consumables: [], controls: {}, actions: { pause: "demo", stop: "demo" }, more: [], counters: [],
    programSelects: [{ entity: "demo", options: [] }], temp: {},
  };
  const progs = (list, cat) => list.map((k) => ({ raw: k, canon: k, cat, tail: k, label: pl(k) }));
  const seg = (label, opts, labels, value) => ({ entity: "demo", domain: "select", kind: "segment", label, avail: true, value, options: opts, optionLabels: labels || opts });
  const sel = state.demoSel || {};
  const pickSel = (k, def) => (sel[k] != null ? sel[k] : def);
  if (type === "oven") {
    m.programs = [
      ...progs(["hotair", "topbottomheating", "hotairgrilling", "pizzasetting", "grilllargearea", "intensiveheat", "slowcook", "keepwarm", "airfry"], "heat"),
      ...progs(["microwave90watt", "microwave180watt", "microwave360watt", "microwave600watt", "microwavemax"], "micro")
        .map((p) => ({ ...p, label: p.canon === "microwavemax" ? pl("microwavemax") : `${lang === "de" ? "Mikrowelle" : "Microwave"} ${p.canon.match(/\d+/)} W` })),
      ...["cooking_oven_program_dish_recommendation_conv_browningdetection_pizzafrozen", "cooking_oven_program_dish_recommendation_conv_bakingsensor_breadrolls",
        "cooking_oven_program_dish_recommendation_conv_wholechicken", "cooking_oven_program_dish_recommendation_conv_browningdetection_lasagnehigh",
        "cooking_oven_program_dish_recommendation_conv_potatowedges", "cooking_oven_program_dish_recommendation_conv_muffins",
        "cooking_oven_program_dish_recommendation_conv_steam_freshbreadrolls", "cooking_oven_program_dish_automatic_microwave_risotto",
        "cooking_oven_program_dish_recommendation_conv_meatprobe_roastjoint", "cooking_oven_program_dish_recommendation_conv_tarteflambee"]
        .map((raw) => ({ raw, canon: canon(raw), cat: "dish", tail: "", label: programLabel({}, raw, lang, { favNames: {} }) })),
      ...progs(["doughproving", "reheat"], "steam"),
      ...progs(["pyrolysis", "descale"], "clean"),
    ];
    const cur = pickSel("prog", "hotair");
    m.program = m.programs.find((p) => p.canon === cur) || m.programs[0];
    m.selectedCanon = m.program.canon;
    m.temp = { current: Math.round(40 + Math.min(1, pct / 40) * 140), target: 180, unit: "°C" };
    m.controls.setpoint = { entity: "demo", kind: "stepper", label: T.temperature, avail: true, value: String(pickSel("setpoint", 180)), min: 30, max: 300, step: 5, unit: "°C" };
    m.controls.duration = { entity: "demo", kind: "stepper", label: T.duration, avail: true, value: String(pickSel("duration", 2700)), min: 60, max: 86400, step: 300, unit: "s", device_class: "duration" };
    m.options = [{ entity: "demo", label: lang === "de" ? "Schnelles Vorheizen" : "Fast preheat", on: true, avail: true },
      { entity: "demo", label: lang === "de" ? "Kindersicherung" : "Child lock", on: false, avail: true }];
    m.consumables = [{ label: T.water_tank, level: "ok", text: T.ok, pct: 90 }];
    m.light = { entity: "demo", on: true, control: true };
    m.camera = "demo"; m.camTime = Date.now() - 95000; m.camMax = 300; m.timelapse = { recording: false, frames: null, start: "demo", stop: "demo", build: null, download: null, url: null };
    m.door = "closed";
  } else if (type === "dishwasher") {
    m.programs = progs(["eco50", "auto2", "intensiv70", "quick45", "glas40", "prerinse", "nightwash", "machinecare"], "prog");
    m.program = m.programs[0]; m.selectedCanon = "eco50";
    m.phaseKey = pct < 15 ? "prerinse" : pct < 60 ? "mainwash" : pct < 80 ? "finalrinse" : "drying";
    m.phase = T[`ph_${m.phaseKey}`];
    m.options = ["VarioSpeed+", lang === "de" ? "Halbe Beladung" : "Half load", "HygienePlus", lang === "de" ? "Intensivzone" : "Intensive zone", lang === "de" ? "Leise auf Knopfdruck" : "Silence on demand", lang === "de" ? "Extra Trocken" : "Extra dry"]
      .map((l, i) => ({ entity: "demo", label: l, on: i === 0, avail: true }));
    m.controls.startIn = { entity: "demo", kind: "startin", label: T.start_in, avail: true, value: String(pickSel("startIn", 0)), min: 0, max: 24, step: 1, unit: "h",
      cheap: { h: 5, value: 5, avg: 43.9, now: 47.6, unit: "ct/kWh" } };
    m.consumables = [{ label: T.salt, level: "ok", text: T.ok, pct: 90 }, { label: T.rinse_aid, level: "warn", text: T.low, pct: 25 }];
    m.forecast = { energy: 51, water: 40 };
    m.door = "closed";
  } else if (type === "washer" || type === "washerdryer") {
    m.programs = progs(["cotton", "eco4060", "easycare", "mix", "delicatessilk", "wool", "super153045", "shirtsblouses", "sportfitness", "towels", "outdoor", "rinse", "spin", "drumclean"], "prog");
    m.program = m.programs.find((p) => p.canon === pickSel("prog", "cotton")) || m.programs[0]; m.selectedCanon = m.program.canon;
    m.phaseKey = pct < 60 ? "wash" : pct < 82 ? "rinse" : type === "washerdryer" && pct > 92 ? "dry" : "spin";
    m.phase = T[`ph_${m.phaseKey}`];
    m.controls.washTemp = seg(T.wash_temp, ["cold", "20", "30", "40", "60", "90"], [lang === "de" ? "Kalt" : "Cold", "20°", "30°", "40°", "60°", "90°"], pickSel("washTemp", "40"));
    m.controls.spin = seg(T.spin, ["400", "800", "1000", "1200", "1400"], null, pickSel("spin", "1400"));
    m.idos = { tanks: [{ label: T.detergent, pct: 64, text: "64 %", level: "ok" }, { label: T.softener, pct: 22, text: "22 %", level: "warn" }],
      switches: [{ entity: "demo", label: lang === "de" ? "Auto-Dosierung" : "Auto dosing", on: true, avail: true }, { entity: "demo", label: lang === "de" ? "Fleckenautomatik" : "Stain removal", on: false, avail: true }] };
    m.consumables = [{ label: lang === "de" ? "Trommel" : "Drum", level: "ok", text: T.ok, pct: 80 }, { label: lang === "de" ? "Flusensieb" : "Lint filter", level: "warn", text: lang === "de" ? "Reinigen" : "Clean", pct: 25 }];
    m.options = ["Speed Perfect", "Eco Perfect", lang === "de" ? "Vorwäsche" : "Prewash", lang === "de" ? "Wasser Plus" : "Water plus"]
      .map((l, i) => ({ entity: "demo", label: l, on: i === 1, avail: true }));
    m.controls.startIn = { entity: "demo", kind: "startin", label: lang === "de" ? "Fertig in" : "Finish in", avail: true, value: String(pickSel("startIn", 0)), min: 0, max: 24, step: 1, unit: "h",
      cheap: { h: 4, value: 4, avg: 44.6, now: 47.6, unit: "ct/kWh" } };
    m.door = "closed";
  } else if (type === "dryer") {
    m.programs = progs(["cotton", "synthetic", "mix", "blankets", "businessshirts", "downfeathers", "hygiene", "jeans", "outdoor", "towels", "super40", "refresh", "timewarm"], "prog");
    m.program = m.programs[0]; m.selectedCanon = "cotton";
    m.phaseKey = "dry"; m.phase = T.ph_dry;
    m.controls.dry = seg(lang === "de" ? "Trocknungsziel" : "Drying target", ["iron", "cupboard", "cupboardplus", "extra"],
      lang === "de" ? ["Bügel", "Schrank", "Schrank+", "Extra"] : ["Iron", "Cupboard", "Cupboard+", "Extra"], pickSel("dry", "cupboard"));
    m.consumables = [{ label: lang === "de" ? "Kondensbehälter" : "Condensate", level: "ok", text: T.ok, pct: 70 }, { label: lang === "de" ? "Flusensieb" : "Lint filter", level: "warn", text: lang === "de" ? "Reinigen" : "Clean", pct: 25 }];
    m.options = [lang === "de" ? "Knitterschutz" : "Wrinkle guard", lang === "de" ? "Schonen" : "Gentle"].map((l, i) => ({ entity: "demo", label: l, on: i === 0, avail: true }));
    m.door = "closed";
  } else if (type === "coffee") {
    const drinks = ["cappuccino", "espresso", "coffee", "lattemacchiato", "caffelatte", "ristretto", "espressomacchiato", "flatwhite", "americano", "hotwater", "milkfroth"];
    m.programs = [{ raw: "favorite_001", canon: "favorite001", cat: "fav", tail: "", label: lang === "de" ? "Mein Cappuccino" : "My cappuccino" }, ...progs(drinks, "drink")];
    const cur = pickSel("prog", "favorite001");
    m.program = m.programs.find((p) => p.canon === cur) || m.programs[0];
    if (m.program.canon === "favorite001") m.program = { ...m.program, tail: "cappuccino" };
    m.selectedCanon = cur;
    m.remaining = 60 * (1 - pct / 100); m.end = new Date(Date.now() + m.remaining * 1000);
    m.controls.beans = { entity: "demo", kind: "beans", label: T.beans, avail: true, value: pickSel("beans", "strong"), options: ["verymild", "mild", "normal", "strong", "verystrong", "doubleshot", "tripleshot", "coffeeground"],
      optionLabels: lang === "de" ? ["Sehr mild", "Mild", "Normal", "Stark", "Sehr stark", "Doppio", "Triple Shot", "Pulver"] : ["Very mild", "Mild", "Normal", "Strong", "Very strong", "Double shot", "Triple shot", "Ground"] };
    m.controls.fill = { entity: "demo", kind: "stepper", label: T.fill, avail: true, value: String(pickSel("fill", 180)), min: 60, max: 260, step: 20, unit: "ml" };
    m.controls.ratio = { entity: "demo", kind: "ratio", label: T.ratio, avail: true, value: pickSel("ratio", "40percent"),
      options: ["30percent", "40percent", "50percent", "60percent", "70percent", "80percent", "90percent"] };
    m.controls.ratio.optionLabels = m.controls.ratio.options.map((o) => `${parseInt(o, 10)} %`);
    m.controls.waterTemp = seg(T.water_temp, ["normal", "high", "max"], lang === "de" ? ["Normal", "Hoch", "Max"] : ["Normal", "High", "Max"], pickSel("waterTemp", "high"));
    m.controls.multi = { entity: "demo", kind: "toggle", label: T.double, avail: true, value: "off" };
    m.consumables = [{ label: T.water_tank, level: "ok", text: T.ok, pct: 70 }, { label: T.bean_container, level: "ok", text: T.ok, pct: 60 },
      { label: T.descale, level: "ok", text: T.left.replace("{n}", 322), pct: 95 }, { label: T.drip_tray, level: "warn", text: lang === "de" ? "Bald voll" : "Nearly full", pct: 75 }];
    m.phaseKey = pct < 20 ? "grinding" : pct < 60 ? "coffeebrewing" : "milkfroth"; m.phase = T[`ph_${m.phaseKey}`];
  } else if (type === "fridge" || type === "freezer") {
    m.status = "run"; m.running = false; m.progress = null; m.remaining = null; m.end = null; m.statusText = type === "fridge" ? "4 °C · −18 °C" : "−18 °C";
    m.controls.fridgeSet = type === "fridge" ? { entity: "demo", kind: "stepper", label: T.fridge, avail: true, value: String(pickSel("fridgeSet", 4)), min: 2, max: 8, step: 1, unit: "°C" } : undefined;
    m.controls.freezerSet = { entity: "demo", kind: "stepper", label: T.freezer, avail: true, value: String(pickSel("freezerSet", -18)), min: -24, max: -16, step: 1, unit: "°C" };
    m.options = ["Super-Kühlen", "Super-Gefrieren", lang === "de" ? "Urlaubsmodus" : "Vacation", "Eco"].map((l, i) => ({ entity: "demo", label: l, on: i === 3, avail: true }));
    m.camera = type === "fridge" ? "demo" : null;
    m.door = "closed"; m.actions = {};
    m.temp = { current: type === "fridge" ? 4 : -18, unit: "°C" };
  } else if (type === "hob") {
    m.statusText = lang === "de" ? "2 Zonen aktiv" : "2 zones active"; m.progress = null; m.end = null; m.remaining = 600;
    m.zones = [{ label: "1", level: 7 }, { label: "2", level: 0 }, { label: "3", level: 4 }, { label: "4", level: 0 }];
    m.options = [lang === "de" ? "Kindersicherung" : "Child lock", lang === "de" ? "Wischschutz" : "Wipe protection"].map((l) => ({ entity: "demo", label: l, on: false, avail: true }));
    m.actions = {};
  } else if (type === "hood") {
    m.statusText = lang === "de" ? "Stufe 2 · Licht an" : "Level 2 · light on"; m.progress = null; m.end = null; m.remaining = null;
    m.controls.level = seg(T.level, ["0", "1", "2", "3", "i1", "i2"], ["0", "1", "2", "3", "Int 1", "Int 2"], pickSel("level", "2"));
    m.light = { entity: "demo", on: true, control: true };
    m.options = [lang === "de" ? "Nachlauf" : "Run-on", "Auto"].map((l, i) => ({ entity: "demo", label: l, on: i === 1, avail: true }));
    m.consumables = [{ label: lang === "de" ? "Fettfilter" : "Grease filter", level: "warn", text: lang === "de" ? "Bald reinigen" : "Clean soon", pct: 30 }];
    m.actions = {};
  } else if (type === "warmingdrawer") {
    m.programs = progs(["preheatovenware", "keepwarm", "slowcook", "doughproving", "defrost"], "prog");
    m.program = m.programs[1]; m.selectedCanon = "keepwarm";
    m.controls.level = seg(T.level, ["1", "2", "3", "4"], null, pickSel("level", "2"));
  }
  else if (type === "microwave") {
    m.programs = [...progs(["microwave90watt", "microwave180watt", "microwave360watt", "microwave600watt", "microwave900watt", "microwavemax"], "micro")
      .map((p) => ({ ...p, label: p.canon === "microwavemax" ? pl("microwavemax") : `${p.canon.match(/\d+/)} W` })),
      ...["cooking_oven_program_dish_automatic_microwave_defrostmeat", "cooking_oven_program_dish_automatic_microwave_vegetablesfresh",
        "cooking_oven_program_dish_automatic_microwave_basmatirice", "cooking_oven_program_dish_recommendation_microwave_microwavepopcornsweet",
        "cooking_oven_program_dish_recommendation_microwave_cup"].map((raw) => ({ raw, canon: canon(raw), cat: "dish", tail: "", label: programLabel({}, raw, lang, { favNames: {} }) })),
      ...progs(["hotair", "grilllargearea"], "heat")];
    m.program = m.programs.find((p) => p.canon === pickSel("prog", "microwave600watt")) || m.programs[3]; m.selectedCanon = m.program.canon;
    const tot = 300; m.remaining = tot * (1 - pct / 100); m.end = new Date(Date.now() + m.remaining * 1000);
    m.controls.duration = { entity: "demo", kind: "stepper", label: T.duration, avail: true, value: String(pickSel("duration", 300)), min: 10, max: 5400, step: 30, unit: "s", device_class: "duration" };
    m.light = { entity: "demo", on: true, control: true }; m.door = "closed";
  } else if (type === "winecooler") {
    m.running = false; m.progress = null; m.remaining = null; m.end = null; m.statusText = lang === "de" ? "Oben 12 °C · Unten 7 °C" : "Top 12 °C · Bottom 7 °C";
    m.controls.fridgeSet = { entity: "demo", kind: "stepper", label: lang === "de" ? "Zone oben" : "Upper zone", avail: true, value: String(pickSel("fridgeSet", 12)), min: 5, max: 20, step: 1, unit: "°C" };
    m.controls.freezerSet = { entity: "demo", kind: "stepper", label: lang === "de" ? "Zone unten" : "Lower zone", avail: true, value: String(pickSel("freezerSet", 7)), min: 5, max: 20, step: 1, unit: "°C" };
    m.options = [lang === "de" ? "Innenlicht" : "Interior light", lang === "de" ? "Präsentationsmodus" : "Presentation mode", "Eco"].map((l, i) => ({ entity: "demo", label: l, on: i === 2, avail: true }));
    m.temp = { current: 12, unit: "°C" }; m.door = "closed"; m.actions = {};
  } else if (type === "cookprocessor") {
    m.programs = progs(["stir", "knead", "chop", "steam", "slowcook", "fry", "sousvide", "ferment"], "prog")
      .map((p) => ({ ...p, label: { stir: lang === "de" ? "Rühren" : "Stir", knead: lang === "de" ? "Kneten" : "Knead", chop: lang === "de" ? "Zerkleinern" : "Chop", steam: lang === "de" ? "Dampfgaren" : "Steam", slowcook: lang === "de" ? "Schmoren" : "Slow cook", fry: lang === "de" ? "Anbraten" : "Fry", sousvide: "Sous-vide", ferment: lang === "de" ? "Fermentieren" : "Ferment" }[p.canon] }));
    m.program = m.programs.find((p) => p.canon === pickSel("prog", "stir")) || m.programs[0]; m.selectedCanon = m.program.canon;
    m.temp = { current: 92, target: 100, unit: "°C" };
    m.controls.setpoint = { entity: "demo", kind: "stepper", label: T.temperature, avail: true, value: String(pickSel("setpoint", 100)), min: 30, max: 200, step: 5, unit: "°C" };
    m.controls.duration = { entity: "demo", kind: "stepper", label: T.duration, avail: true, value: String(pickSel("duration", 1200)), min: 60, max: 7200, step: 60, unit: "s", device_class: "duration" };
    m.controls.level = seg(T.speed, ["1", "2", "3", "4", "5", "6", "turbo"], ["1", "2", "3", "4", "5", "6", "Turbo"], pickSel("level", "3"));
    m.options = [lang === "de" ? "Linkslauf" : "Reverse", lang === "de" ? "Deckel verriegelt" : "Lid locked"].map((l, i) => ({ entity: "demo", label: l, on: i === 1, avail: true }));
  } else if (type === "cleaningrobot") {
    m.programs = progs(["cleanall", "cleanmap", "gohome"], "prog").map((p) => ({ ...p, label: { cleanall: lang === "de" ? "Alles reinigen" : "Clean all", cleanmap: lang === "de" ? "Räume wählen" : "Select rooms", gohome: lang === "de" ? "Zur Station" : "Go home" }[p.canon] }));
    m.program = { canon: "cleaning", cat: "prog", label: T.v_cleaning }; m.selectedCanon = "cleanall"; m.programs = [];
    m.profile = "vacuum"; m.source = "ext"; m.platformLabel = "DEMO"; m.actions = {};
    m.battery = Math.round(100 - pct * 0.6); m.ringPct = m.battery; m.ringLabel = T.battery;
    m.statusText = `${T.v_cleaning} · ${m.battery} %`;
    m.info = [{ label: T.area, value: `${Math.round(pct / 3)} m²` }, { label: T.room, value: lang === "de" ? "Wohnzimmer" : "Living room" }];
    m.rooms = (lang === "de" ? ["Wohnzimmer", "Küche", "Esszimmer", "Büro", "Flur", "Bad"] : ["Living room", "Kitchen", "Dining", "Office", "Hall", "Bath"]).map((n, i) => ({ id: i + 1, name: n }));
    m.roomSvc = ["demo", "demo", "segments"];
    // Demo-Karte: Grundriss als SVG, Räume in Bildpixeln
    const R6 = [[10, 10, 190, 150], [200, 10, 330, 110], [200, 120, 330, 200], [340, 10, 470, 120], [10, 160, 190, 230], [340, 130, 470, 230]];
    const cols = ["#3c6e8f", "#8f6a3c", "#5d8f3c", "#6d4f8f", "#8f3c5a", "#3c8f86"];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="240" viewBox="0 0 480 240"><rect width="480" height="240" fill="#16181c"/>${R6.map(([x0, y0, x1, y1], i) => `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" rx="4" fill="${cols[i]}" fill-opacity=".55" stroke="#c9d1d9" stroke-opacity=".5" stroke-width="2"/>`).join("")}<circle cx="60" cy="200" r="6" fill="#4caf50"/><circle cx="120" cy="80" r="7" fill="#fff"/></svg>`;
    m.camera = "demo"; m.mapPic = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
    m.mapRooms = R6.map(([x0, y0, x1, y1], i) => ({ id: i + 1, name: m.rooms[i].name, pts: [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], c: [(x0 + x1) / 2, (y0 + y1) / 2], area: (x1 - x0) * (y1 - y0) })).sort((a, b) => b.area - a.area);
    m.svcActions = [{ id: "pause", label: T.pause_btn, icon: "pause", svc: ["vacuum", "pause"], primary: true }, { id: "home", label: T.go_home, icon: "home2", svc: ["vacuum", "return_to_base"] }];
    m.controls.level = seg(lang === "de" ? "Saugstufe" : "Suction", ["silent", "standard", "power"], lang === "de" ? ["Leise", "Standard", "Power"] : ["Silent", "Standard", "Power"], pickSel("level", "standard"));
    m.consumables = [{ label: T.battery, level: "ok", text: `${Math.round(100 - pct * 0.6)} %`, pct: 100 - pct * 0.6 }, { label: lang === "de" ? "Staubbehälter" : "Dust bin", level: "warn", text: T.low, pct: 75 },
      { label: lang === "de" ? "Bürsten" : "Brushes", level: "ok", text: T.ok, pct: 80 }];
    m.camera = "demo";
  }
  else if (type === "lawnmower") {
    m.profile = "lawn_mower"; m.programs = []; m.actions = {}; m.source = "ext"; m.platformLabel = "DEMO";
    m.battery = Math.round(100 - pct * 0.5); m.ringPct = m.battery; m.ringLabel = T.battery;
    m.program = { canon: "mowing", cat: "prog", label: T.mw_mowing };
    m.statusText = `${T.mw_mowing} · ${m.battery} %`;
    m.info = [{ label: T.next_start, value: lang === "de" ? "Mo 08:00" : "Mon 08:00" }, { label: T.area, value: "312 m²" }];
    m.controls.cut = { entity: "demo", kind: "stepper", label: lang === "de" ? "Schnitthöhe" : "Cutting height", avail: true, value: String(pickSel("cut", 45)), min: 20, max: 60, step: 5, unit: "mm" };
    m.modeButtons = ["Auto", lang === "de" ? "Manuell" : "Manual", "Home", lang === "de" ? "Feierabend" : "End of day"].map((l) => ({ entity: "demo", label: l }));
    m.options = [lang === "de" ? "Zeitplan" : "Schedule", lang === "de" ? "Regensensor" : "Rain sensor", lang === "de" ? "Wintermodus" : "Winter mode"].map((l, i) => ({ entity: "demo", label: l, on: i < 2, avail: true }));
    m.consumables = [{ label: lang === "de" ? "Messer" : "Blades", pct: 62, text: "62 %", level: "ok" }, { label: T.battery, pct: m.battery, text: `${m.battery} %`, level: "ok" }];
    m.svcActions = [{ id: "pause", label: T.pause_btn, icon: "pause", svc: ["lawn_mower", "pause"], primary: true }, { id: "dock", label: T.go_home, icon: "home2", svc: ["lawn_mower", "dock"] }];
  } else if (type === "aircon") {
    m.profile = "climate"; m.programs = []; m.actions = {}; m.source = "ext"; m.platformLabel = "DEMO";
    const mode = pickSel("hvac", "cool");
    m.color = { cool: "#4fb7ff", heat: "#ff8a3d", dry: "#36cfc4", fan_only: "#a0b4c8", heat_cool: "#9d8cff" }[mode];
    m.climateMode = mode; m.running = false; m.status = mode === "off" ? "off" : "run"; m.progress = null; m.remaining = null; m.end = null;
    const tgt = parseFloat(pickSel("setpoint", 22));
    m.temp = { current: 25.5, target: tgt }; m.ringPct = ((tgt - 16) / 16) * 100; m.ringLabel = T.target_t;
    m.statusText = `${T[`hv_${mode}`]} · 25,5 °C → ${tgt} °C`;
    m.info = [{ label: T.current_t, value: "25,5 °C", big: true }, { label: T.target_t, value: `${tgt} °C` }, { label: T.humidity, value: "48 %" }];
    m.power = { entity: "demo", on: mode !== "off", svcDomain: "climate" };
    m.controls.setpoint = { entity: "demo", kind: "stepper", label: T.temperature, avail: true, value: String(tgt), min: 16, max: 32, step: 0.5, unit: "°C", fine: true };
    const sg = (k, label, opts, labels, v) => { m.controls[k] = { entity: "demo", kind: "segment", label, avail: true, value: pickSel(k, v), options: opts, optionLabels: labels }; };
    sg("hvac", T.mode, ["off", "cool", "heat", "dry", "fan_only", "heat_cool"], ["off", "cool", "heat", "dry", "fan_only", "heat_cool"].map((x) => T[`hv_${x}`]), "cool");
    sg("fanm", T.fan_mode, ["auto", "low", "medium", "high"], lang === "de" ? ["Auto", "Niedrig", "Mittel", "Hoch"] : ["Auto", "Low", "Medium", "High"], "auto");
    sg("swing", T.swing, ["off", "vertical", "horizontal", "both"], lang === "de" ? ["Aus", "Vertikal", "Horizontal", "Beide"] : ["Off", "Vertical", "Horizontal", "Both"], "vertical");
    sg("preset", T.preset, ["none", "eco", "comfort", "boost"], lang === "de" ? ["Keins", "Eco", "Komfort", "Boost"] : ["None", "Eco", "Comfort", "Boost"], "comfort");
    m.swing = swingInfo(m.controls.swing.value);
    m.display = { entity: "demo", on: true, avail: true };
    m.options = [lang === "de" ? "Schlafen" : "Sleep", lang === "de" ? "Display" : "Display", lang === "de" ? "Selbstreinigung" : "Self clean", "UV"].map((l, i) => ({ entity: "demo", label: l, on: i === 1, avail: true }));
    m.consumables = [{ label: "Filter", pct: 70, text: "70 %", level: "ok" }];
  } else if (type === "purifier") {
    m.profile = "fan"; m.programs = []; m.actions = {}; m.source = "ext"; m.platformLabel = "DEMO";
    const on = pickSel("power", "on") !== "off";
    const pct = parseFloat(pickSel("setpoint", 40));
    const pre = pickSel("hmode", "auto");
    const pl = { auto: "Auto", sleep: lang === "de" ? "Schlafen" : "Sleep", turbo: "Turbo" };
    m.purifier = true; m.aq = "mod"; m.color = "#ffd60a"; m.fanPct = on ? pct : 0; m.running = false; m.status = on ? "run" : "off"; m.progress = null; m.remaining = null; m.end = null;
    m.ringPct = 18 / 75 * 100; m.ringLabel = "PM2.5";
    m.statusText = on ? `${pl[pre]} · PM2.5 18 · ${T.aq_mod}` : T.hv_off;
    m.info = [{ label: "PM2.5", value: "18 µg/m³", big: true }, { label: T.aq, value: T.aq_mod }, { label: T.speed, value: `${pct} %` }];
    m.power = { entity: "demo", on, svcDomain: "fan" };
    m.controls.setpoint = { entity: "demo", kind: "stepper", label: T.speed, avail: true, value: String(pct), min: 0, max: 100, step: 10, unit: "%" };
    m.controls.hmode = { entity: "demo", kind: "segment", label: T.preset, avail: true, value: pre, options: ["auto", "sleep", "turbo"], optionLabels: ["auto", "sleep", "turbo"].map((k) => pl[k]) };
    m.display = { entity: "demo", on: true, avail: true };
    m.options = [lang === "de" ? "Kindersicherung" : "Child lock", lang === "de" ? "Tastenton" : "Panel sound"].map((l, i) => ({ entity: "demo", label: l, on: i === 1, avail: true }));
    m.consumables = [{ label: "Filter", pct: 64, text: "64 %", level: "ok" }];
  } else if (type === "humidifier") {
    m.profile = "humidifier"; m.programs = []; m.actions = {}; m.source = "ext"; m.platformLabel = "DEMO";
    const on = pickSel("power", "on") !== "off";
    const tgt = parseFloat(pickSel("setpoint", 55));
    const mode = pickSel("hmode", "auto");
    m.humidMode = on ? "humid" : "off"; m.color = "#5ac8fa"; m.running = false; m.status = on ? "run" : "off"; m.progress = null; m.remaining = null; m.end = null;
    m.waterPct = 64; m.ringPct = 41; m.ringLabel = T.humidity;
    const ml = { auto: "Auto", manual: lang === "de" ? "Manuell" : "Manual", sleep: lang === "de" ? "Schlafen" : "Sleep" };
    m.statusText = on ? `${T.hu_humid} · ${ml[mode]} · 41 → ${tgt} %` : T.hv_off;
    m.info = [{ label: T.humidity, value: "41 %", big: true }, { label: T.target_hum, value: `${tgt} %` }, { label: T.temperature, value: "21,4 °C" }];
    m.power = { entity: "demo", on, svcDomain: "humidifier" };
    m.controls.setpoint = { entity: "demo", kind: "stepper", label: T.target_hum, avail: true, value: String(tgt), min: 30, max: 90, step: 5, unit: "%" };
    m.controls.hmode = { entity: "demo", kind: "segment", label: T.mode, avail: true, value: mode, options: ["auto", "manual", "sleep"], optionLabels: ["auto", "manual", "sleep"].map((k) => ml[k]) };
    m.controls.mist = { entity: "demo", kind: "segment", label: lang === "de" ? "Nebelstufe" : "Mist level", avail: true, value: pickSel("mist", "2"), options: ["1", "2", "3", "4"], optionLabels: ["1", "2", "3", "4"] };
    m.display = { entity: "demo", on: true, avail: true };
    m.options = [lang === "de" ? "Tastenton" : "Panel sound", lang === "de" ? "Kindersicherung" : "Child lock", lang === "de" ? "Ambiente-Licht" : "Ambient light"].map((l, i) => ({ entity: "demo", label: l, on: i === 0, avail: true }));
    m.consumables = [{ label: T.water_tank, pct: 64, text: "64 %", level: "ok" }, { label: "Filter", pct: 82, text: "82 %", level: "ok" }];
  }
  if (["aircon", "humidifier", "purifier"].includes(type) && cfg?.graph !== false) {
    const G = (k, now, target) => { const K = GRAPH_KINDS.find((x) => x.k === k); return { k, label: T[`g_${k}`], unit: K.unit, color: K.color, eid: "demo", now, target: target != null ? { eid: "demo", now: target } : null }; };
    m.graph = type === "aircon" ? [G("temp", 25.5, m.temp?.target), G("hum", 48)]
      : type === "humidifier" ? [G("hum", 41, parseFloat(m.controls.setpoint?.value)), G("temp", 21.4)]
      : [G("pm25", 18), G("hum", 46)];
  }
  if (!m.program && m.programs.length) m.program = m.programs[0];
  return m;
}

/* ------------------------------------------------------------------ */
/* Icons & Animationen                                                 */
/* ------------------------------------------------------------------ */
const ICON = {
  oven: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 8h18"/><rect x="7" y="11" width="10" height="7" rx="1.5"/>',
  dishwasher: '<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M4 7h16"/><path d="M12 11.5c-1.2 1.6-2 2.7-2 3.6a2 2 0 0 0 4 0c0-.9-.8-2-2-3.6z"/>',
  washer: '<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M4 6.5h16"/><circle cx="12" cy="14" r="4.5"/>',
  dryer: '<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M4 6.5h16"/><circle cx="12" cy="14" r="4.5"/><path d="M10 13.5c1-1 3 1 4 0"/>',
  coffee: '<path d="M5 9h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V9z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 3c0 1 1 1 1 2s-1 1-1 2M12 3c0 1 1 1 1 2s-1 1-1 2"/>',
  fridge: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M5 10h14M8.5 6v1.5M8.5 13v3"/>',
  hob: '<rect x="3" y="5" width="18" height="14" rx="2.5"/><circle cx="8.5" cy="12" r="2.5"/><circle cx="15.5" cy="12" r="2.5"/>',
  hood: '<path d="M9 3h6v6l5 6H4l5-6z"/><path d="M7 18h10"/>',
  drawer: '<rect x="3" y="6" width="18" height="12" rx="2.5"/><path d="M9 10h6"/>',
  generic: '<rect x="4" y="3" width="16" height="18" rx="3"/><circle cx="12" cy="12" r="3"/>',
  robot: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M9 5.5h6"/>',
  cookit: '<path d="M5 10h14l-1.5 9a2 2 0 0 1-2 1.7h-7a2 2 0 0 1-2-1.7z"/><path d="M8 10V6a4 4 0 0 1 8 0v4"/><path d="M12 13v4"/>',
  micro: '<rect x="3" y="5" width="18" height="14" rx="2"/><rect x="6" y="8" width="9" height="8" rx="1"/><path d="M18 9v1M18 13v1"/>',
  steam: '<path d="M8 20c0-2 2-2 2-4s-2-2-2-4 2-2 2-4M14 20c0-2 2-2 2-4s-2-2-2-4 2-2 2-4"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
  alarm: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2M5 3L2 6M19 3l3 3"/>',
  leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14z"/><path d="M5 19l7-7"/>',
  moon: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  half: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M4 12h16"/><path d="M6 16h12" opacity=".5"/>',
  flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3 0-3-1-5 1-8.5z"/>',
  shield: '<path d="M12 3l7 3v5c0 5-3.5 8.5-7 10-3.5-1.5-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/>',
  snow: '<path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9"/>',
  star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  cups: '<path d="M3 9h7v5a3.5 3.5 0 0 1-7 0z"/><path d="M13 9h7v5a3.5 3.5 0 0 1-7 0z"/>',
  euro: '<path d="M17 6.5A7 7 0 1 0 17 17.5"/><path d="M4 10.5h9M4 13.5h9"/>',
  camera: '<path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="12.5" r="3.5"/>',
  bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z"/>',
  power: '<path d="M12 3v9"/><path d="M6.3 6.3a8 8 0 1 0 11.4 0"/>',
  pause: '<path d="M9 5v14M15 5v14"/>', play: '<path d="M7 4.5v15l12-7.5z" fill="currentColor"/>',
  stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', chev: '<path d="M6 9l6 6 6-6"/>',
  minus: '<path d="M6 12h12"/>', plus: '<path d="M12 6v12M6 12h12"/>', check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>', expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  bean: '<ellipse cx="12" cy="12" rx="5.5" ry="8" transform="rotate(30 12 12)" fill="currentColor" stroke="none"/>',
  home: '<path d="M4 11l8-7 8 7v9H4z"/>', route: '<circle cx="6" cy="18" r="2.5"/><circle cx="18" cy="6" r="2.5"/><path d="M8 16.5 16 7.5"/>', gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>', info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', tune: '<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>', cloud: '<path d="M7 18a4 4 0 0 1-.5-8A6 6 0 0 1 18 9a4.5 4.5 0 0 1-1 9z"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>', refresh: '<path d="M20 11a8 8 0 1 0-2.3 5.7"/><path d="M20 4v7h-7"/>', drop: '<path d="M12 3c-3.5 4.5-6 7.6-6 10.5a6 6 0 0 0 12 0C18 10.6 15.5 7.5 12 3z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>', door: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="15" cy="12" r="1"/>',
  turn: '<path d="M4 12a8 8 0 0 1 14-5.3M20 12a8 8 0 0 1-14 5.3"/><path d="M18 3v4h-4M6 21v-4h4"/>',
  play: '<path d="M8 5v14l11-7z" fill="currentColor" stroke="none"/>',
  flag: '<path d="M5 21V4"/><path d="M5 4h12l-2.5 4L17 12H5"/>',
  clockstart: '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 1.5"/><path d="M4 4l3 2M20 4l-3 2"/>',
  rec: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5" fill="currentColor" stroke="none"/>',
  alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.01"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  camoff: '<path d="M3 8a2 2 0 0 1 2-2h2l1.5-2h7L17 6h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 3l18 18"/>',
};
const ic = (name, size = 20, sw = 1.8) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[name] || ICON.generic}</svg>`;

// ---------- Symbol-Auswahl (Klima, Sauger …): kompakte Icon-Leisten statt Text ----------
const SEG_GLYPH = {
  automode: '<path d="M19 12a7 7 0 1 1-2.05-4.95"/><path d="M19 4v4h-4"/><path d="M9.5 15l2.5-6 2.5 6M10.3 13h3.4"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
  zigzag: '<path d="M4 6h16M20 6v4H4v4h16v4H4"/>',
  layers: '<path d="M12 4l8 4-8 4-8-4z"/><path d="M4 12l8 4 8-4M4 16l8 4 8-4"/>',
  swingv: '<path d="M4 6h16"/><path d="M8 9l-2 6M12 9v6M16 9l2 6"/><path d="M12 17v4M10 19l2 2 2-2"/>',
  swingh: '<path d="M4 6h16"/><path d="M8 9v6M12 9v6M16 9v6"/><path d="M3 19h18M5.5 17l-2.5 2 2.5 2M18.5 17l2.5 2-2.5 2"/>',
};
const gl = (name, size = 20, sw = 1.8) => SEG_GLYPH[name] ? `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SEG_GLYPH[name]}</svg>` : ic(name, size, sw);
// Stufe: Symbol + Balken (n von total)
function stageSvg(glyph, n, total, mode) {
  const g = `<g transform="translate(-1 1) scale(.9)">${ICON[glyph] || SEG_GLYPH[glyph] || ""}</g>`;
  let extra = "";
  if (mode === "off") extra = '<path d="M1 21L17 4" stroke-width="2"/>';
  else if (mode === "auto") extra = '<text x="26" y="20" font-size="13" font-weight="800" fill="currentColor" stroke="none" text-anchor="middle" font-family="system-ui,sans-serif">A</text>';
  else for (let i = 0; i < total; i++) { const h = 5 + (total > 1 ? i * (15 / (total - 1)) : 15); extra += `<rect x="${23 + i * 5}" y="${22 - h}" width="3.4" height="${h}" rx="1.2" fill="currentColor" stroke="none" opacity="${i < n ? 1 : 0.25}"/>`; }
  const w = mode ? 33 : 23 + total * 5;
  return `<svg width="${Math.round(w * 1.1)}" height="26" viewBox="0 0 ${w} 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${g}${extra}</svg>`;
}
// Liefert pro Option ein Symbol – oder null, wenn die Auswahl nicht sinnvoll als Symbole darstellbar ist
function segIcons(k, ctl) {
  const opts = ctl.options || [];
  if (!opts.length || opts.length > 7) return null;
  const txt = (i) => `${opts[i]} ${(ctl.optionLabels || [])[i] || ""}`.toLowerCase();
  const id = `${k} ${ctl.label || ""} ${ctl.svcKey || ""}`.toLowerCase();
  if (/hvac/.test(id)) {
    const M = { off: "power", cool: "snow", heat: "flame", dry: "drop", fan_only: "fan", heat_cool: "automode", auto: "automode" };
    const r = opts.map((o) => M[o] ? gl(M[o], 20, 2) : null);
    return r.every(Boolean) ? r : null;
  }
  if (/fan|lüfter|lufter|suction|saug(kraft|stufe|leistung)|water|wasser|feucht|wetness|humid|intensit/.test(id) && !/mode|modus|route|temp/.test(id.replace(/fan_mode/, ""))) {
    const glyph = /water|wasser|feucht|wetness|humid/.test(id) ? "drop" : "fan";
    const kind = opts.map((o, i) => /(^| )(off|aus)( |$)/.test(txt(i)) ? "off" : /auto|smart|intelligent/.test(txt(i)) ? "auto" : "stage");
    const stages = kind.filter((x) => x === "stage").length;
    if (!stages || stages > 5) return null;
    let n = 0;
    return opts.map((o, i) => kind[i] === "stage" ? stageSvg(glyph, ++n, stages) : stageSvg(glyph, 0, 0, kind[i]));
  }
  if (/cleaning_mode|reinigungsmodus|clean_mode/.test(id)) {
    const r = opts.map((o, i) => {
      const t = txt(i), sw = /sweep|vacuum|saug/.test(t), mop = /mop|wisch/.test(t);
      if (sw && mop) return /after|nach/.test(t) ? `<span class="icpair">${ic("robot", 16, 2)}<b>›</b>${ic("drop", 16, 2)}</span>` : `<span class="icpair">${ic("robot", 16, 2)}<b>+</b>${ic("drop", 16, 2)}</span>`;
      if (sw) return ic("robot", 20, 2);
      if (mop) return ic("drop", 20, 2);
      return null;
    });
    return r.every(Boolean) ? r : null;
  }
  if (/swing|lamell/.test(id)) {
    const r = opts.map((o, i) => { const t = txt(i); return /(^| )(off|aus|stop)( |$)/.test(t) ? `<span class="icoff">${gl("swingv", 20, 2)}</span>` : /both|beide|3d/.test(t) ? `<span class="icpair">${gl("swingv", 17, 2)}${gl("swingh", 17, 2)}</span>` : /horizont/.test(t) ? gl("swingh", 20, 2) : /vertical|vertikal|on|ein|swing/.test(t) ? gl("swingv", 20, 2) : null; });
    return r.every(Boolean) ? r : null;
  }
  if (/preset|profil/.test(id)) {
    const r = opts.map((o, i) => { const t = txt(i); return /eco|spar/.test(t) ? ic("leaf", 20, 2) : /boost|turbo|power/.test(t) ? ic("bolt", 20, 2) : /sleep|schlaf|night|nacht/.test(t) ? ic("moon", 20, 2) : /away|abwesen/.test(t) ? ic("home2", 20, 2) : /none|keins|kein|normal|aus/.test(t) ? '<span style="font-weight:700">–</span>' : /comfort|komfort/.test(t) ? ic("star", 20, 2) : null; });
    return r.every(Boolean) ? r : null;
  }
  if (/route/.test(id)) {
    const r = opts.map((o, i) => { const t = txt(i); return /quick|schnell|fast/.test(t) ? ic("bolt", 20, 2) : /standard|normal/.test(t) ? gl("zigzag", 20, 2) : /deep|intens|tief|gründlich|grundlich/.test(t) ? gl("layers", 20, 2) : null; });
    return r.every(Boolean) ? r : null;
  }
  return null;
}
Object.assign(ICON, {
  grid: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/>',
  download: '<path d="M12 4v11M7.5 10.5 12 15l4.5-4.5M5 19.5h14"/>',
  image: '<rect x="3.5" y="5" width="17" height="14" rx="2.5"/><circle cx="9" cy="10" r="1.6"/><path d="M20 16l-5-5-8 8"/>',
  slides: '<rect x="7" y="5" width="10" height="14" rx="2"/><path d="M4 8v8M20 8v8"/>',
  fan: '<circle cx="12" cy="12" r="1.6"/><path d="M12 10.4c0-3 1-6.4 4-6.4 2 0 2.6 2 1 3.6L13.4 11M13.6 12c3 0 6.4 1 6.4 4 0 2-2 2.6-3.6 1L13 13.4M12 13.6c0 3-1 6.4-4 6.4-2 0-2.6-2-1-3.6l3.6-3.4M10.4 12c-3 0-6.4-1-6.4-4 0-2 2-2.6 3.6-1L11 10.6"/>',
  display: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
  auto: '<path d="M4 17l4-10 4 10M5.6 13h4.8"/><path d="M15 7h5M17.5 7v10"/>',
  mower: '<path d="M3 17h18"/><path d="M5 17V12a2 2 0 0 1 2-2h7l3 3h2a2 2 0 0 1 2 2v2"/><circle cx="7.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  purifier: '<rect x="6" y="7" width="12" height="15" rx="3"/><circle cx="12" cy="13.5" r="3.2"/><path d="M9 4c1-1 2 1 3 0s2 1 3 0"/><path d="M9 19h6"/>',
  humidifier: '<path d="M7.5 11.5h9V19a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3z"/><path d="M10 11.5V9.5h4v2"/><path d="M10.5 7c-.7-1 .7-1.6 0-2.6M13.5 7c-.7-1 .7-1.6 0-2.6"/><path d="M10 17h4"/>',
  aircon: '<rect x="2" y="5" width="20" height="8" rx="2"/><path d="M6 10h12"/><path d="M7 16c0 1.5-1 1.5-1 3M12 16c0 1.5-1 1.5-1 3M17 16c0 1.5-1 1.5-1 3"/>',
  home2: '<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-5h4v5"/>', target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
  room: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 12h8v8M11 4v5"/>',
});

let _uid = 0;
function animKind(m) {
  if (m.status === "finished") return "done";
  const c = m.program?.canon || "";
  const tail = m.program?.tail || "";
  switch (m.type) {
    case "oven": case "warmingdrawer":
      if (/microwave/.test(c)) return "micro";
      if (/grill/.test(c) && !/hotairgrill/.test(c)) return "grill";
      if (/hotairgrill/.test(c)) return "grill";
      if (/steam|dough|reheat|descale/.test(c)) return "steam";
      if (/topbottom|bottom|intensive|pizza|keepwarm|slowcook|preheat|pyrolysis|warm/.test(c)) return "heat";
      return m.type === "warmingdrawer" ? "heat" : "fan";
    case "dishwasher":
      if (m.phaseKey === "drying" || (!m.phaseKey && (m.progress || 0) > 85)) return "dwdry";
      return "dwwash";
    case "washer": case "washerdryer": {
      const p = m.phaseKey || ((m.progress || 0) < 65 ? "wash" : (m.progress || 0) < 85 ? "rinse" : "spin");
      if (p === "dry" || p === "drying") return "tumble";
      return p === "rinse" || p === "rinsing" ? "rinse" : p === "spin" || p === "spinning" ? "spin" : "wash";
    }
    case "dryer": return "tumble";
    case "coffee": {
      const t = tail || c;
      if (/clean|rins|descal|calc/.test(c)) return "cupsteam";
      if (/hotwater/.test(t)) return "water";
      if (/milkfroth|warmmilk/.test(t)) return "milk";
      if (/lattemacchiato|galao|latte(?!e)|coldbrewmacchiato/.test(t)) return "latte";
      if (/espresso(?!macchiato)|ristretto|doppio/.test(t) && !/macchiato/.test(t)) return "espresso";
      if (/cappuccino|flatwhite|cortado|macchiato|caffelatte|cafeaulait|cafeconleche|melange|koffie|brauner|garoto/.test(t)) return "cappu";
      if (/fav/.test(m.program?.cat || "")) return "cappu";
      return "crema";
    }
    case "fridge": case "freezer": return "cold";
    case "winecooler": return "wine";
    case "microwave": return "micro";
    case "cookprocessor": return "stir";
    case "lawnmower": return m.status === "error" ? "generic" : "mower";
    case "aircon": {
      const cm = m.climateMode;
      return m.status === "off" ? "generic" : cm === "cool" ? "acCool" : cm === "heat" ? "acHeat" : cm === "dry" ? "acDry" : cm === "fan_only" ? "acFan" : cm === "idle" ? "acIdle" : "acFan";
    }
    case "purifier": return ["off", "offline"].includes(m.status) ? "generic" : m.purifier ? "purifier" : "fanbox";
    case "humidifier": return ["off", "offline"].includes(m.status) ? "generic" : m.humidMode === "idle" ? "humIdle" : m.humidMode === "dry" ? "humDry" : "humid";
    case "cleaningrobot": return "robot";
    case "hob": return "hob";
    case "hood": return "hood";
    default: return "generic";
  }
}
// Bohnenstufe -> eigenes Symbol (Größe = Stärke, Plus = kleines +, Doppio/Triple = mehrere Bohnen, Pulver = Löffel)
function beanLabel(o, label, lang) {
  if (label && !/enum_?type|consumer|bean_?amount|beanamount/i.test(label) && label.length < 26) return label;
  const k = canon(o).replace(/^.*(beanamount|bohnenmenge)/, "");
  const plus = (k.match(/plus/g) || []).length;
  const de = { verymild: "Sehr mild", mild: "Mild", normal: "Normal", strong: "Stark", verystrong: "Sehr stark", extrastrong: "Extra stark", doubleshot: "Doppio", tripleshot: "Triple Shot", coffeeground: "Pulver" };
  const en = { verymild: "Very mild", mild: "Mild", normal: "Normal", strong: "Strong", verystrong: "Very strong", extrastrong: "Extra strong", doubleshot: "Double shot", tripleshot: "Triple shot", coffeeground: "Ground coffee" };
  const base = (lang === "de" ? de : en)[k.replace(/plus/g, "")];
  return base ? base + (plus ? " " + "+".repeat(plus) : "") : (label || o);
}
function beanSym(o, i, n, size = 22) {
  const k = canon(o).replace(/^.*(beanamount|bohnenmenge)/, "");
  const plus = (k.match(/plus/g) || []).length;
  const B = (cx, cy, sc) => `<g transform="translate(${cx} ${cy}) scale(${sc}) rotate(30)"><ellipse rx="4.3" ry="6.4"/><path d="M-0.9 5.4 C1.8 1.8 -1.8 -1.8 0.9 -5.4" stroke="var(--hc-bean-line,rgba(0,0,0,.4))" stroke-width="1.3" fill="none" stroke-linecap="round"/></g>`;
  let body;
  if (/ground|pulver|powder/.test(k)) body = `<path d="M3 12.5h12a6 6 0 0 1-12 0z"/><path d="M14.5 13l6.5-6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" fill="none"/><circle cx="6.5" cy="10" r="1.3"/><circle cx="9.5" cy="8.6" r="1.3"/><circle cx="12" cy="10.2" r="1.2"/>`;
  else if (/triple|double|doppio/.test(k)) {
    const x = /triple/.test(k) ? "3" : "2";
    body = `<path d="M3.5 9h12v5.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z"/><path d="M15.5 10.5h1.5a2.2 2.2 0 0 1 0 4.4h-1.8" stroke="currentColor" stroke-width="1.8" fill="none"/><text x="9.5" y="17.2" text-anchor="middle" font-size="7.5" font-weight="800" font-family="system-ui,sans-serif" fill="var(--hc-bean-line,rgba(0,0,0,.55))">${x}×</text><path d="M7 6.5c-.8-1 .8-1.8 0-3M11.5 6.5c-.8-1 .8-1.8 0-3" stroke="currentColor" stroke-width="1.4" fill="none" stroke-linecap="round"/>`;
  } else {
    const lv = { verymild: 1, mild: 1, normal: 2, strong: 3, verystrong: 4, extrastrong: 5 }[k.replace(/plus/g, "")] ?? Math.max(1, Math.min(5, Math.round(1 + 4 * (n > 1 ? i / (n - 1) : 1))));
    const small = k.startsWith("verymild");
    const pos = { 1: [[11, 12.5]], 2: [[7.5, 12.5], [15.5, 12.5]], 3: [[7, 15.5], [16, 15.5], [11.5, 7.5]], 4: [[7, 7.5], [16, 7.5], [7, 16.5], [16, 16.5]], 5: [[6, 7], [17, 7], [11.5, 12], [6, 17], [17, 17]] }[lv];
    const sc = small ? 0.7 : { 1: 1.15, 2: 0.95, 3: 0.75, 4: 0.68, 5: 0.58 }[lv];
    body = pos.map(([x, y]) => B(x, y, sc)).join("");
  }
  const pl = plus ? `<g stroke="currentColor" stroke-width="2" stroke-linecap="round">${Array.from({ length: plus }, (_, j) => `<path d="M${20.5 - j * 5.5} 1.8v5M${18 - j * 5.5} 4.3h5"/>`).join("")}</g>` : "";
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${body}${pl}</svg>`;
}
/* ------------------------------------------------------------------ */
/* Vorschaubilder für Programme (statt Symbolen, im Editor wählbar)    */
/* ------------------------------------------------------------------ */
const PV_C = { esp: "#3a2114", crema: "#b9824d", coffee: "#5e3a22", milk: "#efe4d2", foam: "#fbf6ee", water: "rgba(150,205,255,.55)", warm: "#f4e8d4", choc: "#4a2a1a" };
const DRINKS = [
  [/ristretto/, "esp", [["esp", .5], ["crema", .14]]],
  [/espressomacchiato|macchiatoespresso/, "esp", [["esp", .5], ["foam", .32]]],
  [/espressodoppio|doppio/, "cup", [["esp", .62], ["crema", .14]]],
  [/espresso/, "esp", [["esp", .7], ["crema", .16]]],
  [/lattemacchiato|galao/, "tall", [["milk", .46], ["esp", .18], ["foam", .26]]],
  [/cappuccino|cappu/, "cup", [["esp", .34], ["milk", .26], ["foam", .3]]],
  [/flatwhite/, "cup", [["esp", .42], ["milk", .44], ["foam", .06]]],
  [/cortado|cafecortado/, "glass", [["esp", .42], ["milk", .34]]],
  [/caffelatte|cafeaulait|milchkaffee|milkcoffee|koffieverkeerd/, "mug", [["coffee", .4], ["milk", .44], ["foam", .1]]],
  [/cafeconleche/, "glass", [["coffee", .45], ["milk", .42]]],
  [/wienermelange|kaapi/, "cup", [["coffee", .46], ["foam", .42]]],
  [/kleinerbrauner|garoto/, "esp", [["esp", .5], ["milk", .3]]],
  [/grosserbrauner|verlaengerterbraun/, "cup", [["esp", .5], ["milk", .32]]],
  [/caffegrande|xlcoffee|grande/, "big", [["coffee", .8], ["crema", .1]]],
  [/redeye|blackeye|deadeye|americano|verlaengerter/, "mug", [["coffee", .84], ["crema", .05]]],
  [/hotwater|heisseswasser|water/, "glass", [["water", .8]]],
  [/milkfroth|milchschaum|froth/, "glass", [["milk", .3], ["foam", .58]]],
  [/warmmilk|warmemilch|milk/, "glass", [["warm", .8]]],
  [/chocolate|kakao|cocoa/, "mug", [["choc", .7], ["foam", .18]]],
  [/coffee|kaffee|crema/, "cup", [["coffee", .74], ["crema", .12]]],
];
function drinkSvg(key, id) {
  const k = canon(key);
  const d = DRINKS.find(([re]) => re.test(k)) || [null, "cup", [["esp", .34], ["milk", .26], ["foam", .3]]];
  const [, vessel, layers] = d;
  // Gefäß: Innenform (für Füllung), Außenkontur, Henkel, Untertasse
  const V = {
    esp: { x: 28, y: 42, w: 24, h: 18, r: 7, handle: true, saucer: 18 },
    cup: { x: 21, y: 34, w: 34, h: 26, r: 11, handle: true, saucer: 24 },
    big: { x: 18, y: 28, w: 40, h: 32, r: 13, handle: true, saucer: 27 },
    mug: { x: 22, y: 26, w: 32, h: 36, r: 5, handle: true, saucer: 0 },
    tall: { x: 29, y: 12, w: 22, h: 52, r: 3, handle: false, saucer: 0, glass: true, taper: 3 },
    glass: { x: 24, y: 26, w: 32, h: 36, r: 4, handle: false, saucer: 0, glass: true, taper: 3 },
  }[vessel];
  const { x, y, w, h, r } = V;
  const t = V.taper || 0;
  const shape = V.glass
    ? `M${x} ${y} H${x + w} L${x + w - t} ${y + h - r} Q${x + w - t} ${y + h} ${x + w - t - r} ${y + h} H${x + t + r} Q${x + t} ${y + h} ${x + t} ${y + h - r} Z`
    : `M${x} ${y} H${x + w} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} Z`;
  let cy = y + h; let fill = "";
  for (const [c, f] of layers) { const lh = h * f; cy -= lh; fill += `<rect x="${x - 2}" y="${cy.toFixed(1)}" width="${w + 4}" height="${(lh + 0.6).toFixed(1)}" fill="${PV_C[c]}"/>`; }
  const top = layers[layers.length - 1][0];
  if (["foam", "crema", "milk"].includes(top)) fill += `<path d="M${x} ${cy.toFixed(1)} q${w / 4} -2.5 ${w / 2} 0 t${w / 2} 0" fill="${PV_C[top]}"/>`;
  const stroke = "rgba(255,255,255,.7)";
  const body = V.glass ? "rgba(255,255,255,.07)" : "#f4f1ec";
  const handle = V.handle ? `<path d="M${x + w} ${y + 5} h4 a${h * .28} ${h * .28} 0 0 1 0 ${h * .56} h-4" fill="none" stroke="${stroke}" stroke-width="3.2"/>` : "";
  const saucer = V.saucer ? `<ellipse cx="${x + w / 2}" cy="${y + h + 2}" rx="${V.saucer}" ry="4" fill="#e3ddd4"/><ellipse cx="${x + w / 2}" cy="${y + h + 1}" rx="${V.saucer - 6}" ry="2.2" fill="#cfc8bd"/>` : "";
  const hot = !/cold|eis|ice/.test(k);
  const steam = hot ? `<g fill="none" stroke="rgba(255,255,255,.45)" stroke-width="1.8" stroke-linecap="round"><path d="M${x + w * .35} ${y - 4} c-3 -4 3 -6 0 -10"/><path d="M${x + w * .62} ${y - 6} c-3 -4 3 -6 0 -10"/></g>` : "";
  // Porzellan: Tasse außen weiß, Inhalt nur am oberen Rand sichtbar -> Draufsicht-Andeutung; Glas: Schichten sichtbar
  const inner = `<defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><path d="${shape}" fill="rgba(255,255,255,.08)"/><g clip-path="url(#${id})">${fill}</g><path d="${shape}" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"/><path d="M${x + 4} ${y + 5} v${h - 14}" stroke="rgba(255,255,255,.4)" stroke-width="2" stroke-linecap="round"/>`;
  return `${saucer}${handle}${inner}${steam}`;
}
// Backofen-Heizart wie im Gerätedisplay: Garraum mit Heizelementen
function ovenModeSvg(key) {
  const k = canon(key);
  const hot = "#ff6a3d";
  const box = `<rect x="12" y="12" width="56" height="56" rx="8" fill="rgba(0,0,0,.25)" stroke="rgba(255,255,255,.55)" stroke-width="2.4"/>`;
  const topH = `<path d="M20 21h40" stroke="${hot}" stroke-width="3" stroke-linecap="round"/>`;
  const botH = `<path d="M20 59h40" stroke="${hot}" stroke-width="3" stroke-linecap="round"/>`;
  const grill = (w) => `<path d="M${w > 14 ? 20 : 28} 21 l4 4 4 -4 4 4 4 -4 4 4 4 -4${w > 14 ? " 4 4 4 -4 4 4 4 -4 4 4 4 -4" : ""}" fill="none" stroke="${hot}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fan = `<circle cx="40" cy="40" r="9" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2"/><path d="M40 33c3 0 4 3 2 5l-2 2-2-2c-2-2-1-5 2-5zM47 40c0 3-3 4-5 2l-2-2 2-2c2-2 5-1 5 2zM40 47c-3 0-4-3-2-5l2-2 2 2c2 2 1 5-2 5zM33 40c0-3 3-4 5-2l2 2-2 2c-2 2-5 1-5-2z" fill="rgba(255,255,255,.85)"/>`;
  const ring = `<circle cx="40" cy="40" r="13" fill="none" stroke="${hot}" stroke-width="2.4" stroke-dasharray="4 3"/>`;
  const waves = `<g fill="none" stroke="#b3a6ff" stroke-width="2.4" stroke-linecap="round"><path d="M26 30c4-4 8 4 12 0s8 4 12 0 8 4 12 0"/><path d="M26 40c4-4 8 4 12 0s8 4 12 0 8 4 12 0"/><path d="M26 50c4-4 8 4 12 0s8 4 12 0 8 4 12 0"/></g>`;
  const steam = `<g fill="rgba(160,210,255,.85)"><path d="M30 34c-2.5 3.2-4 5-4 6.6a4 4 0 0 0 8 0c0-1.6-1.5-3.4-4-6.6z"/><path d="M44 28c-2.5 3.2-4 5-4 6.6a4 4 0 0 0 8 0c0-1.6-1.5-3.4-4-6.6z"/><path d="M50 42c-2.5 3.2-4 5-4 6.6a4 4 0 0 0 8 0c0-1.6-1.5-3.4-4-6.6z"/></g>`;
  const warmP = `<path d="M24 52h32M28 46h24" stroke="${hot}" stroke-width="2.4" stroke-linecap="round" opacity=".8"/>`;
  let inner;
  if (/microwave/.test(k)) inner = waves;
  else if (/steam|dampf|regenerat|reheat|dough|sousvide/.test(k)) inner = steam + (/combi|hotair/.test(k) ? fan : "");
  else if (/hotairgrill|umluftgrill|airgrill/.test(k)) inner = grill(16) + fan;
  else if (/grillsmall|kleinflaeche|grillsmallarea/.test(k)) inner = grill(10);
  else if (/grill/.test(k)) inner = grill(16);
  else if (/pizza/.test(k)) inner = fan + ring + botH;
  else if (/eco|gentle|hotairgentle/.test(k)) inner = fan + ring + `<path d="M58 54c-6 0-9-4-9-8 6 0 9 3 9 8z" fill="#7cc35a"/>`;
  else if (/hotair|umluft|3d|4d|convection|circulat/.test(k)) inner = fan + ring;
  else if (/intensive|intensiv/.test(k)) inner = topH + botH + fan;
  else if (/topbottom|oberunter|conventional|toptbottom/.test(k)) inner = topH + botH;
  else if (/bottom|unterhitze/.test(k)) inner = botH;
  else if (/keepwarm|warm|plate|cups|tassen|teller/.test(k)) inner = warmP;
  else if (/defrost|auftau/.test(k)) inner = fan + `<path d="M40 30v20M31.3 35l17.4 10M31.3 45l17.4-10" stroke="#9ad7ff" stroke-width="2.2" stroke-linecap="round"/>`;
  else if (/slow|nieder|lowtemp/.test(k)) inner = topH.replace(/stroke-width="3"/, 'stroke-width="2" opacity=".6"') + botH.replace(/stroke-width="3"/, 'stroke-width="2" opacity=".6"') + `<circle cx="40" cy="40" r="9" fill="none" stroke="rgba(255,255,255,.7)" stroke-width="2"/><path d="M40 35v5l3 2" stroke="rgba(255,255,255,.8)" stroke-width="2" stroke-linecap="round" fill="none"/>`;
  else if (/pyroly|clean|reinig|descal|entkalk|dry|trockn/.test(k)) inner = `<path d="M40 26l2.5 6.5 6.5 2.5-6.5 2.5-2.5 6.5-2.5-6.5-6.5-2.5 6.5-2.5z" fill="#ffd36e"/><path d="M52 44l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#ffd36e"/>`;
  else if (/preheat|vorheiz/.test(k)) inner = topH + botH + `<path d="M40 50V30m-6 6 6-6 6 6" stroke="${hot}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  else inner = topH + botH;
  return box + inner;
}
// Gerichte nach Stichwort (deutsch + englische Programmschlüssel)
function dishVariant(name, kk) {
  if (name === "poultry") return /whole|ganz|unstuffed|stuffed|gefüllt|gefuellt|halved|crown|poulard|wholepoultry/.test(kk) && !/breast|brust|leg|keule|thigh|fillet|filet|portion|part|drumstick/.test(kk) ? "poultry_whole" : "poultry_pieces";
  if (name === "fries") return /rösti|roesti|hash ?brown/.test(kk) ? "hashbrowns" : "fries";
  if (name === "potatoes") return /sweet|süß|suess/.test(kk) ? "sweetpotatoes" : "potatoes";
  if (name === "grains") return /polenta/.test(kk) ? "polenta" : /couscous|hirse|millet|bulgur/.test(kk) ? "couscous" : /spelt|dinkel|barley|graupen|wheat|weizen|grain/.test(kk) ? "grains" : /pasta|nudel|spaghetti/.test(kk) ? "pasta" : "rice";
  return name;
}
function dishSvg(key, opts) {
  const k = norm(key).replace(/[_\s]+/g, " ");
  const K = canon(key);
  const plate = `<ellipse cx="40" cy="52" rx="30" ry="10" fill="#e9e4dc"/><ellipse cx="40" cy="50" rx="22" ry="6.5" fill="#d8d1c6"/>`;
  const tray = `<rect x="10" y="50" width="60" height="9" rx="3" fill="#6d737c"/><rect x="10" y="48" width="60" height="4" rx="2" fill="#8a9099"/>`;
  const dish = `<rect x="14" y="40" width="52" height="20" rx="6" fill="#d97a3a"/><rect x="14" y="40" width="52" height="5" rx="2.5" fill="#e8955a"/>`;
  const bowl = (fill, top) => `<path d="M16 40h48a24 18 0 0 1-48 0z" fill="#e9e4dc"/><path d="M16 40h48a24 18 0 0 1-48 0z" fill="none" stroke="#cfc8bd" stroke-width="1.2"/><ellipse cx="40" cy="40" rx="24" ry="6" fill="${fill}"/>${top || ""}`;
  const R = [
    ["popcorn", /popcorn/, () => bowl("#f6e2a8", `<g fill="#fbf3dc" stroke="#e6c873" stroke-width=".8">${[[28, 34], [36, 30], [44, 32], [52, 35], [32, 39], [40, 37], [48, 39], [40, 28]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/>`).join("")}</g>`)],
    ["cup", /(^|[^a-z])cup($|[^a-z])|tasse|reheatsmallamounts|kleine mengen|kleinemengen/, () => `<path d="M24 26h28v20a12 12 0 0 1-12 12h-4a12 12 0 0 1-12-12z" fill="#e9e4dc"/><path d="M52 31h4a6 6 0 0 1 0 12h-4" fill="none" stroke="#e9e4dc" stroke-width="3.4"/><ellipse cx="38" cy="26" rx="14" ry="3.5" fill="#c98a45"/><path d="M32 20c-2-3 2-5 0-8M42 20c-2-3 2-5 0-8" stroke="rgba(255,255,255,.6)" stroke-width="2" fill="none" stroke-linecap="round"/>`],
    ["odourfilter", /odourfilter|geruchsfilter/, () => `<rect x="14" y="16" width="52" height="46" rx="8" fill="rgba(0,0,0,.25)" stroke="rgba(255,255,255,.55)" stroke-width="2.4"/><g fill="none" stroke="#9ad7ff" stroke-width="2.6" stroke-linecap="round"><path d="M24 32c6-6 12 6 18 0s12 6 16 0"/><path d="M24 44c6-6 12 6 18 0s12 6 16 0"/></g><path d="M56 22l1.4 3.6 3.6 1.4-3.6 1.4-1.4 3.6-1.4-3.6-3.6-1.4 3.6-1.4z" fill="#ffd36e"/>`],
    ["reheat", /reheat|regenerier|aufwärm|aufwaerm|plated|tellergericht|mahlzeit|bake ?savoury|bakesavoury|bake ?sweet|bakesweet/, () => `${plate}<ellipse cx="32" cy="45" rx="9" ry="5" fill="#f6eedc"/><ellipse cx="48" cy="44" rx="10" ry="6" fill="#a64b33"/><circle cx="40" cy="49" r="3" fill="#5b9a3a"/><circle cx="45" cy="50" r="2.4" fill="#f08a2a"/><path d="M34 32c-2-3 2-5 0-8M44 32c-2-3 2-5 0-8" stroke="rgba(255,255,255,.55)" stroke-width="2" fill="none" stroke-linecap="round"/>`],
    ["pizza", /pizza|flammkuchen|tarte ?flamb/, () => `<circle cx="40" cy="42" r="25" fill="#e2a24f"/><circle cx="40" cy="42" r="21" fill="#d2452f"/><g fill="#f6e2a8"><circle cx="33" cy="35" r="4"/><circle cx="47" cy="38" r="3.5"/><circle cx="38" cy="49" r="4"/><circle cx="50" cy="49" r="3"/></g><g fill="#3d6b2e"><circle cx="42" cy="31" r="1.8"/><circle cx="31" cy="46" r="1.8"/></g>`],
    ["pretzel", /brezel|pretzel/, () => `<path d="M40 52c-14 0-22-8-22-17 0-7 5-12 11-12 9 0 11 10 11 18 0-8 2-18 11-18 6 0 11 5 11 12 0 9-8 17-22 17z" fill="none" stroke="#b5642a" stroke-width="7" stroke-linejoin="round"/><path d="M30 50l20-18M50 50L30 32" stroke="#b5642a" stroke-width="6.5" stroke-linecap="round"/><g fill="#fff">${[[24, 32], [34, 24], [50, 24], [58, 34], [40, 52], [28, 45], [53, 46]].map(([x, y]) => `<rect x="${x}" y="${y}" width="2" height="2" rx=".5"/>`).join("")}</g>`],
    ["puffpastry", /croissant|blätterteig|blaetterteig|puff ?pastry|volauvent|vol au vent|pastete|danish|plunder|choux|windbeutel|baklava|teilchen/, () => `<path d="M14 46c4-16 18-24 26-24s22 8 26 24c-6-2-10-1-12 2-3-8-8-11-14-11s-11 3-14 11c-2-3-6-4-12-2z" fill="#d4913e"/><path d="M28 26c3 6 3 14 1 22M40 22v26M52 26c-3 6-3 14-1 22" stroke="#a8652a" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M20 40c6-10 14-14 20-14" stroke="#f0c27a" stroke-width="2" fill="none" stroke-linecap="round" opacity=".7"/>`],
    ["stollen", /stollen|strudel/, () => `${tray}<path d="M14 48c0-12 12-18 26-18s26 6 26 18z" fill="#d79a4c"/><path d="M18 40c6-8 16-10 22-10s16 2 22 10c-6-3-14-4-22-4s-16 1-22 4z" fill="#fbf7f0"/><g fill="#fbf7f0">${[[24, 44], [32, 41], [46, 42], [56, 45]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join("")}</g>`],
    ["filledpastry", /börek|boerek|empanada|pierogi|teigtasche|potatopocket|potato pocket|calzone|maultasche/, () => `${plate}<path d="M18 46a22 18 0 0 1 44 0z" fill="#e0a659"/><path d="M18 46h44" stroke="#b5732e" stroke-width="3" stroke-linecap="round"/><g stroke="#b5732e" stroke-width="2" stroke-linecap="round">${[22, 28, 34, 40, 46, 52, 58].map((x) => `<path d="M${x} 46v3"/>`).join("")}</g>`],
    ["meringue", /meringue|baiser|pavlova/, () => `${plate}<path d="M24 46c0-8 6-10 8-16 2 6 8 6 8 12 2-6 8-8 8-14 4 6 8 10 8 18z" fill="#fbf8f2" stroke="#e6ddcf" stroke-width="1.2"/><g fill="#d6334a"><circle cx="36" cy="34" r="3"/><circle cx="46" cy="36" r="2.6"/></g><circle cx="42" cy="30" r="2.4" fill="#5a3a8a"/>`],
    ["cookies", /makrone|macaron|macaroon|plätzchen|plaetzchen|keks|cookie|biscuit|spritzgebäck|spritzgebaeck|pipedcookie|piped cookie|gebäck|gebaeck|mooncake|mondkuchen/, () => `${tray}<g fill="#d8a25a"><circle cx="24" cy="42" r="8"/><circle cx="44" cy="40" r="8"/><circle cx="60" cy="43" r="6"/></g><g fill="#5a3418"><circle cx="22" cy="40" r="1.4"/><circle cx="27" cy="44" r="1.4"/><circle cx="42" cy="38" r="1.4"/><circle cx="46" cy="43" r="1.4"/></g>`],
    ["souffle", /soufflé|souffle|ramekin|förmchen|foermchen/, () => `<path d="M24 40h32l-2 18H26z" fill="#fbf8f2"/><path d="M26 44h28M26 50h28" stroke="#e1d8c8" stroke-width="1.6"/><path d="M22 40c0-10 8-16 18-16s18 6 18 16z" fill="#e8b65a"/><path d="M28 34c4-4 8-6 12-6" stroke="#f6d28a" stroke-width="2.4" fill="none" stroke-linecap="round"/>`],
    ["scones", /scone|yorkshire/, () => `${tray}<g>${[[24, 40], [44, 38], [60, 42]].map(([x, y], i) => `<path d="M${x - 9} ${y + 8}c0-10 3-14 9-14s9 4 9 14z" fill="${i === 1 ? "#d79a4c" : "#cf8f45"}"/><path d="M${x - 9} ${y + 1}h18" stroke="#f3dcae" stroke-width="2"/>`).join("")}</g>`],
    ["muffins", /muffin|cupcake|smallcake|small cake|törtchen|toertchen/, () => `<path d="M26 44h28l-4 18H30z" fill="#c98a45"/><path d="M28 44h4l1 18M36 44l.5 18M44 44l-.5 18M50 44l-1 18" stroke="#a86a2e" stroke-width="1.4"/><path d="M24 44c0-12 8-16 16-16s16 4 16 16z" fill="#6b3f22"/><circle cx="34" cy="36" r="1.8" fill="#f6e2a8"/><circle cx="44" cy="34" r="1.8" fill="#f6e2a8"/>`],
    ["fruittart", /jam ?tart|fruit ?tart|obst|flan|tortenboden|shortcrust|mürbeteig|muerbeteig|blindbake|blind bake|cheesecake|käsekuchen|kaesekuchen/, () => `<ellipse cx="40" cy="48" rx="28" ry="12" fill="#d39a52"/><ellipse cx="40" cy="45" rx="23" ry="9" fill="#f3d48a"/><g fill="#d6334a">${[[30, 44], [38, 41], [46, 43], [52, 47], [35, 48], [44, 49]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join("")}</g><g fill="#3d4f9a"><circle cx="42" cy="45" r="2.2"/><circle cx="31" cy="49" r="2"/></g>`],
    ["crumble", /crumble|streusel/, () => `${dish}<path d="M18 42c4-3 8 1 12-1s8 2 12-1 8 3 12 0 6 1 8 2v4H18z" fill="#c0632f"/><g fill="#e7b46a">${[[22, 42], [28, 40], [35, 43], [41, 40], [48, 42], [55, 40], [60, 43]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join("")}</g>`],
    ["fish", /fisch|fish|lachs|salmon|forelle|oyster|auster|squid|tintenfisch|calamari|garnel|shrimp|scampi/, () => `${plate}<path d="M18 42c8-10 26-10 36 0-10 10-28 10-36 0z" fill="#e2875a"/><path d="M54 42l10-7v14z" fill="#e2875a"/><circle cx="25" cy="40" r="1.6" fill="#2a3a46"/><path d="M34 37c2 3 2 7 0 10M42 37c2 3 2 7 0 10" stroke="#c46a40" stroke-width="1.6" fill="none"/>`],
    ["meatballs", /meatball|frikadell|hackbraten|meatloaf|minced|hackfleisch|köttbullar|kofta/, () => `${plate}<g fill="#8a4a2a">${[[30, 44], [42, 42], [52, 45], [36, 37], [47, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g><g fill="#b56a42">${[[28, 42], [40, 40], [50, 43], [34, 35], [45, 34]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join("")}</g>`],
    ["poultry", /hähnchen|haehnchen|huhn|chicken|geflügel|gefluegel|poultry|nugget|goujon|ente|duck|gans|goose|pute|turkey|truthahn|poulard|wachtel/, (kk) => /whole|ganz|unstuffed|stuffed|gefüllt|gefuellt|halved|crown|poulard|wholepoultry/.test(kk) && !/breast|brust|leg|keule|thigh|fillet|filet|portion|part|drumstick/.test(kk)
      ? `${plate}<ellipse cx="40" cy="40" rx="20" ry="13" fill="#c9762f"/><ellipse cx="40" cy="37" rx="15" ry="8" fill="#dc8a3e"/><path d="M22 44l-6 6M58 44l6 6" stroke="#c9762f" stroke-width="6" stroke-linecap="round"/><circle cx="15" cy="51" r="3" fill="#f1e6d2"/><circle cx="65" cy="51" r="3" fill="#f1e6d2"/><path d="M30 34c6-4 14-4 20 0" stroke="#f0b06a" stroke-width="2" fill="none" stroke-linecap="round"/><g fill="#5b8a3a"><circle cx="40" cy="27" r="2"/><circle cx="44" cy="28" r="1.6"/></g>`
      : `${plate}<path d="M24 46c-4-12 6-20 18-18 12 2 16 12 12 20z" fill="#c9762f"/><path d="M50 30l8-8" stroke="#f1e6d2" stroke-width="4" stroke-linecap="round"/><circle cx="59" cy="21" r="3" fill="#f1e6d2"/><path d="M30 38c4-4 10-5 16-3" stroke="#e9a35a" stroke-width="2" fill="none" stroke-linecap="round"/>`],
    ["ham", /schinken|(^|[^a-z])ham($|[^a-z])|christmasham|gammon|kassler|smoked|geräuchert|geraeuchert/, () => `${plate}<path d="M20 44c0-12 10-18 20-18s20 6 20 18z" fill="#d46a5c"/><path d="M24 40c4-8 10-10 16-10" stroke="#f1b2a4" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M58 30l6-6" stroke="#f1e6d2" stroke-width="5" stroke-linecap="round"/><circle cx="65" cy="23" r="3.4" fill="#f1e6d2"/><path d="M30 36l4 6M38 33l4 6M46 34l4 6" stroke="#a84436" stroke-width="1.4"/>`],
    ["skewers", /skewer|spieß|spiess|schaschlik/, () => `${plate}<path d="M14 54L66 28" stroke="#c9b38a" stroke-width="2.4" stroke-linecap="round"/>${[[24, 49, "#8a3f2a"], [32, 45, "#5b9a3a"], [40, 41, "#a64b33"], [48, 37, "#e05a3a"], [56, 33, "#8a3f2a"]].map(([x, y, c]) => `<rect x="${x - 4}" y="${y - 4}" width="8" height="8" rx="2" fill="${c}" transform="rotate(-27 ${x} ${y})"/>`).join("")}`],
    ["stew", /gulasch|goulash|stew|eintopf|ragout|ossobuco|schmor|pot ?roast|potroast|in sauce|insauce|sauce|roulade|roulade/, () => `<path d="M14 36h52v14a12 12 0 0 1-12 12H26a12 12 0 0 1-12-12z" fill="#4a4f57"/><path d="M10 38h6M64 38h6" stroke="#4a4f57" stroke-width="4" stroke-linecap="round"/><ellipse cx="40" cy="36" rx="26" ry="6" fill="#9a3a22"/><g fill="#6a2412">${[[30, 35], [42, 34], [50, 37]].map(([x, y]) => `<rect x="${x - 3}" y="${y - 3}" width="7" height="6" rx="2"/>`).join("")}</g><circle cx="36" cy="38" r="2" fill="#f08a2a"/><path d="M30 28c-2-3 2-5 0-8M40 28c-2-3 2-5 0-8M50 28c-2-3 2-5 0-8" stroke="rgba(255,255,255,.5)" stroke-width="2" fill="none" stroke-linecap="round"/>`],
    ["breadrolls", /brötchen|broetchen|semmel|bread ?rolls|rolls|baguette|bakeditems|baked items|backwaren|sweet ?bread ?roll/, () => `${tray}<g fill="#c98a45"><ellipse cx="24" cy="42" rx="10" ry="8"/><ellipse cx="44" cy="40" rx="10" ry="9"/><ellipse cx="60" cy="43" rx="8" ry="7"/></g><g stroke="#8a5a2a" stroke-width="1.6" stroke-linecap="round"><path d="M20 40l6-3M40 38l8-3"/></g>`],
    ["bread", /brot|bread(?!ed)|zopf|plaited|flatbread|fladen|ciabatta|(?<!meat)loaf|toast/, () => `${tray}<path d="M14 48c0-14 10-20 26-20s26 6 26 20z" fill="#c07a3a"/><g stroke="#e9b77a" stroke-width="2.2" stroke-linecap="round"><path d="M26 36l6 6M38 33l6 7M50 35l5 6"/></g>`],
    ["quiche", /quiche|savoury ?cake|herzhaft.*kuchen|wähe|waehe|(^| )tart($| )|^tart|tarte|pie/, () => `<ellipse cx="40" cy="48" rx="28" ry="12" fill="#d39a52"/><ellipse cx="40" cy="45" rx="23" ry="9" fill="#f0c95a"/><g fill="#5b8a3a"><circle cx="32" cy="44" r="2"/><circle cx="46" cy="46" r="2"/></g><circle cx="40" cy="42" r="2" fill="#c0632f"/>`],
    ["cake", /kuchen|torte|cake|gugelhupf|bundt|biskuit|sponge|swiss ?roll|biskuitrolle|victoria|savarin|rührkuchen|ruehrkuchen|marmor|leavened|yeast|hefe|fruit ?cake/, () => `${plate}<path d="M22 46V32l36-6v20z" fill="#f2d39a"/><path d="M22 32l36-6v5l-36 6z" fill="#fbf3e2"/><path d="M22 40l36-6" stroke="#c46b5a" stroke-width="2.6"/><circle cx="46" cy="26" r="3" fill="#d6334a"/>`],
    ["gratin", /auflauf|gratin|lasagne|cannelloni|moussaka|überbacken|ueberbacken|casserole/, () => `${dish}<path d="M18 42c4-4 8 2 12-1s8 2 12-1 8 3 12 0 6 1 8 2v4H18z" fill="#f2c24f"/><g fill="#c0632f"><circle cx="26" cy="44" r="1.8"/><circle cx="40" cy="43" r="1.8"/><circle cx="54" cy="44" r="1.8"/></g>`],
    ["fries", /pommes|fries|chips|wedges|rösti|roesti|hash ?brown|kroket|croquette/, (kk) => /rösti|roesti|hash ?brown/.test(kk)
      ? `${plate}<g fill="#e6a943">${[[30, 44], [48, 44], [39, 38]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="10" ry="6"/>`).join("")}</g><g stroke="#b5762a" stroke-width="1.2">${[[26, 43], [44, 43], [36, 37]].map(([x, y]) => `<path d="M${x} ${y}h8M${x + 1} ${y + 2}h6"/>`).join("")}</g>`
      : `${tray}<g fill="#f0c24f" stroke="#c99a2e" stroke-width="1"><rect x="18" y="32" width="6" height="18" rx="2" transform="rotate(-12 21 41)"/><rect x="28" y="30" width="6" height="20" rx="2" transform="rotate(8 31 40)"/><rect x="38" y="31" width="6" height="19" rx="2" transform="rotate(-6 41 40)"/><rect x="48" y="32" width="6" height="18" rx="2" transform="rotate(10 51 41)"/><rect x="57" y="34" width="6" height="16" rx="2" transform="rotate(-8 60 42)"/></g>`],
    ["potatoes", /kartoffel|potato|süßkartoffel|suesskartoffel/, (kk) => `${plate}<g>${[[30, 43], [48, 42], [39, 36]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="8" fill="${/sweet|süß|suess/.test(kk) ? "#d9733a" : "#c9a06a"}"/><path d="M${x - 5} ${y - 2}h0M${x + 3} ${y + 2}h0" stroke="#8a6a3a" stroke-width="2" stroke-linecap="round"/>`).join("")}</g>`],
    ["meat", /lamm|lamb|kalb|veal|rehrücken|rehruecken|rehkeule|hirsch|venison|wild|boar|kaninchen|rabbit|hase|rind|beef|schwein|pork|fleisch|meat|steak|filet|fillet|sirloin|tenderloin|roast|braten|joint|loin|shoulder|schulter|haxe|knuckle|belly|bauch|ribs|rippe|rump|topside|schnitzel|escalope|chop|karree|bacon|neck|nacken|lende|keule|leg/, () => `${plate}<ellipse cx="40" cy="40" rx="20" ry="13" fill="#8a3f2a"/><ellipse cx="40" cy="38" rx="16" ry="9" fill="#a64b33"/><path d="M28 36c6-4 18-4 24 0" stroke="#e7a07a" stroke-width="2" fill="none"/><path d="M58 30l7-6" stroke="#f1e6d2" stroke-width="4" stroke-linecap="round"/><g fill="#5b8a3a"><path d="M32 30l6 3-6 1z"/></g>`],
    ["grains", /reis|rice|risotto|pasta|nudel|spaghetti|knödel|knoedel|dumpling|couscous|hirse|millet|polenta|graupen|barley|dinkel|spelt|weizen|wheat|bulgur|quinoa|getreide|grain/, (kk) => bowl(/polenta/.test(kk) ? "#f2c94f" : /couscous|hirse|millet|bulgur/.test(kk) ? "#e9cf8a" : /spelt|dinkel|barley|graupen|wheat|weizen|grain/.test(kk) ? "#d8c08a" : "#f6eedc", `<g stroke="${/polenta/.test(kk) ? "#d9a92c" : "#d7c7a3"}" stroke-width="1.4" stroke-linecap="round"><path d="M28 39l4-1.5M36 37.5l4 1.5M44 38.5l4-1.5M32 42l4-1M42 42l4-1"/></g>`)],
    ["vegetables", /gemüse|gemuese|vegetable|veggie|paprika|pepper|zucchini|aubergine|eggplant|pumpkin|kürbis|kuerbis|ratatouille|spinach|spinat|mushroom|pilz|brokkoli|broccoli/, () => `${tray}<path d="M22 46l18-20 4 4-18 20z" fill="#f08a2a"/><path d="M40 26l4-6M42 28l6-4" stroke="#5b9a3a" stroke-width="2.4" stroke-linecap="round"/><circle cx="52" cy="38" r="8" fill="#5b9a3a"/><circle cx="58" cy="34" r="6" fill="#6fb04a"/><path d="M54 46v4" stroke="#3d6b2e" stroke-width="3"/><circle cx="32" cy="46" r="4" fill="#d6334a"/>`],
    ["cheese", /käse|kaese|cheese|camembert|raclette/, () => `${plate}<path d="M18 46V36l40-10v20z" fill="#f2c94f"/><path d="M18 36l40-10 4 2-40 10z" fill="#f8dc7a"/><g fill="#d9a92c"><circle cx="28" cy="41" r="2.4"/><circle cx="40" cy="38" r="3"/><circle cx="50" cy="40" r="2"/></g>`],
    ["egg", /(^|[^a-z])ei($|[^a-z])|egg|omelett/, () => `${plate}<ellipse cx="40" cy="44" rx="15" ry="9" fill="#fbf6ee"/><circle cx="40" cy="43" r="5.5" fill="#f2b632"/>`],
    ["dessert", /dessert|crème|creme|pudding|brûlée|brulee/, () => `<ellipse cx="40" cy="54" rx="22" ry="6" fill="#e9e4dc"/><path d="M24 40h32l-3 14H27z" fill="#fbf6ee"/><ellipse cx="40" cy="40" rx="16" ry="4" fill="#d9a04f"/>`],
    ["defrost", /defrost|auftau/, () => `${plate}<path d="M40 22v28M27.9 29l24.2 14M27.9 43l24.2-14" stroke="#9ad7ff" stroke-width="3" stroke-linecap="round"/>`],
  ];
  for (const [name, re, fn] of R) {
    if (re.test(k) || re.test(K)) { if (opts?.keyOnly) return dishVariant(name, `${k} ${K}`); return fn(`${k} ${K}`); }
  }
  if (opts?.keyOnly) return "dish";
  return plate + `<path d="M20 48a20 20 0 0 1 40 0z" fill="#c9ced6"/><circle cx="40" cy="26" r="3" fill="#c9ced6"/><path d="M26 42a14 14 0 0 1 8-8" stroke="#eef1f4" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
}
// Spül-/Wasch-/Trocknerprogramme: Symbol + Temperatur
function careSvg(type, key, label, color) {
  const k = canon(key) + " " + norm(label || "");
  const tm = String(label || "").match(/(\d{2})\s*(?:°|grad)/i) || k.match(/(?:^|[^0-9])(20|30|40|45|50|55|60|65|70|90)(?:[^0-9]|$)/);
  const temp = tm ? tm[1] : null;
  const s = `stroke="${color}" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  const f = `fill="${color}"`;
  let g;
  if (/eco|spar/.test(k)) g = `<path d="M54 24C30 22 22 36 26 56c18 2 30-10 28-32z" ${f} opacity=".9"/><path d="M28 54c6-10 12-16 22-24" stroke="rgba(0,0,0,.35)" stroke-width="2.4" fill="none" stroke-linecap="round"/>`;
  else if (/auto/.test(k)) g = `<circle cx="40" cy="40" r="18" ${s}/><path d="M32 48l8-18 8 18M35 42h10" ${s}/>`;
  else if (/intensiv|intensive|power|pot|topf/.test(k)) g = `<path d="M22 34h36v14a10 10 0 0 1-10 10H32a10 10 0 0 1-10-10z" ${s}/><path d="M18 34h44M30 28h20" ${s}/><path d="M32 22c-2-3 2-4 0-7M40 22c-2-3 2-4 0-7M48 22c-2-3 2-4 0-7" ${s} stroke-width="2"/>`;
  else if (/glas|glass/.test(k)) g = `<path d="M30 20h20c0 12-4 18-10 18S30 32 30 20zM40 38v16M32 56h16" ${s}/>`;
  else if (/schnell|quick|speed|kurz|express|minute|15min|30min|60min|rapid/.test(k)) g = `<circle cx="40" cy="42" r="16" ${s}/><path d="M40 32v10l7 4M34 20h12" ${s}/><path d="M60 26l-6 8h6l-6 8" ${s} stroke-width="2.2"/>`;
  else if (/silence|leise|night|nacht|quiet/.test(k)) g = `<path d="M52 46A16 16 0 1 1 36 26a12 12 0 0 0 16 20z" ${s}/>`;
  else if (/vorspül|vorspuel|prerinse|spülen|spuelen|rinse/.test(k)) g = `<path d="M30 24c-5 7-8 11-8 15a8 8 0 0 0 16 0c0-4-3-8-8-15zM50 34c-5 7-8 11-8 15a8 8 0 0 0 16 0c0-4-3-8-8-15z" ${s}/>`;
  else if (/pflege|care|clean|reinig|hygien|trommel|drum|selbst|machine/.test(k)) g = `<circle cx="40" cy="42" r="16" ${s}/><circle cx="40" cy="42" r="8" ${s}/><path d="M56 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" ${f}/>`;
  else if (/wolle|wool|hand/.test(k)) g = `<circle cx="40" cy="42" r="16" ${s}/><path d="M28 34c8 2 16 8 20 18M26 44c8 0 16 4 20 12M34 27c6 4 12 10 14 18" ${s} stroke-width="2"/>`;
  else if (/fein|delicat|seide|silk|gardin|curtain/.test(k)) g = `<path d="M24 56c12-4 24-18 28-34-14 4-26 16-28 34zM30 48l12-12" ${s}/>`;
  else if (/sport|fitness|outdoor|jacke|jacket|imprägn/.test(k)) g = `<path d="M18 50l6-14 10 2 6 8h18v6H18z" ${s}/><path d="M28 36l2-8" ${s}/>`;
  else if (/jeans|dunkel|dark|denim/.test(k)) g = `<path d="M28 18h24l2 40h-9l-5-26-5 26h-9z" ${s}/><path d="M28 24h24" ${s}/>`;
  else if (/hemd|shirt|bluse|business/.test(k)) g = `<path d="M32 18l8 6 8-6 10 6-4 8-4-2v28H30V30l-4 2-4-8z" ${s}/><path d="M40 24v34" ${s} stroke-width="1.6"/>`;
  else if (/handtuch|towel|bett|bed|duvet|daunen|down|kissen|pillow/.test(k)) g = `<rect x="20" y="24" width="40" height="10" rx="3" ${s}/><rect x="20" y="36" width="40" height="10" rx="3" ${s}/><rect x="20" y="48" width="40" height="10" rx="3" ${s}/>`;
  else if (/baby|allergie|allergy|sensitiv/.test(k)) g = `<path d="M40 56s-16-9-16-20a9 9 0 0 1 16-5 9 9 0 0 1 16 5c0 11-16 20-16 20z" ${s}/>`;
  else if (/schleuder|spin|abpump|drain/.test(k)) g = `<circle cx="40" cy="42" r="16" ${s}/><path d="M40 30a12 12 0 1 1-12 12" ${s}/><path d="M28 36v6h6" ${s}/>`;
  else if (/trock|dry|bügel|buegel|iron|schrank|cupboard/.test(k)) g = `<path d="M18 50c0-12 10-18 24-18h12l8 18z" ${s}/><path d="M28 50h34" ${s}/><path d="M32 22c-2-3 2-4 0-7M40 22c-2-3 2-4 0-7" ${s} stroke-width="2"/>`;
  else if (/mix|bunt|baumwoll|cotton|koch|synthet|pflegeleicht|easy/.test(k)) g = `<path d="M30 18l-12 8 5 9 5-3v26h24V32l5 3 5-9-12-8c-2 4-6 6-10 6s-8-2-10-6z" ${s}/>`;
  else if (type === "dishwasher") g = `<rect x="20" y="20" width="40" height="40" rx="6" ${s}/><path d="M28 34h24M30 34a10 10 0 0 0 20 0" ${s}/>`;
  else g = `<circle cx="40" cy="42" r="17" ${s}/><circle cx="40" cy="42" r="10" ${s} stroke-width="1.8"/><path d="M22 20h36" ${s}/>`;
  const badge = temp ? `<g><rect x="44" y="52" width="30" height="18" rx="9" fill="${color}"/><text x="59" y="65" text-anchor="middle" font-size="11" font-weight="800" font-family="system-ui,sans-serif" fill="#141414">${temp}°</text></g>` : "";
  return g + badge;
}
// Dateiname (ohne Endung) für eigene Bilder: eine Datei pro Motivgruppe
const COFFEE_ALIAS = { espressodoppio: "doppio", xlcoffee: "caffexl", coffee: "caffecrema" };
function motifKey(m, p) {
  const key = `${p.tail || p.canon} ${p.label || ""}`;
  if (m.type === "coffee") { if (p.cat === "clean") return null; const ct = String(p.tail || "").toLowerCase().replace(/[^a-z0-9]/g, ""), ca = COFFEE_ALIAS[ct] || ct; if (PHOTO_KEYS.has(ca)) return ca; const kd = drinkKind(canon(key)); return DRINK_FILE[kd] || kd; }
  if (["oven", "microwave", "warmingdrawer", "cookprocessor"].includes(m.type)) {
    if (p.cat === "dish" || p.cat === "world") return dishSvg(key, { keyOnly: true });
    return p.tail || p.canon;
  }
  return p.tail || p.canon;
}
const PROG_GROUPS = {
  coffee: [["espresso", "Espresso", "Espresso", /^(espresso|ristretto|doppio)$/], ["milk", "Mit Milch", "With milk", /^(cappuccino|lattemacchiato|milkcoffee|flatwhite|espressomacchiato|caffelatte|cafeaulait|cafeconleche|cafecortado|cortado|galao|garoto|grosserbrauner|kleinerbrauner|verlaengerterbraun|koffieverkeerd|wienermelange|kaapi)$/], ["coffee", "Kaffee", "Coffee", /^(caffecrema|caffexl|caffegrande|americano|verlaengerter|slowbrew|redeye|blackeye|deadeye)$/], ["cold", "Kalt", "Cold", /^(coldbrew|coldbrewmacchiato)$/], ["more", "Milch & Wasser", "Milk & water", /^(milkfroth|warmmilk|hotwater|chocolate)$/]],
  dish: [["meat", "Fleisch", "Meat", /^(meat|ham|meatballs|skewers|stew)$/], ["poultry", "Geflügel", "Poultry", /^poultry/], ["fish", "Fisch", "Fish", /^fish$/], ["bread", "Brot", "Bread", /^(bread|breadrolls|pretzel)$/], ["sweet", "Kuchen & Gebäck", "Cakes & pastry", /^(puffpastry|stollen|cake|muffins|fruittart|scones|cookies|meringue|crumble)$/], ["savory", "Pizza & Herzhaftes", "Pizza & savoury", /^(pizza|quiche|filledpastry|souffle|gratin)$/], ["side", "Beilagen", "Sides", /^(potatoes|sweetpotatoes|fries|hashbrowns|rice|couscous|grains|polenta)$/], ["veg", "Gemüse & Käse", "Veg & cheese", /^(vegetables|cheese)$/], ["reheat", "Aufwärmen", "Reheat", /^reheat$/]],
  mode: [["air", "Heißluft", "Hot air", /hot.?air|circulat|4d|heissluft|umluft|eco/], ["topb", "Ober-/Unterhitze", "Top/bottom", /top|bottom|conventional|ober|unter/], ["grill", "Grill", "Grill", /grill|broil/], ["steam", "Dampf", "Steam", /steam|dampf|sous|vapor|humid/], ["micro", "Mikrowelle", "Microwave", /micro/]],
};
function progGroups(m, list, lang) {
  const de = lang === "de";
  const isOven = ["oven", "microwave", "warmingdrawer", "cookprocessor"].includes(m.type);
  const defs = m.type === "coffee" ? PROG_GROUPS.coffee : isOven && list.some((p) => p.cat === "dish" || p.cat === "world") ? PROG_GROUPS.dish : isOven ? PROG_GROUPS.mode : null;
  const other = { id: "other", label: de ? "Weitere" : "More", items: [] };
  if (!defs) return [{ ...other, items: list }];
  const out = defs.map(([id, lde, len]) => ({ id, label: de ? lde : len, items: [] }));
  for (const p of list) {
    const k = defs === PROG_GROUPS.mode ? canon(`${p.tail || p.canon} ${p.label}`) : (motifKey(m, p) || "");
    const i = defs.findIndex((d) => d[3].test(k));
    (i >= 0 ? out[i] : other).items.push(p);
  }
  return [...out, other].filter((g) => g.items.length);
}
/* ------------------------------------------------------------------ */
/* Optionales Foto-Paket für alle Gerichte (liegt im Repo unter dishes/) */
/* ------------------------------------------------------------------ */
const DISH_PHOTO_URL = "https://cdn.jsdelivr.net/gh/IngoPodolak/home-connect-card@main/dishes";
const DISH_PHOTO_KEYS = new Set(["bakeditems", "bakedpotatoes", "bakesavouryfreshcookedingredients", "bakesweetfresh", "baklava", "basmatirice", "beefroulade", "belly", "biscuits", "boerek", "boiledpotatoes", "boiledpotatoeswskin", "bonelesslegoflambmedium", "bonelesslegofvenison", "bonelessporkneckjoint", "bonlessrolledshoulder", "bread", "breadedescalopes", "breadrolls", "breadrollsbaguette", "breastofvealstuffed", "brownrice", "cakedrydefrost", "cakesintins", "cakesonbakingtray", "cannelloni", "chickenbreastfillet", "chickendrumsticks", "chickengoujonsnuggets", "chickenlegswithvegetables", "chickenparts", "chinesecheesecake", "chips", "chipsfrozen", "chouxpastry", "ciabatta", "couscous", "croissantsdough", "croquettes", "danishpastry", "defrostcakesmoist", "defrostfishfillet", "defrostfishwhole", "defrostmeat", "defrostmultigrainbread", "defrostpoultryportions", "defrostspinach", "defrostwhitebread", "defrostwholemealbread", "defrostwholepoultry", "duckbreast", "empanada", "filletofbeefmedium", "filletofpork", "fishfilletbreaded", "fishfilletgratinated", "fishfilletstew", "fishfingers", "fishwholestew", "flantart", "flatbread", "freshsweetbreadrolls", "fruitcrumble", "fruittartorcheesecakewithpastrybase", "gammonjoint", "goosebreast", "gooselegs", "goulash", "gratinatebreadslices", "grillbread", "grilledeggplantslices", "grilledpumpkinwedges", "grilledvegetables", "halvedchicken", "hashbrowns", "jamtarts", "jointofporkwithcracklingegshoulder", "jointofvealmarbled", "knuckleofpork", "knuckleofveal", "lambkarree", "lasagneflat", "lasagneflatfrozen", "lasagnehigh", "leavenedcake", "legoflambonthebonewelldone", "loinjoint", "longgrainrice", "macaroons", "meatballs", "meatloafmadefromfreshmincedmeat", "meringue", "millet", "minipizzas", "mooncake", "muffins", "multigrainryebreadwithyeastinaloaftin", "mushroombaconroll", "ovencheese", "ovencheesebreaded", "partcookedbreadrolls", "partcookedbreadrollsfrozen", "pastadumplingspotatoesrice", "pavlova", "pearlbarley", "pierogi", "pipedcookies", "pizza", "pizzabaguettefrozen", "pizzachilled", "pizzafreshthinbaseinpizzatray", "pizzafrozen", "pizzathincrust1slice", "polenta", "porkribsjoint", "porkroast", "potatogratinrawingredients4cmdeep", "potatopocketsfilled", "potatowedges", "potroastedbeef", "poulardunstuffed", "pretzelsdough", "puffpastry", "quichetart", "reheatplatedmeal", "reheatvegetables", "richfruitcake", "risotto", "roastbeefmedium", "roastfreshoyster", "roasthalvedpotatoes", "roastjoint", "roastporkchoponthebone", "roastporkloin", "roastskewers", "roastsquid", "roastwholefish", "rolledporkjoint", "rolledturkeyjoint", "saddleofveal", "saddleofvenisononthebone", "salmonfillet", "savarinplaitedloaf", "savourycakesquiche", "scones", "shortcrustpastrydishes", "shortcrustpastryflanbase", "shortcrustpastrywithmoisttopping", "shoulderonthebone", "simplespongecake", "sirloinmedium", "slicesofmeatinsauceegschnitzelstew", "smallcakes", "smokedporkbonedrolledfry", "smokedporkonthebone", "softwheatwhole", "soufflesinindividualmolds", "spongecakewithdrytopping", "spongecakewithmoisttopping", "spongeflanbase", "spongefruitflan", "squidringsbreaded", "stewwithmeat", "stewwithvegetables", "strudelfrozen", "stuffedchicken", "stuffedpepper", "sweetstrudel", "swissroll", "tart", "tarteflambee", "tenderloinmedium", "topsideandtoprump", "turkeybreast", "turkeycrownbritishstyle", "turkeythigh", "unripespeltgraincoarseground", "unstuffedchicken", "unstuffedduck", "unstuffedgoose", "vealossobuco", "vegetablesaugratin", "vegetablesfresh", "vegetablesfrozen", "victoriaspongecake", "volauvents", "wheatbreadmultigrainwheatbreadinaloaftin", "whitebread", "whitebreadinaloaftin", "wholebakedpotatoes", "wholemealbreadonbakingtray", "wholerabbit", "wholeroastsweetpotatoes", "wildboarroast", "yeastcakewithdrytopping", "yeastcakewithmoisttopping", "yeastleavenedbundtcake", "yeaststollen", "yorkshirepudding"]);
const DISH_PHOTO_ALIAS = {"bonelesslegoflambwelldone": "bonelesslegoflambmedium", "bonelesslegofroevenison": "bonelesslegofvenison", "freshbreadrolls": "breadrolls", "partcookedbreadrollsorbaguette": "partcookedbreadrolls", "partcookedrollsorbaguettefrozen": "partcookedbreadrollsfrozen", "breadrollsfrozen": "partcookedbreadrollsfrozen", "defrostbreadrolls": "partcookedbreadrollsfrozen", "bakedfrenchfriesfresh": "chips", "freshlasagne": "lasagneflat", "chilledlasagne": "lasagneflat", "lasagnefrozen": "lasagneflatfrozen", "pizzafreshonbakingtray": "pizza", "pizzawiththickbaseonepizza": "pizza", "pizzawiththinbaseonepizza": "pizzafreshthinbaseinpizzatray", "pizzathickcrust1slicefrozen": "pizzafrozen", "whitebreadonabakingtray": "whitebread", "jointofveallean": "jointofvealmarbled", "roastbeefenglish": "roastbeefmedium", "sirloinrare": "sirloinmedium", "porkchopfryonthebone": "roastporkchoponthebone", "wholechicken": "unstuffedchicken", "stuffedduck": "unstuffedduck", "goosestuffed": "unstuffedgoose", "slowroastjoint": "roastjoint", "parboiledrice": "longgrainrice", "cakesindeeptins": "cakesintins", "cakesinshallowtins": "spongeflanbase", "fatlessspongecake": "simplespongecake", "blindbakepastrybase": "shortcrustpastryflanbase", "scandinavianchristmasham": "gammonjoint", "norwegianchristmasbelly": "belly", "reheatsmallamounts": "reheatplatedmeal", "wheatbreadmultigrainwheatbreadonbakingtray": "wheatbreadmultigrainwheatbreadinaloaftin", "unstuffedsmallturkey": "turkeycrownbritishstyle", "chickenbreastfilletgrill": "chickenbreastfillet", "stuffedvegetables": "stuffedpepper"};
const DISH_PHOTO_BASE = {"cup": "cup", "microwavepopcornsavoury": "popcorn", "microwavepopcornsweet": "popcorn", "odourfilter": "odourfilter"};
const DISH_PHOTO_MB = 10;
function dishSlug(p) {
  let k = canon(p.tail || p.canon);
  const i = k.search(/individualizer|dish(automatic|recommendation)/);
  if (i < 0) return null;
  k = k.slice(i).replace(/^(individualizer)?(dish)?(automatic|recommendation)(conv)?(microwave)?(steam)?(meatprobe|bakingsensor|browningdetection)?/, "").replace(/(on2levels|2levels|gb)$/, "");
  return k || null;
}
// Varianten, die sich ein Foto teilen, bekommen ein Abzeichen (Garstufe, tiefgekühlt, 2 Ebenen …)
const DISH_VARIANT = {
  bonelesslegoflambmedium: ["d2"], bonelesslegoflambwelldone: ["d3"], roastbeefmedium: ["d2"], roastbeefenglish: ["d1"],
  sirloinmedium: ["d2"], sirloinrare: ["d1"], filletofbeefmedium: ["d2"], tenderloinmedium: ["d2"], legoflambonthebonewelldone: ["d3"],
  jointofveallean: ["t", "mager", "lean"], jointofvealmarbled: ["t", "marmoriert", "marbled"],
  bonelesslegofroevenison: ["t", "Reh", "roe deer"], bonelesslegofvenison: ["t", "Hirsch", "venison"],
  freshbreadrolls: ["t", "frisch", "fresh"], partcookedbreadrolls: ["t", "vorgebacken", "part-baked"], partcookedbreadrollsorbaguette: ["t", "vorgebacken", "part-baked"],
  pizzawiththickbaseonepizza: ["t", "dicker Boden", "thick base"], pizzawiththinbaseonepizza: ["t", "dünner Boden", "thin base"], pizzafreshonbakingtray: ["t", "Blech", "tray"],
  pizzathincrust1slice: ["t", "1 Stück", "1 slice"], pizzathickcrust1slicefrozen: ["t", "1 Stück", "1 slice"],
  freshlasagne: ["t", "frisch", "fresh"], chilledlasagne: ["t", "gekühlt", "chilled"], pizzachilled: ["t", "gekühlt", "chilled"],
  whitebreadonabakingtray: ["t", "Blech", "tray"], whitebreadinaloaftin: ["t", "Kastenform", "loaf tin"], wheatbreadmultigrainwheatbreadonbakingtray: ["t", "Blech", "tray"], wheatbreadmultigrainwheatbreadinaloaftin: ["t", "Kastenform", "loaf tin"],
  goosestuffed: ["t", "gefüllt", "stuffed"], stuffedduck: ["t", "gefüllt", "stuffed"], unstuffedgoose: ["t", "ungefüllt", "unstuffed"], unstuffedduck: ["t", "ungefüllt", "unstuffed"],
  wholechicken: ["t", "ganz", "whole"], unstuffedsmallturkey: ["t", "klein", "small"], slowroastjoint: ["t", "Niedertemp.", "slow"],
  parboiledrice: ["t", "Parboiled", "parboiled"], cakesindeeptins: ["t", "hohe Form", "deep tin"], cakesinshallowtins: ["t", "flache Form", "shallow tin"],
  fatlessspongecake: ["t", "fettfrei", "fat-free"], blindbakepastrybase: ["t", "blind", "blind bake"], scandinavianchristmasham: ["t", "Skandinavisch", "Scandinavian"],
  norwegianchristmasbelly: ["t", "Norwegisch", "Norwegian"], reheatsmallamounts: ["t", "kleine Menge", "small amount"], chickenbreastfilletgrill: ["t", "Grill", "grill"],
  stuffedvegetables: ["t", "Gemüse", "vegetables"], bakedfrenchfriesfresh: ["t", "frisch", "fresh"], porkchopfryonthebone: ["t", "Kotelett", "chop"],
};
const DishPack = {
  state: "off", want: false, urls: {}, done: 0, total: 0, subs: new Set(), _t: 0, _hass: null, _listed: false,
  // Aktiv, wenn diese Karte es will – oder irgendeine Karte es eingeschaltet hat / Fotos schon in HA liegen (Pop-up-Karten erben es)
  on(c) { return c?.dish_photos === true || (c?.dish_photos !== false && (this.want || this.pref() === "yes" || Object.keys(this.urls).length > 0)); },
  pref() { try { return localStorage.getItem("hc-dishpack"); } catch (e) { return null; } },
  setPref(v) { try { if (v == null) localStorage.removeItem("hc-dishpack"); else localStorage.setItem("hc-dishpack", v); } catch (e) { /* */ } },
  notify(force) { const now = Date.now(); if (!force && now - this._t < 400) return; this._t = now; this.subs.forEach((f) => { try { f(); } catch (e) { /* */ } }); },
  // Bereits in Home Assistant gespeicherte Fotos finden (gelten für alle Geräte und Nutzer)
  async init(hass) {
    if (hass) this._hass = hass;
    if (this._listed || !this._hass) return;
    this._listed = true; this.state = "checking";
    try {
      const items = await this._hass.callWS({ type: "image/list" });
      for (const it of items || []) { const mt = /^hc-dish-([a-z0-9]+)\.jpg$/.exec(it.name || ""); if (mt && DISH_PHOTO_KEYS.has(mt[1])) this.urls[mt[1]] = `/api/image/serve/${it.id}/original`; }
    } catch (e) { /* */ }
    const n = Object.keys(this.urls).length;
    this.state = n >= DISH_PHOTO_KEYS.size ? "ready" : n ? "partial" : "off";
    if (this.state === "partial" && this.pref() === "yes" && this._hass.user?.is_admin) this.load();
    this.notify(true);
  },
  url(p) {
    let k = dishSlug(p); if (!k) return null;
    if (DISH_PHOTO_BASE[k]) return PHOTO_KEYS.has(DISH_PHOTO_BASE[k]) ? `${photoBase()}/${DISH_PHOTO_BASE[k]}.jpg${PHOTO_V}` : null;
    k = DISH_PHOTO_ALIAS[k] || k;
    return DISH_PHOTO_KEYS.has(k) ? this.urls[k] || null : null;
  },
  // Einmalig von GitHub laden und in Home Assistant (Bildspeicher) ablegen
  async load() {
    if (this.state === "loading" || !this._hass) return;
    this.setPref("yes");
    const keys = [...DISH_PHOTO_KEYS].filter((k) => !this.urls[k]);
    this.state = "loading"; this.done = DISH_PHOTO_KEYS.size - keys.length; this.total = DISH_PHOTO_KEYS.size; this.notify(true);
    let i = 0, failed = 0;
    const worker = async () => {
      while (i < keys.length) {
        const k = keys[i++];
        try {
          const f = await fetch(`${DISH_PHOTO_URL}/${k}.jpg`, { mode: "cors" });
          if (!f.ok) throw new Error(f.status);
          const fd = new FormData(); fd.append("file", new File([await f.blob()], `hc-dish-${k}.jpg`, { type: "image/jpeg" }));
          const res = await this._hass.fetchWithAuth("/api/image/upload", { method: "POST", body: fd });
          if (!res.ok) throw new Error(res.status);
          const j = await res.json();
          this.urls[k] = `/api/image/serve/${j.id}/original`;
        } catch (e) { failed++; }
        this.done++; this.notify();
      }
    };
    await Promise.all(Array.from({ length: 4 }, worker));
    this.state = failed ? (failed === keys.length ? "error" : "partial") : "ready"; this.notify(true);
  },
};
function dishBadge(p, lang) {
  const raw = dishSlug(p); if (!raw) return "";
  const c = canon(p.tail || p.canon);
  const de = lang === "de";
  const icons = [];
  if (/steam/.test(c)) icons.push("steam");
  if (/microwave/.test(c) && !/^microwave/.test(raw)) icons.push("micro");
  if (/frozen|defrost/.test(raw)) icons.push("snow");
  if (/2levels$/.test(c)) icons.push("layers");
  const v = DISH_VARIANT[raw];
  let txt = "";
  if (v && v[0][0] === "d") { const n = +v[0][1]; txt = `<span class="pdon" title="${de ? ["", "blutig/englisch", "medium", "durch"][n] : ["", "rare", "medium", "well done"][n]}">${[1, 2, 3].map((j) => `<i class="${j <= n ? "on" : ""}"></i>`).join("")}</span>`; }
  else if (v) txt = `<span>${esc(de ? v[1] : v[2])}</span>`;
  else if (/2levels$/.test(c)) txt = `<span>${de ? "2 Ebenen" : "2 levels"}</span>`;
  else if (/gb$/.test(c)) txt = "<span>UK</span>";
  if (!icons.length && !txt) return "";
  return `<span class="pbadge">${icons.map((i) => ic(i, 13, 2.2)).join("")}${txt}</span>`;
}
function previewSvg(m, p, color) {
  const id = `pv${++_uid}`;
  const key = p.tail || p.canon;
  let body = null;
  if (m.type === "coffee") body = p.cat === "clean" ? null : drinkSvg(`${key} ${p.label}`, id);
  else if (["oven", "microwave", "warmingdrawer", "cookprocessor"].includes(m.type)) body = p.cat === "dish" || p.cat === "world" ? dishSvg(`${p.label} ${key}`) : (p.cat === "clean" ? careSvg(m.type, key, p.label, color) : ovenModeSvg(`${key} ${p.label}`));
  else if (["dishwasher", "washer", "dryer", "washerdryer"].includes(m.type)) body = careSvg(m.type, key, p.label, color);
  return body ? `<svg viewBox="0 0 80 80" aria-hidden="true">${body}</svg>` : null;
}
/* ------------------------------------------------------------------ */
/* Gerätedisplay-Ansicht: Draufsicht-Bilder und Herkunft               */
/* ------------------------------------------------------------------ */
const FLAGS = {
  ITA: '<rect width="6" height="18" fill="#009246"/><rect x="6" width="6" height="18" fill="#fff"/><rect x="12" width="6" height="18" fill="#ce2b37"/>',
  FRA: '<rect width="6" height="18" fill="#0055a4"/><rect x="6" width="6" height="18" fill="#fff"/><rect x="12" width="6" height="18" fill="#ef4135"/>',
  AUT: '<rect width="18" height="6" fill="#ed2939"/><rect y="6" width="18" height="6" fill="#fff"/><rect y="12" width="18" height="6" fill="#ed2939"/>',
  NED: '<rect width="18" height="6" fill="#ae1c28"/><rect y="6" width="18" height="6" fill="#fff"/><rect y="12" width="18" height="6" fill="#21468b"/>',
  IND: '<rect width="18" height="6" fill="#ff9933"/><rect y="6" width="18" height="6" fill="#fff"/><rect y="12" width="18" height="6" fill="#138808"/><circle cx="9" cy="9" r="1.8" fill="none" stroke="#000080" stroke-width=".7"/>',
  ESP: '<rect width="18" height="18" fill="#aa151b"/><rect y="4.5" width="18" height="9" fill="#f1bf00"/>',
  POR: '<rect width="18" height="18" fill="#da291c"/><rect width="7" height="18" fill="#046a38"/><circle cx="7" cy="9" r="2.4" fill="#ffe900"/>',
  BRA: '<rect width="18" height="18" fill="#009c3b"/><path d="M9 3 16 9 9 15 2 9z" fill="#ffdf00"/><circle cx="9" cy="9" r="2.8" fill="#002776"/>',
  USA: '<rect width="18" height="18" fill="#fff"/><g fill="#b22234"><rect width="18" height="2"/><rect y="4" width="18" height="2"/><rect y="8" width="18" height="2"/><rect y="12" width="18" height="2"/><rect y="16" width="18" height="2"/></g><rect width="9" height="10" fill="#3c3b6e"/>',
  AUS: '<rect width="18" height="18" fill="#012169"/><g fill="#fff"><circle cx="13" cy="5" r="1"/><circle cx="15" cy="10" r="1"/><circle cx="12" cy="14" r="1"/><circle cx="5" cy="13" r="1.6"/></g>',
};
const ORIGIN = [[/kaapi/, "IND"], [/galao/, "POR"], [/garoto/, "BRA"], [/cafecortado|cortado|cafeconleche/, "ESP"], [/cafeaulait/, "FRA"], [/koffieverkeerd/, "NED"],
  [/wienermelange|kleinerbrauner|grosserbrauner|verlaengerter/, "AUT"], [/americano|redeye|blackeye|deadeye|coldbrew/, "USA"], [/flatwhite/, "AUS"], [/ristretto|espressomacchiato/, "ITA"]];
function flagSvg(code) { return FLAGS[code] ? `<svg class="flag" viewBox="0 0 18 18" aria-hidden="true"><defs><clipPath id="fc${code}"><circle cx="9" cy="9" r="9"/></clipPath></defs><g clip-path="url(#fc${code})">${FLAGS[code]}</g></svg>` : ""; }
function drinkOrigin(key) { const k = canon(key); return (ORIGIN.find(([re]) => re.test(k)) || [])[1] || null; }
function drinkKind(k) {
  return /coldbrew|iced|eis/.test(k) ? "cold" : /hotwater|heisswasser|heisseswasser|water/.test(k) ? "water" : /milkfroth|milchschaum|froth/.test(k) ? "froth"
    : /warmmilk|warmemilch/.test(k) ? "milk" : /lattemacchiato|galao/.test(k) ? "latte" : /cappuccino|cappu/.test(k) ? "cappu" : /flatwhite/.test(k) ? "flat"
    : /espressomacchiato|garoto|kleinerbrauner|cortado/.test(k) ? "macchiato" : /ristretto/.test(k) ? "ristretto" : /espressodoppio|doppio/.test(k) ? "doppio" : /espresso/.test(k) ? "espresso"
    : /caffelatte|cafeaulait|milchkaffee|milkcoffee|koffieverkeerd|cafeconleche|grosserbrauner|wienermelange|kaapi/.test(k) ? "milkcoffee"
    : /caffegrande|xlcoffee|grande|americano|redeye|blackeye|deadeye|verlaengerter|xl/.test(k) ? "xl" : /chocolate|kakao/.test(k) ? "choc" : "crema";
}
const DRINK_FILE = { cappu: "cappuccino", flat: "flatwhite", latte: "lattemacchiato", milk: "warmmilk", froth: "milkfroth", water: "hotwater", cold: "coldbrew", choc: "chocolate", xl: "caffexl", crema: "caffecrema", milkcoffee: "milkcoffee", macchiato: "espressomacchiato" };
// Draufsicht auf das Getränk wie im Gerätedisplay
function drinkTopSvg(key, id) {
  const k = canon(key);
  const g = (gid, stops) => `<radialGradient id="${id}${gid}" cx="50%" cy="50%" r="50%">${stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</radialGradient>`;
  const kind = drinkKind(k);
  const R = { ristretto: 25, espresso: 26, macchiato: 27, doppio: 30, crema: 32, flat: 32, cappu: 33, latte: 32, milk: 32, froth: 32, water: 32, cold: 34, milkcoffee: 36, xl: 36, choc: 34 }[kind];
  const glass = ["latte", "milk", "froth", "water", "cold"].includes(kind);
  const cx = 52, cy = 48, r = R - 4;
  // Henkel unten links wie am Display
  const hx = cx - (R + 6) * 0.7, hy = cy + (R + 6) * 0.7;
  const handle = `<g transform="rotate(45 ${hx} ${hy})"><rect x="${hx - 5}" y="${hy - 11}" width="10" height="22" rx="4" fill="${glass ? "rgba(220,230,235,.55)" : "#2c2c30"}" stroke="${glass ? "rgba(255,255,255,.8)" : "#6c6c72"}" stroke-width="1.4"/></g>`;
  const cup = `<circle cx="${cx + 2}" cy="${cy + 3}" r="${R + 1}" fill="rgba(0,0,0,.45)"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${glass ? "rgba(200,215,220,.18)" : "#26262a"}" stroke="${glass ? "rgba(255,255,255,.85)" : "#9a9aa0"}" stroke-width="${glass ? 2.2 : 2.6}"/>`;
  let defs = "", surf = "";
  const crema = (a, b, c) => { defs += g("c", [["0", a], ["0.62", b], ["1", c]]); return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}c)"/>`; };
  const crescent = `<path d="M${cx - r * .75} ${cy - r * .35} A${r} ${r} 0 0 1 ${cx + r * .55} ${cy - r * .8} A${r * 1.05} ${r * .9} 0 0 0 ${cx - r * .75} ${cy - r * .35}z" fill="#3a1606" opacity=".55"/>`;
  const bubbles = (n, rr, col, op) => Array.from({ length: n }, (_, i) => { const a = i * 2.39996, d = rr * Math.sqrt((i + .5) / n); return `<circle cx="${(cx + Math.cos(a) * d).toFixed(1)}" cy="${(cy + Math.sin(a) * d).toFixed(1)}" r="${(0.6 + (i % 3) * 0.35).toFixed(2)}" fill="${col}" opacity="${op}"/>`; }).join("");
  switch (kind) {
    case "ristretto": case "espresso": case "doppio":
      surf = crema("#ffb04a", "#d27322", "#5a240a") + crescent + `<ellipse cx="${cx + r * .25}" cy="${cy - r * .55}" rx="${r * .35}" ry="${r * .08}" fill="#fff" opacity=".35"/>`; break;
    case "macchiato":
      surf = crema("#f3a34c", "#c2671f", "#4e1f08") + `<circle cx="${cx}" cy="${cy}" r="${r * .42}" fill="#f6efe4"/><circle cx="${cx}" cy="${cy}" r="${r * .42}" fill="none" stroke="#d9a36b" stroke-width="1.5" opacity=".6"/>`; break;
    case "crema":
      surf = crema("#e2a35e", "#b46a2a", "#4a220c") + bubbles(26, r * .8, "#7a3a12", .55); break;
    case "xl":
      defs += g("c", [["0", "#4a2a18"], ["1", "#24130a"]]);
      surf = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}c)"/><g fill="none" stroke="#d6b48a" stroke-linecap="round" opacity=".55"><path d="M${cx - r * .6} ${cy} c${r * .3} ${-r * .6} ${r * .9} ${-r * .5} ${r * .9} 0 s${-r * .6} ${r * .5} ${-r * .3} ${r * .1}" stroke-width="2.2"/><path d="M${cx - r * .2} ${cy + r * .5} c${r * .4} ${r * .1} ${r * .7} ${-r * .3} ${r * .6} ${-r * .7}" stroke-width="1.6"/><path d="M${cx - r * .8} ${cy - r * .2} c${r * .2} ${-r * .3} ${r * .4} ${-r * .5} ${r * .7} ${-r * .55}" stroke-width="1.4"/></g>${bubbles(18, r * .95, "#e8c69a", .4)}`; break;
    case "cappu":
      surf = crema("#f6d7a6", "#d7953f", "#8a4a16") + `<circle cx="${cx}" cy="${cy}" r="${r * .78}" fill="#f7f1e8"/><path d="M${cx} ${cy + r * .45} C${cx - r * .75} ${cy - r * .05} ${cx - r * .45} ${cy - r * .65} ${cx} ${cy - r * .25} C${cx + r * .45} ${cy - r * .65} ${cx + r * .75} ${cy - r * .05} ${cx} ${cy + r * .45}z" fill="#d9a35f" opacity=".75"/><path d="M${cx} ${cy + r * .32} C${cx - r * .55} ${cy} ${cx - r * .32} ${cy - r * .45} ${cx} ${cy - r * .14} C${cx + r * .32} ${cy - r * .45} ${cx + r * .55} ${cy} ${cx} ${cy + r * .32}z" fill="#fbf7f0"/>`; break;
    case "flat":
      surf = crema("#e9b878", "#c27c35", "#6e3a12") + [0.38, 0.12, -0.14].map((o, i) => `<ellipse cx="${cx}" cy="${cy + r * o}" rx="${r * (0.42 - i * 0.08)}" ry="${r * (0.2 - i * 0.03)}" fill="#f8f1e6"/>`).join(""); break;
    case "milkcoffee":
      surf = crema("#f4e2c4", "#c98b48", "#7a4216") + `<circle cx="${cx}" cy="${cy}" r="${r * .55}" fill="none" stroke="#e7c08a" stroke-width="${r * .18}" opacity=".7"/><circle cx="${cx - r * .05}" cy="${cy - r * .05}" r="${r * .3}" fill="#fbf6ee"/>`; break;
    case "latte":
      defs += g("c", [["0", "#fffaf2"], ["1", "#ece2d2"]]);
      surf = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}c)"/><circle cx="${cx + 2}" cy="${cy - 2}" r="${r * .32}" fill="#c98a45"/><circle cx="${cx + 2}" cy="${cy - 2}" r="${r * .18}" fill="#8a4a1c"/><circle cx="${cx + 2}" cy="${cy - 2}" r="${r * .45}" fill="none" stroke="#e2b78a" stroke-width="2" opacity=".6"/>`; break;
    case "milk":
      defs += g("c", [["0", "#fffdf7"], ["1", "#efe8d6"]]);
      surf = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}c)"/><circle cx="${cx - r * .35}" cy="${cy - r * .15}" r="1.6" fill="#e8c890"/><circle cx="${cx - r * .28}" cy="${cy - r * .22}" r="1" fill="#e8c890"/>${bubbles(10, r * .4, "#d9cfb8", .5).replace(/cx="/g, `transform="translate(${r * .35} ${r * .3})" cx="`)}`; break;
    case "froth":
      defs += g("c", [["0", "#ffffff"], ["1", "#e9e4da"]]);
      surf = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}c)"/>${bubbles(30, r * .9, "#cfc6b6", .7)}`; break;
    case "water":
      defs += g("c", [["0", "#1b2328"], ["1", "#2c3a42"]]);
      surf = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id}c)"/>${[0.85, 0.65].map((f) => `<circle cx="${cx}" cy="${cy}" r="${r * f}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/>`).join("")}${bubbles(40, r * .6, "#e6f2f7", .6)}`; break;
    case "cold":
      surf = crema("#d58a3e", "#9b4e18", "#3a1606") + [[-.3, -.3, 20], [.25, -.1, -15], [-.05, .35, 10]].map(([dx, dy, rot]) => `<rect x="${cx + dx * r - 7}" y="${cy + dy * r - 7}" width="14" height="14" rx="3.5" fill="rgba(255,255,255,.82)" stroke="rgba(255,255,255,.95)" transform="rotate(${rot} ${cx + dx * r} ${cy + dy * r})"/>`).join("") + bubbles(14, r * .9, "#2a0e04", .6); break;
    case "choc":
      surf = crema("#7a4a2a", "#4a2614", "#24110a") + `<circle cx="${cx}" cy="${cy}" r="${r * .45}" fill="#f2e6d6" opacity=".9"/>`; break;
  }
  const beans = ["ristretto", "espresso", "doppio", "macchiato", "crema"].includes(kind)
    ? `<g fill="#9a5a2e">${[[cx + R + 6, cy - R + 4, 30], [cx + R + 14, cy - R + 14, -20]].slice(0, kind === "ristretto" || kind === "doppio" ? 2 : 1).map(([x, y, a]) => `<g transform="translate(${x} ${y}) rotate(${a})"><ellipse rx="4.2" ry="6"/><path d="M-.6 -5c1.6 3 -1.6 7 .6 10" stroke="#4a2410" stroke-width="1" fill="none"/></g>`).join("")}</g>` : "";
  return `<defs>${defs}</defs>${handle}${cup}${surf}${glass ? `<circle cx="${cx}" cy="${cy}" r="${R - 1.5}" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1"/>` : `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.2"/>`}${beans}`;
}
function displayArt(m, p, color) {
  const id = `da${++_uid}`;
  const key = `${p.tail || p.canon} ${p.label}`;
  let body;
  if (m.type === "coffee" && p.cat !== "clean") body = drinkTopSvg(key, id);
  else if (["oven", "microwave", "warmingdrawer", "cookprocessor"].includes(m.type)) body = p.cat === "dish" || p.cat === "world" ? `<g transform="translate(52 50) scale(1.15) translate(-40 -42)">${dishSvg(key)}</g>` : ovenModeSvg(key);
  else body = careSvg(m.type, p.tail || p.canon, p.label, color);
  return `<svg viewBox="0 0 100 100" aria-hidden="true">${body}</svg>`;
}
function animSvg(kind, color, m) {
  const id = `hc${++_uid}`;
  const glass = (inner) => `<circle cx="60" cy="60" r="54" fill="var(--hc-s2)" stroke="var(--hc-line)" stroke-width="4"/><circle cx="60" cy="60" r="42" fill="var(--hc-deep)"/><g clip-path="url(#${id})">${inner}</g><path d="M36 40 a30 30 0 0 1 20 -12" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="4" stroke-linecap="round"/>`;
  const clipC = `<defs><clipPath id="${id}"><circle cx="60" cy="60" r="42"/></clipPath></defs>`;
  const box = `<rect x="18" y="24" width="84" height="72" rx="10" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/>`;
  const wave = (y, fill, cls = "a-wave") => `<path class="${cls}" d="M-120 ${y} q15 -7 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 V140 H-120Z" fill="${fill}"/>`;
  const cupLayers = (clipPath, layers, streams, extra = "") => `<defs><clipPath id="${id}"><path d="${clipPath}"/></clipPath></defs>${streams}<g clip-path="url(#${id})">${layers}</g><path d="${clipPath}" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/>${extra}`;
  switch (kind) {
    case "wash": return clipC + glass(`<g class="vb a-slosh"><ellipse cx="46" cy="78" rx="12" ry="7" fill="#7aa6ff"/><ellipse cx="70" cy="84" rx="13" ry="7" fill="#ff9fb8"/><ellipse cx="60" cy="72" rx="9" ry="6" fill="#f2f3f5"/></g>${wave(66, "rgba(54,207,196,0.38)")}`);
    case "rinse": return clipC + glass(`${wave(58, "rgba(90,169,255,0.4)")}<circle class="a-rise" cx="44" cy="96" r="3.5" fill="none" stroke="#cfe6ff" stroke-width="1.5"/><circle class="a-rise d1" cx="62" cy="100" r="2.5" fill="none" stroke="#cfe6ff" stroke-width="1.5"/><circle class="a-rise d2" cx="76" cy="96" r="4" fill="none" stroke="#cfe6ff" stroke-width="1.5"/><circle class="a-rise d3" cx="54" cy="104" r="2" fill="none" stroke="#cfe6ff" stroke-width="1.5"/>`);
    case "spin": return clipC + glass(`<g class="vb a-spinfast"><path d="M60 20 a40 40 0 0 1 34 20" fill="none" stroke="#7aa6ff" stroke-width="9" stroke-linecap="round"/><path d="M96 66 a40 40 0 0 1 -26 31" fill="none" stroke="#ff9fb8" stroke-width="9" stroke-linecap="round"/><path d="M44 96 a40 40 0 0 1 -22 -34" fill="none" stroke="#f2f3f5" stroke-width="9" stroke-linecap="round"/></g>`);
    case "tumble": return clipC + glass(`<g class="vb a-tumble"><ellipse cx="46" cy="80" rx="12" ry="7" fill="#7aa6ff"/><ellipse cx="72" cy="78" rx="12" ry="7" fill="#ff9fb8"/><ellipse cx="60" cy="88" rx="10" ry="6" fill="#f2f3f5"/></g><path class="a-rise" d="M48 60 c-3 -5 3 -8 0 -13" fill="none" stroke="rgba(242,166,90,.8)" stroke-width="2" stroke-linecap="round"/><path class="a-rise d1" d="M66 60 c-3 -5 3 -8 0 -13" fill="none" stroke="rgba(242,166,90,.8)" stroke-width="2" stroke-linecap="round"/>`);
    case "fan": return `${box}<circle cx="60" cy="60" r="22" fill="none" stroke="var(--hc-line)" stroke-width="2"/><g class="vb a-fanspin"><path d="M60 58 c0 -10 3 -18 10 -18 c5 0 6 5 3 9 L62 59 M62 60 c10 0 18 3 18 10 c0 5 -5 6 -9 3 L61 62 M60 62 c0 10 -3 18 -10 18 c-5 0 -6 -5 -3 -9 L58 61 M58 60 c-10 0 -18 -3 -18 -10 c0 -5 5 -6 9 -3 L59 58" fill="color-mix(in srgb, ${color} 25%, transparent)" stroke="${color}" stroke-width="2" stroke-linejoin="round"/></g><circle cx="60" cy="60" r="3" fill="${color}"/>`;
    case "heat": return `${box}<rect class="a-pulse" x="28" y="32" width="64" height="5" rx="2.5" fill="${color}"/><rect class="a-pulse d1" x="28" y="83" width="64" height="5" rx="2.5" fill="${color}"/><path class="a-rise" d="M44 78 c-3 -5 3 -8 0 -13" fill="none" stroke="color-mix(in srgb, ${color} 70%, white)" stroke-width="2" stroke-linecap="round"/><path class="a-rise d1" d="M60 78 c-3 -5 3 -8 0 -13" fill="none" stroke="color-mix(in srgb, ${color} 70%, white)" stroke-width="2" stroke-linecap="round"/><path class="a-rise d2" d="M76 78 c-3 -5 3 -8 0 -13" fill="none" stroke="color-mix(in srgb, ${color} 70%, white)" stroke-width="2" stroke-linecap="round"/>`;
    case "grill": return `${box}<path class="a-flicker" d="M28 36 l8 6 8 -6 8 6 8 -6 8 6 8 -6 8 6 8 -6" fill="none" stroke="#ff5a2b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><path class="a-fall" d="M44 48 v6" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path class="a-fall d1" d="M60 48 v6" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path class="a-fall d2" d="M76 48 v6" stroke="${color}" stroke-width="2" stroke-linecap="round"/><rect x="34" y="78" width="52" height="6" rx="3" fill="var(--hc-line)"/>`;
    case "micro": return `${box}<circle class="vb a-ripple" cx="60" cy="58" r="26" fill="none" stroke="#b3a6ff" stroke-width="2.5"/><circle class="vb a-ripple d1" cx="60" cy="58" r="26" fill="none" stroke="#b3a6ff" stroke-width="2.5"/><ellipse cx="60" cy="84" rx="28" ry="5" fill="none" stroke="var(--hc-line)" stroke-width="3"/><g class="fb a-spin"><rect x="52" y="74" width="16" height="9" rx="3" fill="#ffb98a"/></g>`;
    case "steam": return `${box}<path class="a-rise" d="M44 80 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2.2" stroke-linecap="round"/><path class="a-rise d1" d="M60 82 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2.2" stroke-linecap="round"/><path class="a-rise d2" d="M76 80 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2.2" stroke-linecap="round"/><rect x="30" y="84" width="60" height="5" rx="2.5" fill="rgba(90,169,255,.5)"/>`;
    case "dwwash": return `<rect x="20" y="18" width="80" height="84" rx="10" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/><path d="M34 50 a10 10 0 0 0 20 0 M66 50 a10 10 0 0 0 20 0" fill="none" stroke="var(--hc-line2)" stroke-width="2.5"/><path class="a-fall" d="M36 28 v6" stroke="#9cccff" stroke-width="2" stroke-linecap="round"/><path class="a-fall d1" d="M50 28 v6" stroke="#9cccff" stroke-width="2" stroke-linecap="round"/><path class="a-fall d3" d="M70 28 v6" stroke="#9cccff" stroke-width="2" stroke-linecap="round"/><path class="a-fall d4" d="M84 28 v6" stroke="#9cccff" stroke-width="2" stroke-linecap="round"/><ellipse cx="60" cy="88" rx="32" ry="6" fill="var(--hc-s2)"/><g class="fb a-arm"><rect x="32" y="86" width="56" height="4" rx="2" fill="${color}"/></g><circle cx="60" cy="88" r="4" fill="#9cccff"/>`;
    case "dwdry": return `<rect x="20" y="18" width="80" height="84" rx="10" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/><path d="M34 82 a10 10 0 0 0 20 0 M66 82 a10 10 0 0 0 20 0" fill="none" stroke="var(--hc-line2)" stroke-width="2.5"/><path class="a-rise" d="M44 74 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path class="a-rise d1" d="M60 76 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path class="a-rise d2" d="M76 74 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/>`;
    case "espresso": return cupLayers("M40 58 H80 V80 a10 10 0 0 1 -10 10 H50 a10 10 0 0 1 -10 -10Z",
      `<rect class="bot a-fillA" x="38" y="64" width="44" height="28" fill="#5a3420"/><rect class="bot a-fillB" x="38" y="58" width="44" height="7" fill="#c0874f"/>`,
      `<rect class="a-strA" x="58.5" y="14" width="3" height="46" rx="1.5" fill="#5a3420"/>`,
      `<path d="M80 63 h4 a7 7 0 0 1 0 14 h-4" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/><path d="M32 94 H88" stroke="var(--hc-line)" stroke-width="3" stroke-linecap="round"/>`);
    case "cappu": case "cup": return cupLayers("M30 42 H90 V78 a14 14 0 0 1 -14 14 H44 a14 14 0 0 1 -14 -14Z",
      `<rect class="bot a-fillA" x="28" y="74" width="64" height="20" fill="#5a3420"/><rect class="bot a-fillB" x="28" y="56" width="64" height="19" fill="#d7b48c"/><rect class="bot a-fillC" x="28" y="42" width="64" height="15" fill="#fbf7f1"/>`,
      `<rect class="a-strA" x="58.5" y="8" width="3" height="40" rx="1.5" fill="#5a3420"/><rect class="a-strB" x="57.5" y="8" width="5" height="40" rx="2.5" fill="#efe6da"/><rect class="a-strC" x="56.5" y="8" width="7" height="36" rx="3.5" fill="#fbf7f1"/>`,
      `<path d="M90 50 h5 a10 10 0 0 1 0 20 h-5" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/><path d="M22 98 H98" stroke="var(--hc-line)" stroke-width="3" stroke-linecap="round"/>`);
    case "latte": return cupLayers("M44 20 H76 L73 96 a4 4 0 0 1 -4 4 H51 a4 4 0 0 1 -4 -4Z",
      `<rect class="bot a-fillA" x="42" y="72" width="36" height="30" fill="#efe6da"/><rect class="bot a-fillB" x="42" y="30" width="36" height="20" fill="#fbf7f1"/><rect class="bot a-fillC" x="42" y="50" width="36" height="22" fill="#8a5a33"/>`,
      `<rect class="a-strA" x="57.5" y="2" width="5" height="30" rx="2.5" fill="#efe6da"/><rect class="a-strB" x="56.5" y="2" width="7" height="28" rx="3.5" fill="#fbf7f1"/><rect class="a-strC" x="58.5" y="2" width="3" height="40" rx="1.5" fill="#5a3420"/>`);
    case "crema": return cupLayers("M34 46 H86 V76 a14 14 0 0 1 -14 14 H48 a14 14 0 0 1 -14 -14Z",
      `<rect class="bot a-fillA" x="32" y="56" width="56" height="38" fill="#6b3f22"/><rect class="bot a-fillB" x="32" y="48" width="56" height="9" fill="#c0874f"/>`,
      `<rect class="a-strA" x="58.5" y="8" width="3" height="42" rx="1.5" fill="#5a3420"/>`,
      `<path d="M86 54 h5 a9 9 0 0 1 0 18 h-5" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/>`);
    case "water": return cupLayers("M34 46 H86 V76 a14 14 0 0 1 -14 14 H48 a14 14 0 0 1 -14 -14Z",
      `<rect class="bot a-fillA" x="32" y="52" width="56" height="42" fill="rgba(90,169,255,.45)"/>`,
      `<rect class="a-strA" x="58.5" y="8" width="3" height="42" rx="1.5" fill="rgba(156,204,255,.9)"/><path class="a-rise" d="M50 40 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/>`,
      `<path d="M86 54 h5 a9 9 0 0 1 0 18 h-5" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/>`);
    case "milk": return cupLayers("M34 46 H86 V76 a14 14 0 0 1 -14 14 H48 a14 14 0 0 1 -14 -14Z",
      `<rect class="bot a-fillA" x="32" y="60" width="56" height="34" fill="#efe6da"/><rect class="bot a-fillB" x="32" y="46" width="56" height="15" fill="#fbf7f1"/>`,
      `<rect class="a-strA" x="57" y="8" width="6" height="42" rx="3" fill="#efe6da"/><rect class="a-strB" x="56" y="8" width="8" height="38" rx="4" fill="#fbf7f1"/>`,
      `<path d="M86 54 h5 a9 9 0 0 1 0 18 h-5" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/>`);
    case "cupsteam": return `<defs><clipPath id="${id}"><path d="M34 46 H86 V76 a14 14 0 0 1 -14 14 H48 a14 14 0 0 1 -14 -14Z"/></clipPath></defs><path class="a-rise" d="M50 40 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path class="a-rise d1" d="M62 40 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path class="a-rise d2" d="M74 40 c-4 -6 4 -10 0 -16" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><g clip-path="url(#${id})"><rect x="32" y="54" width="56" height="38" fill="rgba(90,169,255,0.35)"/></g><path d="M34 46 H86 V76 a14 14 0 0 1 -14 14 H48 a14 14 0 0 1 -14 -14Z" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/><path d="M86 54 h5 a9 9 0 0 1 0 18 h-5" fill="none" stroke="var(--hc-cupline)" stroke-width="2.5"/>`;
    case "cold": return `<rect x="30" y="14" width="60" height="92" rx="10" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/><path d="M30 50 H90" stroke="var(--hc-line)" stroke-width="3"/><g class="fb a-spinslow"><path d="M60 22 v22 M50.5 27.5 l19 11 M50.5 38.5 l19 -11" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/></g><path class="a-fall" d="M44 60 v5" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path class="a-fall d1" d="M60 62 v5" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path class="a-fall d2" d="M76 60 v5" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`;
    case "hob": {
      const z = (m.zones || [{ level: 6 }, { level: 0 }, { level: 3 }, { level: 0 }]);
      const pos = [[40, 42], [80, 42], [40, 80], [80, 80]];
      return `<rect x="14" y="20" width="92" height="80" rx="10" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/>` + pos.map((p, i) => {
        const lv = z[i]?.level || 0;
        return `<circle cx="${p[0]}" cy="${p[1]}" r="14" fill="none" stroke="${lv ? "#ff5a2b" : "var(--hc-line)"}" stroke-width="3" class="${lv ? "a-pulse" : ""}" style="${lv ? `opacity:${0.4 + lv / 15}` : ""}"/>${lv ? `<text x="${p[0]}" y="${p[1] + 4}" text-anchor="middle" font-size="12" font-weight="700" fill="#ffb98a">${lv}</text>` : ""}`;
      }).join("");
    }
    case "hood": return `<path d="M44 20 h32 v22 l22 26 H22 l22 -26z" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3" stroke-linejoin="round"/><g class="fb a-fanspin"><path d="M60 46 v12 M54 52 h12" stroke="${color}" stroke-width="3" stroke-linecap="round"/></g><path class="a-rise" d="M40 98 c-3 -5 3 -8 0 -13" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path class="a-rise d1" d="M60 100 c-3 -5 3 -8 0 -13" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path class="a-rise d2" d="M80 98 c-3 -5 3 -8 0 -13" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/>`;
    case "wine": return `<rect x="30" y="14" width="60" height="92" rx="10" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/>${[34, 56, 78].map((y, r) => [44, 60, 76].map((x) => `<g transform="translate(${x} ${y})"><rect x="-5" y="-3" width="10" height="16" rx="3" fill="#7a2140"/><rect x="-2" y="-9" width="4" height="7" rx="1.5" fill="#5a1830"/></g>`).join("")).join("")}<path class="a-fall" d="M40 98 v4" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path class="a-fall d1" d="M60 98 v4" stroke="${color}" stroke-width="2" stroke-linecap="round"/><path class="a-fall d2" d="M80 98 v4" stroke="${color}" stroke-width="2" stroke-linecap="round"/>`;
    case "stir": return `<path d="M26 46 h68 l-6 46 a8 8 0 0 1 -8 7 H40 a8 8 0 0 1 -8 -7z" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3" stroke-linejoin="round"/><defs><clipPath id="${id}"><path d="M28 56 h64 l-5 36 a8 8 0 0 1 -8 7 H41 a8 8 0 0 1 -8 -7z"/></clipPath></defs><g clip-path="url(#${id})">${wave(62, `color-mix(in srgb, ${color} 45%, transparent)`)}</g><g class="vb a-spinfast" style="transform-origin:60px 80px"><path d="M60 80 l14 -4 M60 80 l-14 4 M60 80 l4 14 M60 80 l-4 -14" stroke="${color}" stroke-width="3" stroke-linecap="round"/></g><path class="a-rise" d="M48 40 c-3 -5 3 -8 0 -13" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/><path class="a-rise d1" d="M72 40 c-3 -5 3 -8 0 -13" fill="none" stroke="#c3c8cf" stroke-width="2" stroke-linecap="round"/>`;
    case "mower": return `<defs><clipPath id="${id}"><circle cx="60" cy="60" r="50"/></clipPath></defs><g clip-path="url(#${id})"><rect x="0" y="0" width="120" height="120" fill="#2f5d2a"/>${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${i * 20}" y="0" width="10" height="120" fill="#3a7034"/>`).join("")}<g class="a-mow"><rect x="-8" y="-8" width="26" height="16" rx="6" fill="${color}"/><circle cx="-2" cy="9" r="4" fill="#1d1d1d"/><circle cx="12" cy="9" r="4" fill="#1d1d1d"/><path d="M-6 -2 h22" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-linecap="round"/></g></g>`;
    case "acCool": case "acHeat": case "acDry": case "acFan": case "acIdle": {
      const flow = kind === "acCool" ? "#9ad7ff" : kind === "acHeat" ? "#ffb98a" : kind === "acDry" ? "#6fe3da" : "#c3c8cf";
      const unit = `<rect x="16" y="22" width="88" height="30" rx="8" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/><path d="M26 44 h68" stroke="var(--hc-line2)" stroke-width="3" stroke-linecap="round"/><circle cx="92" cy="31" r="2.5" fill="${color}"/>`;
      const sw = m.swing || {};
      // Lamelle (Klappe, schwenkt auf/ab) und senkrechte Lamellen (schwenken links/rechts)
      const flap = `<g class="sw-o ${sw.v && kind !== "acIdle" ? "a-flapv" : ""}"><rect x="22" y="52" width="76" height="5" rx="2.5" fill="var(--hc-s2)" stroke="var(--hc-line2)" stroke-width="1.5"/></g>`;
      const slats = `<g class="sw-o ${sw.h && kind !== "acIdle" ? "a-slath" : ""}">${[32, 41, 50, 59, 68, 77, 86].map((x) => `<path d="M${x} 46 v5" stroke="var(--hc-line2)" stroke-width="2" stroke-linecap="round"/>`).join("")}</g>`;
      if (kind === "acIdle") return unit + slats + flap;
      const lines = [34, 52, 70, 88].map((x, i) => `<path class="a-flow d${i % 4 + 1}" d="M${x} 60 c-4 8 4 14 0 22 c-4 8 4 14 0 22" fill="none" stroke="${flow}" stroke-width="2.5" stroke-linecap="round"/>`).join("");
      const flowG = `<g class="sw-o ${sw.v ? "a-swv" : ""}"><g class="sw-o ${sw.h ? "a-swh" : ""}">${lines}</g></g>`;
      const extra = kind === "acCool" ? `<g class="fb a-spinslow"><path d="M60 74 v24 M49.6 80 l20.8 12 M49.6 92 l20.8 -12" stroke="${flow}" stroke-width="2.5" stroke-linecap="round"/></g>`
        : kind === "acDry" ? `<path class="a-fall" d="M60 72c-4 5-6 8-6 11a6 6 0 0 0 12 0c0-3-2-6-6-11z" fill="${flow}"/>` : "";
      return unit + slats + flowG + flap + extra;
    }
    case "purifier": case "fanbox": {
      const sp = Math.max(0.25, 1.6 - (m.fanPct || 50) / 80);
      const blades = `<g class="fb" style="animation:spin ${sp.toFixed(2)}s linear infinite">${[0, 90, 180, 270].map((r) => `<path d="M60 60 c-2 -9 2 -16 9 -16 c3 0 4 4 1 7z" transform="rotate(${r} 60 60)" fill="${color}" opacity=".85"/>`).join("")}<circle cx="60" cy="60" r="3.5" fill="var(--hc-deep)"/></g>`;
      if (kind === "fanbox") return `<circle cx="60" cy="60" r="34" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/>${blades}<circle cx="60" cy="60" r="28" fill="none" stroke="var(--hc-line2)" stroke-width="1.5" stroke-dasharray="3 5"/>`;
      const flow = [44, 60, 76].map((x, i) => `<path class="a-rise d${i + 1}" d="M${x} 26 c-4 -5 4 -8 0 -13" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" opacity=".7"/>`).join("");
      return `<rect x="32" y="30" width="56" height="78" rx="16" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/><rect x="40" y="86" width="40" height="14" rx="4" fill="none" stroke="var(--hc-line2)" stroke-width="2"/><path d="M44 90v6M50 90v6M56 90v6M62 90v6M68 90v6M74 90v6" stroke="var(--hc-line2)" stroke-width="1.6"/><g transform="translate(0 -2)"><circle cx="60" cy="60" r="20" fill="none" stroke="var(--hc-line2)" stroke-width="2"/>${blades.replace(/M60 60 c-2 -9 2 -16 9 -16 c3 0 4 4 1 7z/g, "M60 60 c-1.5 -6 1.5 -11 6 -11 c2 0 3 3 1 5z")}</g>${flow}`;
    }
    case "humid": case "humIdle": case "humDry": {
      const lv = Math.max(10, Math.min(100, m.waterPct ?? 60));
      const wy = 100 - (lv / 100) * 30;
      const body = `<rect x="34" y="44" width="52" height="64" rx="15" fill="var(--hc-deep)" stroke="var(--hc-line)" stroke-width="3"/><defs><clipPath id="${id}"><rect x="43" y="66" width="34" height="34" rx="7"/></clipPath></defs>${m.waterPct == null ? "" : `<g clip-path="url(#${id})">${wave(wy, "rgba(90,169,255,.5)")}</g>`}<rect x="43" y="66" width="34" height="34" rx="7" fill="none" stroke="var(--hc-line2)" stroke-width="2"/><rect x="48" y="35" width="24" height="11" rx="5" fill="var(--hc-s2)" stroke="var(--hc-line)" stroke-width="2.5"/><circle cx="60" cy="55" r="2.6" fill="${color}"/>`;
      if (kind === "humIdle") return body;
      if (kind === "humDry") return body + [46, 60, 74].map((x, i) => `<path class="a-fall d${i + 1}" d="M${x} 14c-3 4-4.5 6-4.5 8a4.5 4.5 0 0 0 9 0c0-2-1.5-4-4.5-8z" fill="${color}" opacity=".8"/>`).join("");
      const mist = [[52, 0], [60, 1], [68, 2], [56, 3], [64, 4]].map(([x, d]) => `<path class="a-rise d${d}" d="M${x} 33 c-5 -6 5 -10 0 -16 c-5 -6 5 -9 0 -14" fill="none" stroke="#d8ecff" stroke-width="3.2" stroke-linecap="round" opacity=".85"/>`).join("");
      return body + mist;
    }
    case "robot": return `<rect x="12" y="12" width="96" height="96" rx="14" fill="var(--hc-deep)"/><path d="M20 40 H100 M20 70 H100 M50 12 V108" stroke="var(--hc-line)" stroke-width="1.5"/><g class="a-patrol"><circle cx="0" cy="0" r="13" fill="var(--hc-s2)" stroke="${color}" stroke-width="3"/><circle cx="0" cy="0" r="4" fill="${color}"/><path d="M-6 -9 h12" stroke="${color}" stroke-width="2" stroke-linecap="round"/></g>`;
    case "done": return `<circle cx="60" cy="60" r="42" fill="color-mix(in srgb, ${color} 20%, transparent)"/><path d="M40 61 l13 13 l27 -28" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
    default: return `<circle cx="60" cy="60" r="42" fill="color-mix(in srgb, ${color} 14%, transparent)"/><g transform="translate(36 36) scale(2)" fill="none" stroke="${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${ICON[TYPE_META[m.type]?.icon || "generic"]}</g>`;
  }
}

/* ------------------------------------------------------------------ */
/* Stil                                                                */
/* ------------------------------------------------------------------ */
// >>> ha-design v5: gemeinsame Designs für alle Karten. Gewählt wird zentral (Rondo oder Stil-Umschalter) oder je Karte mit „design“. Jede Karte bringt den Baustein selbst mit und funktioniert auch allein.
const HA_DESIGN = (() => {
  // Karten mit älterem Baustein bekommen jede Wahl weitergereicht
  const W = globalThis, prior = W.__haDesign; if (prior?.v >= 5) return prior;
  const LIST = ["none", "dark", "light", "oled", "mirror", "frosted", "frosted_light", "liquid", "glow"];
  const NAMES = {
    de: { none: "Standard", dark: "Dunkel", light: "Hell", oled: "OLED", mirror: "Smart Mirror", frosted: "Frosted Glass", frosted_light: "Frosted Hell", liquid: "Liquid Glass", glow: "Window Glow", auto: "Wie das Dashboard", label: "Design" },
    en: { none: "Default", dark: "Dark", light: "Light", oled: "OLED", mirror: "Smart mirror", frosted: "Frosted glass", frosted_light: "Frosted light", liquid: "Liquid glass", glow: "Window glow", auto: "Same as dashboard", label: "Design" },
  };
  // Farben: Kachel, Knopf, Schrift, Nebenschrift, Rand, Hintergrund der Ansicht
  const P = {
    dark: ["#1d1e22", "#303137", "#f2f3f5", "#a2a5ad", "transparent", "#111214"],
    light: ["#ffffff", "#e9ecf0", "#12151b", "#4c525e", "transparent", "#eef1f5"],
    oled: ["#000000", "transparent", "#f6f7f9", "#9a9da6", "transparent", "#000000"],
    mirror: ["#000000", "transparent", "#f6f7f9", "#9a9da6", "#1d1e22", "#000000"],
  };
  const CHROMIUM = /Chrome\//.test(W.navigator?.userAgent || "");
  const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)).join(","), glass = (s) => ["frosted", "frosted_light", "liquid", "glow"].includes(s), bright = (s) => s === "light" || s === "frosted_light";
  const norm = (d) => { const s = LIST.includes(d?.style) ? d.style : "none"; const a0 = d?.alpha ?? (d?.transparency != null ? Math.max(0.04, Math.min(0.95, (100 - d.transparency) / 100)) : 0.4); return { style: s, alpha: s === "glow" ? Math.max(0.3, a0) : s === "frosted_light" ? Math.max(0.5, a0) : a0, blur: d?.blur ?? 20 }; };
  /** Milchglas ohne Dauerlast: Hinter allen Kacheln liegt ein einziges, vorab unscharf gerechnetes Hintergrundbild, ausgestanzt in ihrer Form. Beim Scrollen wandert nur die Schablone. Wo das nicht geht, gilt die echte Unschärfe. In Fenstern (off) ist der Grund schon matt. */
  const FROST = { filter: (b) => `var(--ha-frost-f,blur(${b}px))`, off: "--ha-frost-f:none;--ha-ice:off" };
  /** Alle Variablen, die Home Assistant, Bubble Card und die eigenen Karten auswerten. */
  function vars(d) {
    const { style: s, alpha: a, blur: b } = norm(d); if (s === "none") return {};
    const L = bright(s), p = P[s] || (L ? P.light : P.dark), ga = L ? Math.max(0.5, a) : a, c = L ? "255,255,255" : s === "frosted" ? "22,24,28" : "16,18,25", ink = glass(s) && !L ? "#ffffff" : p[2], mut = glass(s) ? (L ? "#363c47" : "#dcdee5") : p[3];
    const card = s === "liquid" ? `linear-gradient(135deg,rgba(255,255,255,${Math.min(0.3, a * 0.5 + 0.06)}),rgba(255,255,255,.02) 55%,rgba(0,0,0,${Math.min(0.6, a)}))` : glass(s) ? `rgba(${c},${ga})` : p[0];
    const btn = glass(s) ? (L ? "rgba(255,255,255,.8)" : s === "frosted" ? "rgba(15,15,15,.2)" : s === "liquid" ? GLASS.btn : "rgba(255,255,255,.15)") : p[1], solid = glass(s) ? (L ? "#f7f9fc" : "#1c1e23") : p[0], edge = s === "frosted" || s === "frosted_light" ? "transparent" : glass(s) ? (s === "liquid" ? "rgba(255,255,255,.28)" : "rgba(255,255,255,.08)") : p[4];
    const v = {
      "--ha-design": s, "--ha-card-background": card, "--card-background-color": solid, "--ha-card-border-color": edge, "--ha-card-border-width": edge === "transparent" ? "0px" : "1px", "--ha-card-box-shadow": s === "light" ? "0 1px 5px rgba(30,40,60,.08)" : s === "liquid" ? "inset 1px 1px 1px rgba(255,255,255,.35),inset -1px -1px 1px rgba(255,255,255,.1)" : "none",
      "--ha-card-backdrop-filter": s === "liquid" ? GLASS.blur(b) : s === "glow" ? `blur(${b}px) saturate(1.3)` : glass(s) ? FROST.filter(b) : "none",
      "--primary-text-color": ink, "--secondary-text-color": mut, "--rgb-primary-text-color": rgb(ink), "--secondary-background-color": glass(s) ? btn : s === "oled" ? "#1c1d21" : p[1] === "transparent" ? "#101114" : p[1], "--divider-color": L ? "rgba(20,30,50,.14)" : "rgba(255,255,255,.13)", "--ha-badge-background-color": card,
      "--bubble-main-background-color": card, "--bubble-button-main-background-color": card, "--bubble-secondary-background-color": btn, "--bubble-icon-background-color": btn, "--bubble-sub-button-background-color": btn, "--bubble-pop-up-main-background-color": glass(s) ? card : p[5], "--bubble-border": edge === "transparent" ? "none" : `1px solid ${edge}`, "color-scheme": L ? "light" : "dark",
    };
    if (!glass(s)) v["--primary-background-color"] = p[5];
    return v;
  }
  /** Liquid Glass nach dem Vorbild des iPhones: klar, heller Lichtsaum, Lichtbrechung am Rand. d ist die Abdunklung. */
  const GLASS = { face: (a) => `linear-gradient(135deg,rgba(255,255,255,.1),rgba(255,255,255,.02) 45%,rgba(255,255,255,.06)),rgba(0,0,0,${(a * 0.4).toFixed(3)})`, rim: "inset 0 0 0 .5px rgba(255,255,255,.26),inset 1px 1px 1.5px rgba(255,255,255,.55),inset -1px -1px 1.5px rgba(255,255,255,.3),0 2px 8px rgba(0,0,0,.28)", btn: "rgba(0,0,0,.3)", ink: "0 0 3px rgba(0,0,0,.45),0 1px 2px rgba(0,0,0,.35)", blur: (b) => `blur(${Math.max(1, Math.round(b / 7))}px) saturate(1.35)` };
  const bg = (s) => (s === "frosted_light" ? "linear-gradient(160deg,#d3e2f3,#e9edf4 50%,#f0dfe8) fixed" : P[s]?.[5]);
  const dash = () => (W.location?.pathname || "").split("/")[1] || "lovelace";
  let ud; const live = {};
  /** Was auf diesem Dashboard gerade gilt: Vorschau im Umschalter, sonst die gespeicherte Wahl. */
  let fb; const stored = (d = dash()) => (ud ? ud[d] ?? ud["*"] ?? null : undefined), now = () => norm(live[dash()] ?? stored() ?? fb);
  /** Vorgabe, solange der Benutzer noch nichts gewählt hat. */
  const fallback = (x) => { prior?.fallback?.(x); if (JSON.stringify(x) !== JSON.stringify(fb)) { fb = x; ping(); } };
  /** Zentrale Wahl speichern, für dieses oder für alle Dashboards. Hintergrundbilder bleiben je Dashboard erhalten. */
  const save = async (h, v, everywhere) => { const u = { ...((await h.callWS({ type: "frontend/get_user_data", key: "hc_glass" }))?.value || {}) }, d = dash(), k = { style: v.style, transparency: v.transparency, blur: v.blur, central: true, t: Date.now() }; u[d] = { ...u["*"], ...u[d], ...v, central: true, t: Date.now() }; if (everywhere) { for (const x of Object.keys(u)) u[x] = { ...u[x], ...k }; u["*"] = k; } await h.callWS({ type: "frontend/set_user_data", key: "hc_glass", value: u }); if (everywhere && h.user?.is_admin) h.callWS({ type: "frontend/set_system_data", key: "hc_glass", value: k }).catch(() => {}); ud = u; W.dispatchEvent(new Event("ha-design-store")); ping(); return u[d]; };
  /** Ansicht einfärben: gilt nach einer zentralen Wahl auch ohne Stil-Umschalter auf dem Dashboard, dann auch für fremde Karten. */
  const VIEW = /^HUI-(SECTIONS|MASONRY|PANEL|SIDEBAR)-VIEW$/; let drawn = [];
  const find = (n, out = [], k = 0) => { if (n && k < 9) for (const e of n.querySelectorAll("*")) { if (VIEW.test(e.tagName) || e.tagName === "HUI-VIEW-BACKGROUND") out.push(e); else if (e.shadowRoot && /^(HA-PANEL|HOME-ASSISTANT|HUI-|PARTIAL)/.test(e.tagName)) find(e.shadowRoot, out, k + 1); } return out; };
  const picture = (b) => (!b ? undefined : (host()?.__haDesign?.picture || W.__haDesign.picture)?.(b) || (/^(\/|https?:)/.test(b) ? `center / cover no-repeat fixed url(${JSON.stringify(b)})` : undefined));
  const chosen = () => { const c = stored(); return c ? (c.central ? c : null) : ud && fb; };
  const paint = () => {
    if (!W.document?.querySelector) return; for (const [e, k, v] of drawn) if (e.style.getPropertyValue(k) === v) e.style.removeProperty(k); drawn = [];
    const c = chosen(); if (live[dash()] || !c) return; const n = norm(c), black = n.style === "oled" || n.style === "mirror", b = (black ? "#000000" : picture(c.background)) || bg(n.style), put = (e, k, v) => { e.style.setProperty(k, v, k === "--view-background" ? "important" : ""); drawn.push([e, k, e.style.getPropertyValue(k)]); };
    for (const e of find(document.querySelector("home-assistant")?.shadowRoot)) if (VIEW.test(e.tagName)) for (const [k, v] of Object.entries(vars(n))) put(e, k, v); else if (b) put(e, "--view-background", b);
  };
  // ---------- Milchglas-Ebene ----------
  const roots = new Set(), sels = new WeakMap(), eyed = new WeakSet(); let plate, native = [], cutKey = "", due = false, pro;
  const see = (e) => { if (e && !eyed.has(e)) { eyed.add(e); (pro ??= new ResizeObserver(stamp)).observe(e); } };
  const stamp = () => { if (!due && plate) { due = true; requestAnimationFrame(cut); } };
  /** Glasflächen (sel) einer Karte anmelden. */
  const pane = (root, sel) => { if (!W.document || !root || !sel || sels.has(root)) return; sels.set(root, sel); roots.add(new WeakRef(root)); if (plate) { see(root.host); requestAnimationFrame(stamp); } };
  /** Schablone aus den Umrissen aller sichtbaren Glasflächen. */
  const cut = () => {
    due = false; if (!plate?.isConnected) return; const o = plate.getBoundingClientRect(), L = []; let d = "";
    for (const w of roots) { const r = w.deref(); if (!r) { roots.delete(w); continue; } if (r.host.isConnected) { see(r.host); L.push(...r.querySelectorAll(sels.get(r))); } }
    for (const e of [...L, ...native]) {
      if (!e.isConnected) continue; const c = getComputedStyle(e); if (c.getPropertyValue("--ha-ice").trim() !== "on" || (/^rgba\(.*, 0\)$/.test(c.backgroundColor) && c.backgroundImage === "none") || c.visibility === "hidden" || c.opacity === "0") continue; see(e);
      const b = e.getBoundingClientRect(), w = b.width, h = b.height; if (w < 1 || h < 1) continue; const x = b.x - o.x, y = b.y - o.y, f = (v) => Math.max(0, Math.min(parseFloat(v) || 0, w / 2, h / 2)), n = (v) => +v.toFixed(1), [p, q, r, s] = [c.borderTopLeftRadius, c.borderTopRightRadius, c.borderBottomRightRadius, c.borderBottomLeftRadius].map(f), k = (v, X, Y) => (v ? `a${n(v)} ${n(v)} 0 0 1 ${n(X)} ${n(Y)}` : "");
      d += `M${n(x + p)} ${n(y)}h${n(w - p - q)}${k(q, q, q)}v${n(h - q - r)}${k(r, -r, r)}h${n(-(w - r - s))}${k(s, -s, -s)}v${n(-(h - s - p))}${k(p, p, -p)}z`;
    }
    if (d !== cutKey) { cutKey = d; plate.style.clipPath = d ? `path("${d}")` : "inset(50%)"; }
  };
  // Verschiebt sich etwas in einer Karte mit eigenem Rollbereich, zieht die Schablone nach
  W.document?.addEventListener("scroll", (e) => { if (e.target !== document) stamp(); }, { capture: true, passive: true });
  let ice = [], iceKey = "", iceUrl, iceT = []; const icy = (els) => { for (const e of ice) if (!els?.includes(e)) for (const k of ["--ha-frost-f", "--ha-ice"]) e.style.removeProperty(k); ice = els || []; for (const e of ice) if (e.style.getPropertyValue("--ha-ice") !== "on") { e.style.setProperty("--ha-ice", "on"); e.style.setProperty("--ha-frost-f", "none"); } if (!els) { plate?.remove(); plate = undefined; } };
  /** Ebene in die Ansicht legen, direkt über den Hintergrund. */
  const lay = (els, url) => {
    if (!url) { plate?.remove(); plate = undefined; return icy(els); } const v = els.at(-1); if (!v?.shadowRoot) return icy();
    if (!plate) { plate = document.createElement("div"); plate.setAttribute("aria-hidden", "true"); plate.style.cssText = "position:absolute;z-index:-1;inset:0;pointer-events:none;clip-path:inset(50%)"; cutKey = ""; const i = document.createElement("img"); i.alt = ""; i.style.cssText = "position:fixed;left:0;top:0;width:100%;height:100%;max-width:none;will-change:transform"; plate.append(i); }
    if (plate.firstChild.src !== url) plate.firstChild.src = url; if (plate.parentNode !== v.shadowRoot) v.shadowRoot.append(plate);
    native = []; const go = (r, k) => { if (k < 14) for (const e of r.querySelectorAll("*")) { const t = e.localName; if (t === "ha-card") native.push(e); else if (t === "hui-card" || t === "hui-section" || t === "hui-grid-section") see(e); if (e.shadowRoot && !sels.has(e.shadowRoot)) go(e.shadowRoot, k + 1); } }; go(v.shadowRoot, 0); see(v); icy(els); cut();
  };
  const chill = async (src, blur, w, h) => {
    const im = new Image(); im.src = src; await im.decode(); const s = Math.min(1, Math.max(0.2, 4 / blur)), p = Math.ceil(blur * 3), k = Math.max(w / im.naturalWidth, h / im.naturalHeight), dw = im.naturalWidth * k, dh = im.naturalHeight * k, x = (w - dw) / 2, y = (h - dh) / 2;
    const C = (a, b) => { const c = document.createElement("canvas"); c.width = Math.ceil(a * s); c.height = Math.ceil(b * s); return [c, c.getContext("2d")]; }, [a, A] = C(w + 2 * p, h + 2 * p), [o, O] = C(w, h); A.imageSmoothingQuality = "high"; A.scale(s, s);
    A.drawImage(im, x, y, dw + 2 * p, dh + 2 * p); A.drawImage(im, x + p, y + p, dw, dh); O.filter = `blur(${blur * s}px)`; O.drawImage(a, -p * s, -p * s); return new Promise((r, n) => o.toBlob((q) => (q ? r(URL.createObjectURL(q)) : n()), "image/webp", 0.95));
  };
  const views = () => find(document.querySelector("home-assistant")?.shadowRoot);
  const frost = async () => {
    if (!W.document?.querySelector || !CHROMIUM) return; const n = now(), all = views(), els = all.filter((e) => VIEW.test(e.tagName)), back = all.filter((e) => e.tagName === "HUI-VIEW-BACKGROUND").pop(); if (back) watch(back);
    let off; try { off = W.localStorage.getItem("ha-frost") === "off"; } catch (e) { /* gesperrt */ } if (!n.style.startsWith("frosted") || !els.length || !back || off) { iceKey = ""; return icy(); }
    const c = getComputedStyle(back), d = document.documentElement, w = d.clientWidth, h = d.clientHeight, i = c.backgroundImage, src = /^url\("([^"]+)"\)$/.exec(i)?.[1], key = [i, c.backgroundSize, c.opacity, c.display, n.blur, w, h].join("|"); if (key === iceKey) return iceUrl !== undefined ? lay(els, iceUrl) : icy();
    // Farbe oder Verlauf sehen unscharf genauso aus wie scharf, dort genügt es, die Unschärfe wegzulassen
    const r = back.getBoundingClientRect(), whole = c.backgroundAttachment === "fixed" || (c.position === "fixed" && r.width >= w - 1 && r.height >= h - 1); let url; iceKey = key;
    if (c.display === "none" || c.opacity !== "1") url = undefined; else if (!i.includes("url(")) url = "";
    else if (whole && src && c.backgroundSize === "cover" && c.backgroundPosition === "50% 50%") { try { url = await chill(src, n.blur, w, h); if (iceKey !== key) return URL.revokeObjectURL(url); } catch (e) { /* fremder Server oder Bild fehlt: echte Unschärfe */ } }
    const old = iceUrl; iceUrl = url; const v = views().filter((e) => VIEW.test(e.tagName)); if (url === undefined) icy(); else lay(v, url); if (old) setTimeout(() => URL.revokeObjectURL(old), 3000);
  };
  // Wechselt das Bild, zieht das Glas sofort nach
  let eye, seen0; const watch = (e) => { if (e === seen0) return; seen0 = e; eye?.disconnect(); eye = new MutationObserver(() => { clearTimeout(iceT[1]); iceT[1] = setTimeout(frost, 30); }); eye.observe(e, { attributes: true }); };
  const freeze = () => { iceT.forEach(clearTimeout); iceT = [0, 120, 500, 1500, 4000, 9000].map((t) => setTimeout(frost, t)); };
  W.addEventListener?.("resize", () => { clearTimeout(iceT[0]); iceT[0] = setTimeout(frost, 250); });
  // Nach dem Bearbeiten baut Home Assistant die Ansicht neu auf
  if (W.document) setInterval(() => { if (!document.hidden) frost(); }, 20000);
  let pt; const repaint = () => { freeze(); clearTimeout(pt); pt = setTimeout(() => { paint(); if (chosen()) pt = setTimeout(paint, 1200); }, 80); };
  const all = new Set(), ping = () => { repaint(); W.dispatchEvent?.(new Event("ha-design")); for (const r of all) { const f = r.deref(); f ? f._haDesign?.() : all.delete(r); } };
  const set = (d, x) => { prior?.set?.(d, x); const o = JSON.stringify(live[d]); if (x) live[d] = x; else delete live[d]; if (!o !== !x) paint(); if (o !== JSON.stringify(live[d])) ping(); };
  /** Fenster von Home Assistant: die Seite selbst oder, bei Apps in der Seitenleiste, die Seite darüber. */
  const host = () => { for (const w of [W, W.parent, W.top]) try { if (w?.document?.querySelector("home-assistant")) return w; } catch (e) { /* fremde Adresse */ } return null; };
  /** Zuletzt zentral getroffene Wahl, für Apps ohne eigenes Dashboard. */
  const latest = () => Object.values(ud || {}).filter((x) => x?.central).sort((a, b) => (b.t || 0) - (a.t || 0))[0] || null;
  if (W.document) (function sub(n) { const c = host()?.document.querySelector("home-assistant")?.hass?.connection; if (!c) return n < 60 && setTimeout(sub, 500, n + 1); c.subscribeMessage((m) => { if (!W.document) return; ud = m.value || {}; W.dispatchEvent(new Event("ha-design-store")); ping(); }, { type: "frontend/subscribe_user_data", key: "hc_glass" }).then((un) => { if (host() !== W) W.addEventListener("pagehide", () => un?.(), { once: true }); }).catch(() => {}); })(0);
  W.addEventListener?.("location-changed", () => setTimeout(ping, 60));
  // Standard: flach in den Farben von Bubble Card, sonst denen des Themes
  const FACE = "var(--bubble-button-main-background-color,var(--bubble-main-background-color,var(--background-color-2,var(--secondary-background-color,var(--card-background-color,#282828)))))", KNOB = "var(--bubble-sub-button-background-color,var(--bubble-icon-background-color,var(--bubble-secondary-background-color,var(--card-background-color,var(--ha-card-background,#1c1c1c)))))";
  const flat = (o) => (o.box ? `${o.box}{background:${FACE}!important;border:0!important;box-shadow:none!important;-webkit-backdrop-filter:var(--ha-card-backdrop-filter,none)!important;backdrop-filter:var(--ha-card-backdrop-filter,none)!important}` : "") + (o.btn ? `${o.btn}{background:${KNOB}!important}` : "");
  /** Regeln je Karte. o: box Flächen, btn ruhige Knöpfe, on aktive Knöpfe, ico Symbolkreise, fill Reglerstand, color Farbe, extra(style). */
  function css(d, o = {}) {
    const n = norm(d), s = n.style; if (s === "none") return flat(o) + (o.extra?.(s, n) || ""); const V = vars(n); let r = `:host{${Object.entries(V).map(([k, v]) => `${k}:${v}`).join(";")};color:var(--primary-text-color)}`;
    const L = bright(s), G = glass(s), a = n.alpha, C = `var(--ha-c,${o.color || (s === "glow" ? "#fff" : "transparent")})`, mix = (c, p) => `color-mix(in srgb,${c} ${p}%,transparent)`, I = "var(--primary-text-color)", imp = "!important";
    // Milchglas-Kante und Schimmer wie in Rondo
    const rim = L ? "inset 0 1px 0 rgba(255,255,255,.95),inset 0 0 0 1px rgba(20,30,50,.05),0 1px 5px rgba(30,40,60,.07)" : `inset 0 1px 0 rgba(255,255,255,.15),inset 0 0 0 1px ${mix(I, 7)}`, sheen = L ? `linear-gradient(160deg,rgba(255,255,255,.6),transparent 55%,${mix(I, 4)})` : `linear-gradient(160deg,${mix(I, 8)},${mix(I, 1.5)} 55%,${mix(I, 4)})`;
    const face = s === "dark" ? P.dark[0] : s === "light" ? "#fff" : `rgba(16,18,25,${a})`, shine = `radial-gradient(150px 90px at 24px 24px,${mix(C, 26)},transparent),radial-gradient(60% 70% at 100% 100%,${mix(C, 14)},transparent),${sheen},${face}`;
    const area = { dark: [shine, rim], light: [shine, rim], frosted: [V["--ha-card-background"], "none"], frosted_light: [V["--ha-card-background"], "none"], liquid: [GLASS.face(a), GLASS.rim], glow: [`radial-gradient(600px 220px at 0 0,${mix(C, 34)},transparent 65%),linear-gradient(135deg,${mix(C, 16)},${mix(C, 8)}),${face}`, `inset 0 0 0 1px ${mix(C, 30)},0 0 16px ${mix(C, 16)}`] }[s];
    if (o.solid) r += `${o.solid}{background:var(--ha-card-background)${imp};color:var(--primary-text-color)${imp}}`;
    if (o.box && area) r += `${o.box}{background:${area[0]}${imp};box-shadow:${area[1]}${imp};border:0${imp};-webkit-backdrop-filter:${V["--ha-card-backdrop-filter"]}${imp};backdrop-filter:${s === "liquid" ? `var(--ha-lens,${V["--ha-card-backdrop-filter"]})` : V["--ha-card-backdrop-filter"]}${imp}${s === "liquid" ? ";text-shadow:" + GLASS.ink : ""}}`;
    if (o.btn && area) r += `${o.btn}{background:${V["--bubble-sub-button-background-color"]}${imp}}`;
    if (o.ico && o.color && s !== "mirror") r += `${o.ico}{background:color-mix(in srgb,${C} 22%,${s === "oled" ? "#1c1d21" : V["--bubble-sub-button-background-color"]})${imp}}`;
    if (s === "mirror" && o.box) r += `${o.box}{border:0!important;box-shadow:inset 0 0 0 1px ${P[s][4]}!important}`;
    // Fenster wie in Rondo: Glas scheint durch, OLED und Spiegel sind reines Schwarz
    const pane = s === "frosted" ? [`rgba(22,24,28,${a})`, `blur(${n.blur}px)`, "none"] : s === "frosted_light" ? [`rgba(255,255,255,${Math.max(0.45, a)})`, `blur(${n.blur}px)`, "none"] : s === "liquid" ? [`linear-gradient(135deg,rgba(255,255,255,.1),transparent 45%),rgba(16,18,24,.55)`, "blur(30px) saturate(1.6)", GLASS.rim] : G ? [`${sheen},rgba(14,16,22,.74)`, "blur(34px) saturate(1.4)", rim] : s === "dark" || s === "light" ? [`${sheen},${L ? "#f1f3f6" : "#0f1013"}`, "none", `${rim},0 20px 60px rgba(0,0,0,.5)`] : ["#000", "none", "none"];
    r += `dialog{${FROST.off};background:${pane[0]}${imp};-webkit-backdrop-filter:${pane[1]};backdrop-filter:${pane[1]};box-shadow:${pane[2]}}`; if (s.startsWith("frosted")) r += `dialog::backdrop{background:rgba(0,0,0,.2)${imp}}`;
    // OLED: flach und rahmenlos. Nur was eingeschaltet ist, bekommt eine Fläche.
    if (s === "oled") { if (o.box) r += `${o.box}{background:none!important;box-shadow:none!important;border:0!important}`; if (o.btn) r += `${o.btn}{background:none!important;box-shadow:none!important}`; }
    if (s === "mirror") { const c = o.color || "currentColor"; if (o.box) r += `${o.box}{background:none!important}`; if (o.ico) r += `${o.ico}{background:none!important}`; if (o.btn) r += `${o.btn}{background:none!important;box-shadow:inset 0 0 0 1px #34363c!important}`; if (o.on) r += `${o.on}{background:none!important;color:${c}!important;box-shadow:inset 0 0 0 1.5px ${c}!important}`; if (o.fill) r += `${o.fill}{background:linear-gradient(90deg,transparent,color-mix(in srgb,${o.fillColor || c} 26%,transparent))!important;box-shadow:inset 0 -2px 0 ${o.fillColor || c}!important}`; }
    return r + (o.extra?.(s, n) || "");
  }
  // Lichtbrechung am Rand: Verschiebungskarte passend zur Größe der Fläche. Das kann nur Chromium, sonst bleibt klares Glas ohne Verzerrung.
  const maps = new Map();
  function bend(w, h, r) {
    const key = `${w}x${h}x${r}`; if (maps.has(key)) return maps.get(key); if (maps.size > 80) maps.delete(maps.keys().next().value);
    const box = `x="0" y="0" height="${h}" width="${w}"`, e = 4, k = 100, c = 3, svg = (x) => "data:image/svg+xml;utf8," + encodeURIComponent(`<svg height="${h}" width="${w}" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">${x}</svg>`), p = (n) => [Math.ceil((r / n) * 15), Math.floor(100 - (r / n) * 15)], [y1, y2] = p(h), [x1, x2] = p(w);
    const map = svg(`<style>.m{mix-blend-mode:screen}</style><defs><linearGradient id="Y" x1="0" x2="0" y1="${y1}%" y2="${y2}%"><stop offset="0%" stop-color="#0F0"/><stop offset="100%" stop-color="#000"/></linearGradient><linearGradient id="X" x1="${x1}%" x2="${x2}%" y1="0" y2="0"><stop offset="0%" stop-color="#F00"/><stop offset="100%" stop-color="#000"/></linearGradient></defs><rect ${box} fill="#808080"/><g filter="blur(2px)"><rect ${box} fill="#000080"/><rect ${box} fill="url(#Y)" class="m"/><rect ${box} fill="url(#X)" class="m"/><rect x="${e}" y="${e}" height="${h - 2 * e}" width="${w - 2 * e}" fill="#808080" rx="${r}" ry="${r}" filter="blur(${e}px)"/></g>`);
    const ch = (n, i) => `<feDisplacementMap in="SourceGraphic" in2="map" scale="${k + c * n}" xChannelSelector="R" yChannelSelector="G"/><feColorMatrix type="matrix" values="${[0, 1, 2].map((j) => (j === i ? [0, 1, 2, 3, 4].map((q) => (q === i ? 1 : 0)).join(" ") : "0 0 0 0 0")).join(" ")} 0 0 0 1 0" result="c${i}"/>`;
    const url = svg(`<defs><filter id="g" color-interpolation-filters="sRGB"><feImage ${box} href="${map}" result="map"/>${ch(2, 0)}${ch(1, 1)}${ch(0, 2)}<feBlend in="c0" in2="c1" mode="screen"/><feBlend in2="c2" mode="screen"/></filter></defs>`) + "#g";
    maps.set(key, url); return url;
  }
  // Lichtbrechung kostet Leistung. Ruckelt ein Gerät damit, bleibt dort klares Glas ohne Verzerrung (localStorage „ha-lens“: on, off, slow).
  const mem = (v) => { try { if (v) W.localStorage.setItem("ha-lens", v); return W.localStorage.getItem("ha-lens"); } catch (e) { return v; } };
  let strong = mem() !== "off" && mem() !== "slow", probed = false; const benders = new Set();
  const probe = () => {
    if (probed || mem() === "on" || !W.requestAnimationFrame) return; probed = true;
    setTimeout(() => { let n = 0; const t = performance.now(), f = () => { if (document.hidden) { probed = false; return; } n++; const d = performance.now() - t; if (d < 3000) requestAnimationFrame(f); else if (n / d * 1000 < 24) { strong = false; mem("slow"); for (const k of benders) k(); } }; if (document.hidden) probed = false; else requestAnimationFrame(f); }, 2500);
  };
  /** Flächen (sel) im root mit der Lichtbrechung versorgen, solange on() gilt. Gibt eine Funktion zum Auffrischen zurück. */
  function lens(root, sel, on) {
    if (!CHROMIUM || !root || !sel || !W.ResizeObserver) return () => {}; let t = 0, mo, seen = new WeakMap();
    const run = () => {
      t = 0; const act = strong && on(), els = root.querySelectorAll(sel);
      if (!act) { if (mo) { mo.disconnect(); mo = undefined; ro.disconnect(); seen = new WeakMap(); for (const e of els) e.style.removeProperty("--ha-lens"); } return; }
      probe(); if (!mo) { mo = new MutationObserver(kick); mo.observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class"] }); }
      for (const e of els) {
        const w = Math.round(e.offsetWidth), h = Math.round(e.offsetHeight); if (!seen.has(e)) { seen.set(e, ""); ro.observe(e); } if (w < 24 || h < 24 || w * h > 120000) { if (e.style.getPropertyValue("--ha-lens")) e.style.removeProperty("--ha-lens"); continue; }
        const r = Math.round(Math.min(parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0, h / 2, w / 2)), k = `${w}x${h}x${r}`; if (seen.get(e) === k && e.style.getPropertyValue("--ha-lens")) continue;
        seen.set(e, k); e.style.setProperty("--ha-lens", `${GLASS.blur(now().blur)} url("${bend(w, h, r)}")`);
      }
    }, kick = () => { if (!t) t = setTimeout(run, 60); }, ro = new ResizeObserver(kick);
    benders.add(kick); kick(); return kick;
  }
  /** Karte anschließen: el braucht einen Shadow Root. get liefert die eigene Wahl der Karte oder „auto“. */
  function attach(el, get, o = {}) {
    const root = o.root || el.shadowRoot, sh = root && new CSSStyleSheet(); let last, keys = [], cur; if (root) root.adoptedStyleSheets = [...root.adoptedStyleSheets, sh]; const bent = lens(root, o.box, () => cur === "liquid"); pane(root, o.box);
    const f = () => { const own = get?.(), n = own && own !== "auto" && LIST.includes(own) ? { ...now(), style: own } : now(), k = JSON.stringify(n); if (k === last) return; last = k; cur = n.style; bent(); if (sh) sh.replaceSync(css(n, o)); else { for (const x of keys) el.style.removeProperty(x); const V = vars(n); keys = Object.keys(V); for (const x of keys) el.style.setProperty(x, V[x]); } el.dataset.design = n.style; o.changed?.(n.style); }, sc = el.setConfig;
    // Attribute darf ein Element erst nach dem Erzeugen bekommen. Eine Änderung im Karten-Editor wirkt sofort.
    if (sc) el.setConfig = function (c) { const x = sc.call(this, c); queueMicrotask(f); return x; };
    el._haDesign = f; all.add(new WeakRef(el)); queueMicrotask(f); return f;
  }
  const lang = (l) => (String(l || W.document?.documentElement.lang || "de").startsWith("de") ? "de" : "en"), options = (l) => ["auto", ...LIST.slice(1)].map((value) => ({ value, label: NAMES[lang(l)][value] })), field = (l) => ({ name: "design", selector: { select: { mode: "dropdown", options: options(l) } } });
  return (W.__haDesign = { v: 5, FROST, pane, LIST, NAMES, vars, bg, css, now, set, stored, save, fallback, attach, options, field, glass, bright, norm, lens, GLASS, latest, host, background: picture });
})();
// <<< ha-design

// Anschluss dieser Karte an die gemeinsamen Designs
const hcDesign = (el) => HA_DESIGN.attach(el, () => el._config?.design || el._config?.glass?.style, { box: ".pill,.box", btn: ".qb:not(.on),.qstep,.sub:not(.on):not(.danger),.seg,.vsw,.tile:not(.on),.abtn:not(.pri),.ctile:not(.on),.sgrp button:not(.on)", on: ".qb.on,.sub.on,.tile.on,.abtn.pri,.seg button.on,.ctile.on,.sgrp button.on", ico: ".ico", fill: ".pill .fill", color: "var(--hc-accent)", extra: (s) => ".pill:has(.ico.idle),.pill:has(.ico.off){--ha-c:var(--secondary-text-color)}" + (s === "oled" ? ":host{--hc-s1:transparent}" : ""),
  changed: () => { el._sig = ""; el._hass && el._config && el._update?.(true); } });
const STYLE = `
:host{display:block;--hc-accent:#ff8a3d;--hc-text:var(--primary-text-color,#f2f3f5);--hc-muted:var(--secondary-text-color,#a0a6af);
--hc-card:var(--hc-glass-bg,var(--bubble-main-background-color,var(--ha-card-background,var(--card-background-color,#1c1e22))));
--hc-s1:rgba(var(--rgb-primary-text-color,242,243,245),.07);--hc-s2:rgba(var(--rgb-primary-text-color,242,243,245),.11);
--hc-line:rgba(var(--rgb-primary-text-color,242,243,245),.18);--hc-line2:rgba(var(--rgb-primary-text-color,242,243,245),.26);
--hc-deep:rgba(0,0,0,.28);--hc-cupline:rgba(var(--rgb-primary-text-color,242,243,245),.75);
--hc-ok:#3fbf8f;--hc-warn:#ffb547;--hc-bad:#ff6b6b;--hc-radius:var(--bubble-border-radius,28px);
font-family:var(--paper-font-body1_-_font-family,inherit);color:var(--hc-text)}
*{box-sizing:border-box}
button{font:inherit;color:inherit}
.wrap{display:flex;flex-direction:column;gap:12px}
.box{border:var(--hc-glass-border,0);box-shadow:var(--hc-glass-shadow,none);background:var(--hc-card);-webkit-backdrop-filter:var(--hc-glass-filter,none);backdrop-filter:var(--hc-glass-filter,none);border-radius:var(--hc-radius);padding:16px;display:flex;flex-direction:column;gap:12px}
.lbl{font-size:12px;color:var(--hc-muted);font-weight:500}
.row{display:flex;align-items:center;gap:10px}
.sp{flex:1;min-width:0}
.pill{position:relative;overflow:hidden;display:flex;align-items:center;gap:12px;background:var(--hc-card);-webkit-backdrop-filter:var(--hc-glass-filter,none);backdrop-filter:var(--hc-glass-filter,none);border-radius:32px;padding:8px;min-height:60px;cursor:pointer;border:0;width:100%;text-align:left}
.pill.compact{min-height:50px;padding:5px;gap:10px;border-radius:var(--bubble-border-radius,28px);border:var(--hc-glass-border,var(--bubble-border,0.8px solid rgba(120,120,120,.18)));background:var(--hc-glass-bg,var(--bubble-button-main-background-color,var(--bubble-main-background-color,var(--background-color-2,var(--secondary-background-color,var(--hc-card))))));box-shadow:var(--hc-glass-shadow,none)}
.pill.compact .ico{width:38px;height:38px}
.pill.compact .ico svg{width:20px;height:20px}
:host{container-type:inline-size;position:relative}
.confirm .sub.danger{background:#ff453a;color:#fff;border-color:transparent}
.confirm{position:absolute;z-index:21;display:flex;flex-direction:column;gap:12px;padding:14px;background:#1d1f24 !important;opacity:1;border:0.8px solid var(--hc-line2);border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.5);animation:ddin .14s ease-out;color:var(--hc-text)}
.confirm .ct{font-weight:700;font-size:14px;margin-bottom:2px}.confirm > .row > svg{color:var(--hc-accent);flex:none;margin-top:1px}
.confirm .sub.on{background:var(--hc-accent);color:#141414;gap:6px}
.ddm{position:absolute;z-index:20;display:flex;flex-direction:column;gap:2px;padding:6px;overflow-y:auto;background:var(--bubble-main-background-color,var(--hc-card));background-color:var(--card-background-color,#1c1e22);border:0.8px solid var(--hc-line2);border-radius:18px;box-shadow:0 10px 30px rgba(0,0,0,.45);backdrop-filter:blur(12px);animation:ddin .14s ease-out}
@keyframes ddin{from{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:none}}
.ddi{display:flex;align-items:center;justify-content:space-between;gap:12px;min-height:40px;padding:0 12px;border:0;border-radius:12px;background:transparent;color:var(--hc-text);font:inherit;font-size:14px;font-weight:500;text-align:left;cursor:pointer;white-space:nowrap}
.ddi:hover,.ddi:focus-visible{background:var(--hc-s2);outline:none}
.ddi.on{background:color-mix(in srgb,var(--hc-accent) 22%,transparent);color:color-mix(in srgb,var(--hc-accent) 55%,var(--hc-text));font-weight:600}
.qs{position:relative;display:flex;align-items:center;gap:5px;margin-left:auto;flex:none;z-index:1}
.qb{position:relative;height:36px;min-width:36px;border-radius:18px;border:0;background:var(--bubble-sub-button-background-color,var(--bubble-secondary-background-color,var(--card-background-color,var(--hc-s2))));color:var(--hc-text);display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 10px;cursor:pointer;font:inherit;font-size:13px;font-weight:600}
.qb.on{background:var(--hc-accent);color:#141414}
.qsel select{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;font-size:16px}
.qstep{padding:0 2px;gap:0;cursor:default}
.qstep button{width:28px;height:36px;border:0;background:transparent;color:inherit;display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:18px}
.qstep .stepval{min-width:38px;text-align:center;font-variant-numeric:tabular-nums}
.pill.compact .txt{min-width:64px;flex:1}
@container (max-width: 290px){.qlow{display:none}}
@container (max-width: 380px){.pill:not(.compact) > .badge{display:none}}
@container (max-width: 360px){.qstep button{width:22px}.qstep .stepval{min-width:30px}.qb{padding:0 6px}.pill.compact .txt .name{font-size:14px}.pill.compact:has(.qs) .val{display:none}}
.pill .fill{position:absolute;left:0;top:0;bottom:0;background:color-mix(in srgb,var(--hc-accent) 16%,transparent);transition:width 1s linear}
.pill .pbar{position:absolute;left:26px;right:26px;bottom:1px;height:3px;border-radius:3px;background:color-mix(in srgb,var(--hc-accent) 18%,transparent);overflow:hidden;pointer-events:none}
.pill .pbar i{display:block;height:100%;border-radius:3px;background:var(--hc-accent);box-shadow:0 0 6px color-mix(in srgb,var(--hc-accent) 60%,transparent);transition:width 1s linear}
.pill .pbar.paused i{background:repeating-linear-gradient(-45deg,var(--hc-accent) 0 6px,color-mix(in srgb,var(--hc-accent) 55%,transparent) 6px 12px)}
.ico{position:relative;width:44px;height:44px;border-radius:50%;display:flex;align-items:center;justify-content:center;flex:none;background:color-mix(in srgb,var(--hc-accent) 22%,transparent);color:var(--hc-accent)}
.pill.compact .ico.idle{background:var(--bubble-icon-background-color,var(--bubble-secondary-background-color,var(--card-background-color,#000)));color:var(--primary-text-color,#e1e1e1)}
.pill.compact .name{font-size:14px;font-weight:700;line-height:18px}.pill.compact .state{font-size:12.5px}
.ico.off{background:color-mix(in srgb,var(--hc-accent) 12%,transparent);color:color-mix(in srgb,var(--hc-accent) 65%,var(--hc-muted))}
.txt{position:relative;flex:1;min-width:0;display:flex;flex-direction:column}
.name{font-size:15px;font-weight:600;line-height:20px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.state{font-size:13px;color:var(--hc-muted);line-height:18px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.val{position:relative;font-size:15px;font-weight:700;color:var(--hc-accent);padding:0 6px;white-space:nowrap}
.val.vt{display:inline-flex;align-items:center;gap:4px}.val.vt svg{flex:none;opacity:.85}
.zones{gap:12px}.zrow{display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center}
.zrow .zt{display:flex;flex-direction:column;gap:2px;min-width:0}.zrow .zt b{font-size:15px}
.zrow .zv{display:flex;align-items:center;gap:5px;color:var(--hc-accent)}.zrow .zv b{font-size:17px}
.zbar{grid-column:1/-1;height:6px;border-radius:3px;background:var(--hc-s2);overflow:hidden}.zbar i{display:block;height:100%;background:var(--hc-accent);border-radius:3px;transition:width .6s}
.sub{position:relative;height:44px;min-width:44px;border-radius:22px;background:var(--hc-s2);border:0;display:inline-flex;align-items:center;justify-content:center;gap:6px;padding:0 14px;font-size:13px;font-weight:600;cursor:pointer;flex:none}
.sub.on{background:color-mix(in srgb,var(--hc-accent) 28%,transparent);color:var(--hc-accent)}
.sub.small{height:32px;padding:0 10px;font-weight:500}
.badge{display:inline-flex;align-items:center;gap:4px;height:22px;padding:0 8px;border-radius:11px;font-size:11px;font-weight:700;letter-spacing:.04em;flex:none;position:relative}
.b-local{background:rgba(54,207,196,.18);color:#36cfc4}.b-cloud{background:var(--hc-s2);color:var(--hc-muted)}
.b-both{background:color-mix(in srgb,var(--hc-accent) 20%,transparent);color:var(--hc-accent)}.b-offline{background:rgba(255,107,107,.18);color:var(--hc-bad)}
.b-demo{background:rgba(157,140,255,.2);color:#b3a6ff}
.iseg{display:flex;flex-direction:column;gap:6px}.iseg .ival{font-size:13px;font-weight:600;color:var(--hc-text)}
.seg.icn button{min-width:40px;height:44px;padding:0 6px;display:flex;align-items:center;justify-content:center}
.icoff{position:relative;display:inline-flex;opacity:.55}.icoff::after{content:"";position:absolute;left:-2px;right:-2px;top:50%;height:2px;background:currentColor;transform:rotate(-45deg)}
.icpair{display:inline-flex;align-items:center;gap:1px}.icpair b{font-size:12px;font-weight:700;margin:0 1px}
.climrow{display:grid;grid-template-columns:minmax(150px,1fr) auto;gap:8px;align-items:stretch}
.ctiles{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;align-content:center}
.ctile{width:58px;height:58px;border:0;border-radius:16px;background:var(--hc-s2);color:var(--hc-muted);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;cursor:pointer;font-size:9.5px;font-weight:600;padding:0}
.ctile span{white-space:nowrap}.ctile.on{background:var(--hc-accent);color:#141414}.ctile:disabled{opacity:.4}
@container (max-width:330px){.climrow{grid-template-columns:1fr}.ctiles{justify-content:flex-start}}
.plannext .row > svg{color:var(--hc-accent);flex:none}.plannext{gap:10px}
.planbox{border:1.5px solid var(--hc-accent)}.planbox .sub.on{background:var(--hc-accent);color:#141414;gap:6px}.planbox .sub:disabled{opacity:.45}.planbox .ct{font-weight:700;font-size:14px}.planbox > .row > svg{color:var(--hc-accent);flex:none}
.planwhen{display:flex;align-items:center;justify-content:space-between;gap:10px}.planin{background:var(--hc-s2);color:var(--hc-text);border:0;border-radius:14px;padding:10px 12px;font:inherit;font-size:14px;color-scheme:dark}
.grid3s{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}.grid3s .sub{gap:5px;padding:0 6px;font-size:13px}
.brw{display:inline-flex;gap:3px;margin-left:4px}.brw i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.18)}.brw i.on{background:linear-gradient(135deg,#f3c27a,#9a5a1c)}
.cam{position:relative;border-radius:var(--hc-radius);overflow:hidden;background:#111;aspect-ratio:16/9;max-height:70vh;width:100%;cursor:pointer}
.cam img{width:100%;height:100%;object-fit:cover;display:block}
.cam .ph{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:#a0a6af;font-size:13px}
.cam .tl{position:absolute;left:12px;top:12px}.cam .tr{position:absolute;right:12px;top:12px}
.cam .bl{position:absolute;left:12px;bottom:12px}.cam .camrf{position:absolute;right:12px;bottom:12px;background:rgba(0,0,0,.55);color:#fff}
.cam.map{aspect-ratio:auto;background:var(--hc-deep);cursor:default}
.mapw{position:relative;width:100%;line-height:0}
.mapw img{width:100%;height:auto;object-fit:contain;display:block;max-height:420px}
.mapsvg{position:absolute;inset:0;width:100%;height:100%}
.mapsvg polygon{fill:transparent;stroke:transparent;stroke-width:6;cursor:pointer;transition:fill .2s}
.mapsvg polygon.on{fill:color-mix(in srgb,var(--hc-accent) 30%,transparent);stroke:var(--hc-accent)}
.mlabels{position:absolute;inset:0;pointer-events:none}
.mlabel{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;line-height:1;white-space:nowrap;border:1px solid rgba(255,255,255,.25);background:rgba(20,20,20,.62);color:#fff;border-radius:12px;padding:5px 9px;font-size:11px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:4px;backdrop-filter:blur(4px)}
.mlabel:not([style]){visibility:hidden}
.mlabel:not(.on) svg{opacity:0}
.mlabel.on{background:var(--hc-accent);color:#141414;border-color:transparent}
.cam.map .camrf{right:10px;bottom:10px}
.cam.stale{cursor:default;background:var(--hc-card)}
.cambar{margin-top:8px}
.lockwrap{display:flex;flex-direction:column;gap:10px}
.locknote{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;background:var(--hc-s1);font-size:13px;line-height:1.35;color:var(--hc-muted)}.locknote b{color:var(--hc-text,inherit);font-weight:600}
.camnote{display:flex;align-items:center;gap:6px;margin-top:8px;font-size:12px;color:var(--hc-muted)}
.recdot{flex:none;width:8px;height:8px;border-radius:50%;background:#ff3b30;animation:hcrec 1.2s ease-in-out infinite}@keyframes hcrec{50%{opacity:.25}}
.camhint{display:flex;align-items:flex-start;gap:12px;padding:14px;border-radius:var(--hc-radius);background:var(--hc-card);color:var(--hc-muted)}
.camhint>svg{flex:none;margin-top:2px;color:var(--hc-accent,currentColor)}
.camhint .t{flex:1;display:flex;flex-direction:column;gap:6px;font-size:13px;line-height:1.35}
.camhint .t b{color:var(--hc-text,inherit);font-size:14px}
.camhint .t a{align-self:flex-start;text-decoration:none;margin-top:4px}
.camhint .x{flex:none;width:30px;height:30px;padding:0;display:flex;align-items:center;justify-content:center}.cam.stale .ph{color:var(--hc-muted);text-align:center;padding:12px}
.banner{background:color-mix(in srgb,var(--hc-accent) 12%,var(--hc-card));box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--hc-accent) 55%,transparent)}
.btitle{font-size:12px;color:var(--hc-accent);font-weight:600}.btext{font-size:16px;font-weight:700}
.hero{display:flex;align-items:center;gap:16px}
.ring{position:relative;width:168px;height:168px;flex:none}
.ring>svg{position:absolute;left:0;top:0}
.ring>.inner{position:absolute;left:24px;top:24px;width:120px;height:120px}
.ring .ringtxt{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center}
.info{flex:1;min-width:0;display:flex;flex-direction:column;gap:10px}
.big{font-size:26px;font-weight:700;line-height:1.1}
.mid{font-size:16px;font-weight:600}
.paused *{animation-play-state:paused!important}
.seg{display:flex;background:var(--hc-s2);border-radius:22px;padding:2px;gap:2px;overflow-x:auto;scrollbar-width:none}
.seg::-webkit-scrollbar{display:none}
.seg button{flex:1 0 auto;min-width:44px;height:40px;border:0;border-radius:20px;background:transparent;color:var(--hc-muted);font-size:13px;font-weight:500;cursor:pointer;padding:0 10px;white-space:nowrap}
.seg button.on{background:var(--hc-accent);color:#141414;font-weight:600}
.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-content:start}
.tiles.scroll{max-height:290px;overflow-y:auto;padding-right:6px;scrollbar-width:thin;scrollbar-color:var(--hc-line2) transparent}
.tiles.scroll::-webkit-scrollbar{width:6px}.tiles.scroll::-webkit-scrollbar-thumb{background:var(--hc-line2);border-radius:3px}
.tile{min-height:90px;border-radius:20px;border:0;background:var(--hc-s2);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;font-size:12px;font-weight:600;cursor:pointer;padding:8px;text-align:center;line-height:1.2}
.disp{position:relative}
.vsw{display:flex;gap:2px;padding:2px;border-radius:14px;background:var(--hc-s1)}
.vsw button{width:32px;height:26px;border:0;border-radius:12px;background:transparent;color:var(--hc-muted);display:flex;align-items:center;justify-content:center;cursor:pointer}
.vsw button.on{background:var(--hc-s2);color:var(--hc-text)}
.pbadge{position:absolute;left:8px;top:8px;z-index:1;display:inline-flex;align-items:center;gap:5px;height:22px;padding:0 8px;border-radius:11px;background:rgba(12,13,15,.62);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);color:#fff;font-size:10.5px;font-weight:700;letter-spacing:.1px;box-shadow:0 1px 4px rgba(0,0,0,.35);pointer-events:none;white-space:nowrap;max-width:calc(100% - 16px);overflow:hidden}
.pbadge svg{flex:none}.pdon{display:inline-flex;gap:3px}.pdon i{width:7px;height:7px;border-radius:50%;background:rgba(255,255,255,.28)}.pdon i.on{background:#e0574a}
.tile .pv .pbadge{left:5px;top:5px;height:19px;padding:0 6px;font-size:9.5px}
.dpk{display:flex;flex-direction:column;gap:10px;padding:12px;margin:2px 0 10px;border-radius:18px;background:var(--hc-s2)}
.dpk-t{display:flex;gap:10px;align-items:flex-start;font-size:13px}.dpk-t > svg{color:var(--hc-accent);flex:none;margin-top:1px}
.dpk-t b{display:block;font-size:13.5px;margin-bottom:2px}.dpk-t small{display:block;color:var(--hc-muted);font-size:12px;line-height:1.35}
.dpk-b{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}.dpk-b .sub.on{background:var(--hc-accent);color:#141414;gap:6px}
.dpk-bar{height:5px;border-radius:3px;background:rgba(255,255,255,.08);overflow:hidden}.dpk-bar i{display:block;height:100%;background:var(--hc-accent);transition:width .3s}
.sgrp{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;padding:0 0 10px;margin:0 -2px}
.sgrp::-webkit-scrollbar{display:none}
.sgrp button{flex:none;height:30px;padding:0 12px;border-radius:15px;border:0;background:var(--hc-s2);color:var(--hc-muted);font:inherit;font-size:12px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:background .2s,color .2s}
.sgrp button small{font-size:10.5px;font-weight:700;opacity:.6}
.sgrp button.on{background:var(--hc-accent);color:#141414}
.swrap{position:relative}
.strack{display:flex;gap:10px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:2px;outline:none;overscroll-behavior-x:contain}
.strack::-webkit-scrollbar{display:none}
.sc{flex:0 0 43%;scroll-snap-align:start;border:0;padding:0;border-radius:20px;overflow:hidden;background:#0a0a0b;color:#f4f5f7;position:relative;cursor:pointer;text-align:left;font:inherit;aspect-ratio:1/1.08;box-shadow:0 6px 18px rgba(0,0,0,.35);transition:transform .2s ease,box-shadow .2s ease}
.sc:active{transform:scale(.97)}
.si{position:absolute;inset:0;background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--hc-accent) 16%,#202227),#0a0a0b 72%)}
.sc.ph .si{background:#000}
.si > svg,.sfb svg{position:absolute;left:14%;top:8%;width:72%;height:72%}
.si img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform .5s ease}
.sc:hover .si img{transform:scale(1.04)}
.sfb{display:none}.si.noimg .sfb{display:block}
.st{position:absolute;left:0;right:0;bottom:0;padding:34px 12px 11px;background:linear-gradient(180deg,transparent,rgba(0,0,0,.6) 45%,rgba(0,0,0,.88));display:flex;flex-direction:column;gap:3px}
.st b{font-size:14px;font-weight:700;line-height:1.15;letter-spacing:-.1px}
.st small{font-size:11.5px;font-weight:600;color:#c8cbd0;display:flex;align-items:center;gap:5px}
.sc.on{box-shadow:inset 0 0 0 2.5px var(--hc-accent),0 6px 18px rgba(0,0,0,.35)}
.ck{position:absolute;top:9px;right:9px;width:26px;height:26px;border-radius:50%;background:var(--hc-accent);color:#141414;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,.4)}
.snav{position:absolute;top:50%;left:6px;z-index:2;width:34px;height:34px;margin-top:-17px;border-radius:50%;border:0;background:rgba(20,21,24,.72);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);color:#fff;display:none;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 2px 10px rgba(0,0,0,.45)}
.snav svg{transform:rotate(90deg)}.snav.next{left:auto;right:6px}.snav.next svg{transform:rotate(-90deg)}
@media (hover:hover){.swrap:hover .snav{display:flex}}
.flag{width:14px;height:14px;border-radius:50%;box-shadow:0 0 0 1px rgba(255,255,255,.3)}
@container (min-width: 560px){.sc{flex-basis:30%}}
@container (min-width: 820px){.sc{flex-basis:23%}}
.tiles.pvmode .tile{padding:0 0 8px;justify-content:flex-start;overflow:hidden;min-height:122px;gap:6px}
.tiles.pvmode.scroll{max-height:400px}
.tile .pv{position:relative;width:100%;height:78px;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 42%,color-mix(in srgb,var(--hc-accent) 18%,transparent),transparent 68%),rgba(0,0,0,.22);flex:none}
.tile .pv svg{width:70px;height:70px}
.tile .pv img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.tiles.pvmode .tile span,.tiles.pvmode .tile small{padding:0 6px}
.tile.on{background:color-mix(in srgb,var(--hc-accent) 22%,transparent);box-shadow:inset 0 0 0 2px var(--hc-accent)}
.tile span{overflow-wrap:anywhere;hyphens:auto}
.tile small{font-size:10px;font-weight:500;color:var(--hc-muted);overflow-wrap:anywhere;hyphens:auto;max-width:100%}
.search{display:flex;align-items:center;gap:10px;height:48px;border-radius:24px;background:var(--hc-s2);padding:0 16px}
.search input{flex:1;min-width:0;height:44px;border:0;background:transparent;color:var(--hc-text);font:inherit;font-size:15px;outline:none}
.list{display:flex;flex-direction:column;gap:6px;max-height:300px;overflow-y:auto}
.morebtn{align-self:center;border:0;background:transparent;color:var(--hc-muted);font-size:13px;font-weight:600;display:inline-flex;align-items:center;gap:4px;min-height:36px;padding:0 12px;border-radius:18px;cursor:pointer}
.morebtn:hover{background:var(--hc-s1)}
.morebtn.up svg{transform:rotate(180deg)}
.item{min-height:52px;border-radius:16px;border:0;background:var(--hc-s2);display:flex;align-items:center;gap:12px;padding:8px 14px 8px 8px;font-size:14px;text-align:left;cursor:pointer;width:100%}
.item.on{background:color-mix(in srgb,var(--hc-accent) 16%,transparent);box-shadow:inset 0 0 0 2px var(--hc-accent)}
.item .ii{width:36px;height:36px;border-radius:12px;background:var(--hc-s2);display:flex;align-items:center;justify-content:center;flex:none;color:var(--hc-accent)}
.item .il{flex:1;min-width:0;display:flex;flex-direction:column}
.item .il span:first-child{font-weight:600}
.stepper{display:flex;align-items:center;justify-content:space-between;gap:8px}
.stepbtn{width:44px;height:44px;border-radius:50%;border:0;background:var(--hc-s2);display:flex;align-items:center;justify-content:center;cursor:pointer}
.stepval{font-size:18px;font-weight:700;text-align:center;flex:1;white-space:nowrap}
.grid2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}
.grid2s{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.chips{display:flex;flex-wrap:wrap;gap:8px}
.hcg{gap:10px}
.hcg .ghead{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap}
.hcg .gtabs{flex:1 1 auto;min-width:0}
.hcg .gtabs button.on{color:#141414}
.hcg .grange{flex:none}.hcg .grange button{height:32px;min-width:40px;font-size:12px}.hcg .gtabs button{height:32px;font-size:12px}
.hcg .gchart{position:relative;height:120px;margin-top:4px}
.hcg .gchart svg{width:100%;height:100%;display:block;overflow:visible}
.hcg .gchart .grid{stroke:var(--hc-line2);stroke-width:1;vector-effect:non-scaling-stroke;stroke-dasharray:2 4}
.hcg .gy{position:absolute;left:0;font-size:11px;color:var(--hc-muted);background:var(--hc-card);padding:0 4px;border-radius:6px;line-height:16px}
.hcg .gy.top{top:-2px}.hcg .gy.bot{bottom:-2px}
.hcg .gdot{position:absolute;width:9px;height:9px;border-radius:50%;transform:translate(-50%,-50%);box-shadow:0 0 0 3px var(--hc-card)}
.hcg .gx{position:relative;height:14px;font-size:11px;color:var(--hc-muted)}
.hcg .gx span{position:absolute;top:0;white-space:nowrap}
.hcg .gstats{display:flex;gap:8px}
.hcg .gstats>div{flex:1;background:var(--hc-s1);border-radius:14px;padding:8px 10px;display:flex;flex-direction:column;gap:2px;min-width:0}
.hcg .gstats b{font-size:15px;font-weight:600;white-space:nowrap}
.hcg .gdash{display:inline-block;width:12px;border-top:2px dashed currentColor;margin-right:5px;vertical-align:middle}
.hcg .gempty{height:120px;display:flex;align-items:center;justify-content:center;color:var(--hc-muted);font-size:13px}
.chips.scroll{max-height:156px;overflow-y:auto;padding-right:6px;scrollbar-width:thin;scrollbar-color:var(--hc-line2) transparent}
.chip{min-height:44px;border-radius:22px;border:1px solid var(--hc-line2);background:transparent;display:inline-flex;align-items:center;gap:8px;padding:0 16px;font-size:14px;font-weight:600;cursor:pointer;transition:background .2s,border-color .2s}
.chip svg{flex:none}
.chip.on{background:color-mix(in srgb,var(--hc-accent) 20%,transparent);border-color:var(--hc-accent);color:color-mix(in srgb,var(--hc-accent) 45%,var(--hc-text))}
.chip:disabled{opacity:.45;cursor:default}
.tog{min-height:48px;border-radius:16px;border:0;background:var(--hc-s2);display:flex;align-items:center;gap:10px;padding:0 12px;font-size:13px;font-weight:500;text-align:left;cursor:pointer}
.tog.on{background:color-mix(in srgb,var(--hc-accent) 16%,transparent)}
.sw{width:32px;height:20px;border-radius:10px;background:var(--hc-line2);position:relative;flex:none;margin-left:auto;transition:background .2s}
.sw i{position:absolute;top:2px;left:2px;width:16px;height:16px;border-radius:50%;background:#e6e8eb;transition:left .2s}
.tog.on .sw{background:var(--hc-accent)}.tog.on .sw i{left:14px;background:#fff}
.mini{background:var(--hc-card);border-radius:22px;padding:12px 14px;display:flex;flex-direction:column;gap:6px;min-width:0}
.mini.warn{box-shadow:inset 0 0 0 1.5px var(--hc-warn)}.mini.bad{box-shadow:inset 0 0 0 1.5px var(--hc-bad)}
.tanks{display:flex;flex-wrap:wrap;gap:14px 12px}
.tank{display:flex;flex-direction:column;align-items:center;gap:5px;width:84px;text-align:center}
.tk{width:40px;height:72px;border-radius:12px;background:var(--hc-s2);display:flex;align-items:flex-end;overflow:hidden}
.tk i{display:block;width:100%;transition:height .4s}
.tk.warn{box-shadow:inset 0 0 0 1.5px var(--hc-warn)}.tk.bad{box-shadow:inset 0 0 0 1.5px var(--hc-bad)}
.tv{font-size:12px;font-weight:700;line-height:1.2}.tl2{font-size:11px;color:var(--hc-muted);line-height:1.2;hyphens:auto;overflow-wrap:break-word;max-width:100%}
.steps{display:flex;align-items:flex-end;gap:3px;height:20px}.steps i{display:block;width:8px;border-radius:2px;background:var(--hc-line)}
.bar{height:6px;border-radius:3px;background:var(--hc-s2);overflow:hidden}.bar i{display:block;height:6px;border-radius:3px}
.mv{font-size:13px;font-weight:600}
.minis{display:grid;grid-template-columns:repeat(auto-fit,minmax(110px,1fr));gap:8px}
.actions{display:grid;grid-template-columns:2fr 1fr;gap:12px}
.actions.one{grid-template-columns:1fr}
.abtn{height:52px;border-radius:26px;border:0;display:flex;align-items:center;justify-content:center;gap:8px;font-size:15px;font-weight:600;cursor:pointer;background:var(--hc-s2)}
.abtn.pri{background:var(--hc-accent);color:#141414}
.beans{display:flex;justify-content:space-between;gap:6px}
.bean{width:44px;height:44px;border-radius:50%;border:0;background:var(--hc-s2);color:var(--hc-line2);display:flex;align-items:center;justify-content:center;cursor:pointer}
.bean.f{background:color-mix(in srgb,var(--hc-accent) 22%,transparent);color:var(--hc-accent)}
.bean.sel{box-shadow:inset 0 0 0 2px var(--hc-accent)}
.beans.small{gap:3px}.beans.small{flex-wrap:wrap}.beans.small .bean{width:auto;flex:1 0 calc(12.5% - 3px);min-width:30px;height:38px;border-radius:12px}
.bean{--hc-bean-line:var(--hc-card)}
.bcur{display:inline-flex;align-items:center;gap:6px;max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;color:var(--hc-accent);font-weight:600;font-size:13px}
.btrack{position:relative;height:28px;margin:0 12px}
.btrack::before{content:"";position:absolute;left:0;right:0;top:12px;height:4px;border-radius:2px;background:var(--hc-s2)}
.bfill{position:absolute;left:0;top:12px;height:4px;border-radius:2px;background:var(--hc-accent);transition:width .2s}
.bthumb{position:absolute;top:-2px;width:32px;height:32px;margin-left:-16px;border-radius:50%;background:var(--hc-accent);color:#141414;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 6px rgba(0,0,0,.35);transition:left .2s;--hc-bean-line:var(--hc-accent)}
.bslider{position:absolute;left:-12px;right:-12px;top:0;width:calc(100% + 24px);height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:none}
.ratio{position:relative;display:flex;height:44px;border-radius:22px;overflow:hidden;cursor:pointer}
.rslider{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:ew-resize;touch-action:none}
.ratio .c{background:#7a4a26;display:flex;align-items:center;padding-left:14px;font-size:12px;font-weight:600;color:#f6dcbc;transition:width .3s}
.ratio .m{flex:1;background:#ece2d4;display:flex;align-items:center;justify-content:flex-end;padding-right:14px;font-size:12px;font-weight:600;color:#3b2a1a}
.ratio .gap{width:4px;background:var(--hc-card)}
details{background:var(--hc-card);border-radius:var(--hc-radius);padding:4px 16px}
summary{cursor:pointer;list-style:none;display:flex;align-items:center;gap:8px;min-height:44px;font-size:13px;font-weight:600;color:var(--hc-muted)}
summary::-webkit-details-marker{display:none}
.morelist{display:flex;flex-direction:column;gap:8px;padding:4px 0 14px}
.morerow{display:flex;align-items:center;gap:10px;min-height:44px}
.morerow .ml{flex:1;min-width:0;font-size:13px}
select.dd{height:40px;border-radius:20px;border:0;background:var(--hc-s2);color:var(--hc-text);font:inherit;font-size:13px;font-weight:600;padding:0 32px 0 14px;max-width:60%;appearance:none;-webkit-appearance:none;cursor:pointer;background-image:url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%2712%27 viewBox=%270 0 24 24%27 fill=%27none%27 stroke=%27%23a0a6af%27 stroke-width=%273%27 stroke-linecap=%27round%27%3E%3Cpath d=%27M6 9l6 6 6-6%27/%3E%3C/svg%3E");background-repeat:no-repeat;background-position:right 12px center}
select option{background:var(--card-background-color,#1c1e22);color:var(--hc-text)}
.empty{padding:20px;text-align:center;color:var(--hc-muted);font-size:13px}
.phases{display:flex;align-items:flex-start}
.phases div{flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;color:var(--hc-muted);text-align:center}
.phases span.d{width:12px;height:12px;border-radius:50%;background:var(--hc-line)}
.phases .done span.d{background:var(--hc-accent)}.phases .cur span.d{background:transparent;box-shadow:0 0 0 3px var(--hc-accent)}
.phases .cur{color:var(--hc-text);font-weight:600}
.toast{position:absolute;left:50%;bottom:12px;transform:translateX(-50%);background:rgba(0,0,0,.8);color:#fff;font-size:12px;padding:8px 12px;border-radius:12px;pointer-events:none;opacity:0;transition:opacity .3s}
.toast.show{opacity:1}
.vb{transform-box:view-box;transform-origin:60px 60px}.fb{transform-box:fill-box;transform-origin:center}.bot{transform-box:fill-box;transform-origin:50% 100%}
@keyframes spin{to{transform:rotate(360deg)}}
@keyframes patrol{0%{transform:translate(30px,26px)}25%{transform:translate(90px,26px)}50%{transform:translate(90px,94px)}75%{transform:translate(30px,94px)}100%{transform:translate(30px,26px)}}
.a-patrol{animation:patrol 8s linear infinite}
@keyframes mow{0%{transform:translate(10px,20px)}22%{transform:translate(104px,20px)}25%{transform:translate(104px,46px)}47%{transform:translate(10px,46px)}50%{transform:translate(10px,72px)}72%{transform:translate(104px,72px)}75%{transform:translate(104px,98px)}97%{transform:translate(10px,98px)}100%{transform:translate(10px,20px)}}
.a-mow{animation:mow 14s linear infinite}
@keyframes flow{0%{transform:translateY(-6px);opacity:0}30%{opacity:1}100%{transform:translateY(16px);opacity:0}}
.a-flow{animation:flow 1.8s ease-in infinite}
@keyframes slosh{0%,100%{transform:rotate(-40deg)}50%{transform:rotate(40deg)}}
@keyframes tumble{0%{transform:rotate(0)}50%{transform:rotate(200deg)}100%{transform:rotate(360deg)}}
@keyframes wave{from{transform:translateX(0)}to{transform:translateX(60px)}}
@keyframes rise{0%{transform:translateY(0);opacity:0}25%{opacity:1}100%{transform:translateY(-46px);opacity:0}}
@keyframes fall{0%{transform:translateY(0);opacity:0}20%{opacity:1}100%{transform:translateY(34px);opacity:0}}
@keyframes pulse{0%,100%{opacity:.3}50%{opacity:1}}
@keyframes flicker{0%,100%{opacity:.5}20%{opacity:1}40%{opacity:.7}60%{opacity:1}80%{opacity:.6}}
@keyframes ripple{0%{transform:scale(.2);opacity:1}100%{transform:scale(1.25);opacity:0}}
@keyframes fillA{0%{transform:scaleY(0)}28%,88%{transform:scaleY(1)}100%{transform:scaleY(0)}}
@keyframes fillB{0%,28%{transform:scaleY(0)}55%,88%{transform:scaleY(1)}100%{transform:scaleY(0)}}
@keyframes fillC{0%,55%{transform:scaleY(0)}75%,88%{transform:scaleY(1)}100%{transform:scaleY(0)}}
@keyframes strA{0%,26%{opacity:1}30%,100%{opacity:0}}
@keyframes strB{0%,28%{opacity:0}30%,53%{opacity:1}56%,100%{opacity:0}}
@keyframes strC{0%,55%{opacity:0}57%,73%{opacity:1}76%,100%{opacity:0}}
.a-spin{animation:spin 5s linear infinite}.a-spinslow{animation:spin 12s linear infinite}.a-spinfast{animation:spin .45s linear infinite}
.a-slosh{animation:slosh 2.4s ease-in-out infinite}.a-tumble{animation:tumble 3s ease-in-out infinite}
.a-wave{animation:wave 2.2s linear infinite}.a-rise{animation:rise 2.2s ease-out infinite}.a-fall{animation:fall 1s ease-in infinite}
.a-pulse{animation:pulse 2s ease-in-out infinite}.a-flicker{animation:flicker .9s linear infinite}.a-ripple{animation:ripple 2.1s ease-out infinite}
.a-fanspin{animation:spin 1.1s linear infinite}.a-arm{animation:spin 1.6s linear infinite}
.a-fillA{animation:fillA 7s ease-in-out infinite}.a-fillB{animation:fillB 7s ease-in-out infinite}.a-fillC{animation:fillC 7s ease-in-out infinite}
.a-strA{animation:strA 7s linear infinite}.a-strB{animation:strB 7s linear infinite}.a-strC{animation:strC 7s linear infinite}
.sw-o{transform-box:view-box;transform-origin:60px 52px}
@keyframes flapv{0%,100%{transform:scaleY(.4)}50%{transform:scaleY(1.9)}}
@keyframes slath{0%,100%{transform:skewX(-32deg)}50%{transform:skewX(32deg)}}
@keyframes swv{0%,100%{transform:scaleY(.72)}50%{transform:scaleY(1.12)}}
@keyframes swh{0%,100%{transform:skewX(-24deg)}50%{transform:skewX(24deg)}}
.a-flapv{animation:flapv 4s ease-in-out infinite}.a-slath{animation:slath 5s ease-in-out infinite}
.a-swv{animation:swv 4s ease-in-out infinite}.a-swh{animation:swh 5s ease-in-out infinite}
.d1{animation-delay:-.7s}.d2{animation-delay:-1.4s}.d3{animation-delay:-.35s}.d4{animation-delay:-1.05s}
.static .a-fillA,.static .a-fillB,.static .a-fillC{animation:none;transform:none}
.static .a-strA,.static .a-strB,.static .a-strC{animation:none;opacity:0}
@media (prefers-reduced-motion: reduce){.inner *{animation:none!important}}
`;

/* ------------------------------------------------------------------ */
/* Karte                                                               */
/* ------------------------------------------------------------------ */
const MODULES = ["banner", "hero", "actions", "camera", "graph", "programs", "controls", "idos", "options", "consumables", "more"];

/* ================= Fahrzeuge & 3D-Drucker (markenoffen) ================= */
const VP_I18N = {
  de: {
    t_car: "Auto", t_printer3d: "3D-Drucker", e_look: "Stil der Karte", lk_auto: "Automatisch (Rondo oder Bubble Card)", lk_rondo: "Rondo", lk_bubble: "Bubble Card", e_hfill: "Hybrid: Füllstand in der Kachel", hf_icons: "Hälften mit Symbol und Prozent", hf_split: "Hälften nebeneinander", hf_stack: "Zwei Streifen übereinander", hf_sides: "Akku von links, Tank von rechts", hf_bar: "Geteilter Balken unten", hf_range: "Anteil nach Reichweite", e_xdev: "Weitere Geräte (z. B. zweite Integration fürs selbe Auto)", e_tank: "Tankgröße in Litern (falls nur Liter gemeldet werden)", e_picture: "Bild (URL, optional)", e_mapstyle: "Kartenstil (Auto)", mst_1: "1 · Grau", mst_2: "2 · Grau, dunkler (Standard)", mst_3: "3 · Grau, in Gerätefarbe getönt", mst_4: "4 · Nur Straßenlinien", mst_5: "5 · Weich unscharf, groß scharf", mst_6: "6 · Karte nur rechts",
    v_range: "Reichweite", v_range_total: "Reichweite gesamt", v_battery: "Akku", v_tank: "Tank", v_odo: "Kilometerstand", v_target: "Ziel", v_charging: "Lädt", v_charge_done: "Fertig um", v_plugged: "Stecker verbunden",
    v_locked: "Verriegelt", v_unlocked: "Entriegelt", v_lock: "Verriegeln", v_unlock: "Entriegeln", v_doors_closed: "Türen zu", v_windows_closed: "Fenster zu", v_trunk_closed: "Kofferraum zu", v_hood_closed: "Motorhaube zu", v_roof_closed: "Dach zu",
    v_open: "{p} offen", v_p_door: "Tür", v_p_fl: "Fahrertür", v_p_fr: "Beifahrertür", v_p_rl: "Tür hinten links", v_p_rr: "Tür hinten rechts", v_p_window: "Fenster", v_p_trunk: "Kofferraum", v_p_hood: "Motorhaube", v_p_roof: "Dach", v_n_open: "{n} Öffnungen offen",
    v_climate: "Klima", v_climate_on: "Klima läuft", v_charge_start: "Laden", v_charge_stop: "Laden stoppen", v_wb_start: "Jetzt laden", v_wb_cheap: "Wenn günstig", v_wb_from: "Ab {t}", v_wb_plans: "Wird geplant …", v_wb_soon: "Günstiges Laden ist geplant", e_wb_cheap: "Lädt, wenn der Strom günstig ist", e_wb_planned: "Meldet, dass günstiges Laden geplant ist", e_wb_plan: "Geplanter Start", v_wb_stop: "Laden beenden", v_wb_ask: "Jetzt laden?", v_wb_ask_t: "Das Laden beginnt sofort, unabhängig vom Strompreis.", v_wb_end: "Laden beenden?", v_wb_end_t: "Der Ladevorgang an der Wallbox wird beendet.", v_wb_go: "Wallbox startet …", v_wb_halt: "Wallbox beendet …", e_wb: "Laden an der Wallbox (Auto)", e_wb_start: "Startet das Laden", e_wb_stop: "Beendet das Laden", e_wb_plug: "Meldet, dass ein Auto steckt", e_wb_run: "Läuft gerade (an/aus oder Dauer)", v_map: "Karte", v_navigate: "Navigation", v_away: "Unterwegs", v_location: "Standort",
    v_power: "Leistung", v_outside: "Außen", v_cons: "Verbrauch", v_oil: "Ölstand", v_tire: "Reifen", v_service: "Service", v_inspection: "Inspektion", v_oilchange: "Ölwechsel", v_hu: "HU / AU", v_service_gen: "Wartung",
    v_due_in: "in {d} Tagen", v_due_over: "seit {d} Tagen überfällig", v_due_km: "in {k} km", v_overdue: "fällig", v_today: "heute", v_more: "Weitere Aktionen", v_charge_target: "Ladeziel", v_ready: "Bereit",
    p_printing: "Druckt", p_prepare: "Vorbereiten", p_paused: "Pausiert", p_finished: "Fertig", p_error: "Fehler", p_idle: "Bereit", p_offline: "Offline", p_layer: "Schicht", p_last: "Letzter Druck", p_duration: "Dauer", p_material: "Material",
    p_nozzle: "Düse", p_nozzle_l: "Düse links", p_nozzle_r: "Düse rechts", p_active: "aktiv", p_bed: "Bett", p_chamber: "Kammer", p_filament: "Filament", p_empty: "leer", p_progress: "Fortschritt", p_pause: "Pause", p_resume: "Fortsetzen", p_cancel: "Abbrechen",
    p_stop_title: "Druck wirklich abbrechen?", p_stop_text: "„{p}“ wird abgebrochen und kann nicht fortgesetzt werden.", p_keep: "Weiterdrucken", p_error_t: "Drucker meldet einen Fehler", p_error_d: "Bitte am Drucker prüfen.", p_left: "linke Düse", p_right: "rechte Düse", p_hours: "Betriebsstunden",
  },
  en: {
    t_car: "Car", t_printer3d: "3D printer", e_look: "Card style", lk_auto: "Automatic (Rondo or Bubble Card)", lk_rondo: "Rondo", lk_bubble: "Bubble Card", e_hfill: "Hybrid: fill level in the tile", hf_icons: "Halves with icon and percent", hf_split: "Halves side by side", hf_stack: "Two stripes stacked", hf_sides: "Battery from left, fuel from right", hf_bar: "Split bar at the bottom", hf_range: "Share by range", e_xdev: "More devices (e.g. a second integration for the same car)", e_tank: "Tank size in litres (if only litres are reported)", e_picture: "Picture (URL, optional)", e_mapstyle: "Map style (car)", mst_1: "1 · Grey", mst_2: "2 · Grey, darker (default)", mst_3: "3 · Grey, tinted in device colour", mst_4: "4 · Street lines only", mst_5: "5 · Soft blur, sharp when big", mst_6: "6 · Map on the right only",
    v_range: "Range", v_range_total: "Total range", v_battery: "Battery", v_tank: "Fuel", v_odo: "Odometer", v_target: "Target", v_charging: "Charging", v_charge_done: "Done at", v_plugged: "Plugged in",
    v_locked: "Locked", v_unlocked: "Unlocked", v_lock: "Lock", v_unlock: "Unlock", v_doors_closed: "Doors closed", v_windows_closed: "Windows closed", v_trunk_closed: "Trunk closed", v_hood_closed: "Hood closed", v_roof_closed: "Roof closed",
    v_open: "{p} open", v_p_door: "Door", v_p_fl: "Driver door", v_p_fr: "Passenger door", v_p_rl: "Rear left door", v_p_rr: "Rear right door", v_p_window: "Window", v_p_trunk: "Trunk", v_p_hood: "Hood", v_p_roof: "Roof", v_n_open: "{n} openings open",
    v_climate: "Climate", v_climate_on: "Climate on", v_charge_start: "Charge", v_charge_stop: "Stop charging", v_wb_start: "Charge now", v_wb_cheap: "When cheap", v_wb_from: "From {t}", v_wb_plans: "Planning …", v_wb_soon: "Cheap charging is planned", e_wb_cheap: "Charges when electricity is cheap", e_wb_planned: "Reports that cheap charging is planned", e_wb_plan: "Planned start", v_wb_stop: "Stop charging", v_wb_ask: "Charge now?", v_wb_ask_t: "Charging starts right away, whatever the electricity price.", v_wb_end: "Stop charging?", v_wb_end_t: "The charging session at the wallbox will be ended.", v_wb_go: "Wallbox is starting …", v_wb_halt: "Wallbox is stopping …", e_wb: "Charging at the wallbox (car)", e_wb_start: "Starts charging", e_wb_stop: "Stops charging", e_wb_plug: "Reports that a car is plugged in", e_wb_run: "Running now (on/off or duration)", v_map: "Map", v_navigate: "Navigate", v_away: "Away", v_location: "Location",
    v_power: "Power", v_outside: "Outside", v_cons: "Consumption", v_oil: "Oil level", v_tire: "Tyres", v_service: "Service", v_inspection: "Inspection", v_oilchange: "Oil change", v_hu: "MOT", v_service_gen: "Maintenance",
    v_due_in: "in {d} days", v_due_over: "{d} days overdue", v_due_km: "in {k} km", v_overdue: "due", v_today: "today", v_more: "More actions", v_charge_target: "Charge target", v_ready: "Ready",
    p_printing: "Printing", p_prepare: "Preparing", p_paused: "Paused", p_finished: "Finished", p_error: "Error", p_idle: "Ready", p_offline: "Offline", p_layer: "Layer", p_last: "Last print", p_duration: "Duration", p_material: "Material",
    p_nozzle: "Nozzle", p_nozzle_l: "Left nozzle", p_nozzle_r: "Right nozzle", p_active: "active", p_bed: "Bed", p_chamber: "Chamber", p_filament: "Filament", p_empty: "empty", p_progress: "Progress", p_pause: "Pause", p_resume: "Resume", p_cancel: "Cancel",
    p_stop_title: "Really cancel the print?", p_stop_text: "\"{p}\" will be cancelled and cannot be resumed.", p_keep: "Keep printing", p_error_t: "Printer reports an error", p_error_d: "Please check the printer.", p_left: "left nozzle", p_right: "right nozzle", p_hours: "Operating hours",
  },
};
Object.assign(I18N.de, VP_I18N.de);
Object.assign(I18N.en, VP_I18N.en);
Object.assign(TYPE_META, { car: { color: "#4caf50", icon: "car" }, printer3d: { color: "#8e5cf7", icon: "printer" } });
Object.assign(ICON, {
  car: '<path d="M5 17H4a1 1 0 0 1-1-1v-3.4a2 2 0 0 1 .6-1.4L6 8.8l1.5-3.1A2 2 0 0 1 9.3 4.5h5.4a2 2 0 0 1 1.8 1.2L18 8.8l2.4 2.4a2 2 0 0 1 .6 1.4V16a1 1 0 0 1-1 1h-1M8.3 17h7.4M6 8.8h12"/><circle cx="6.5" cy="17" r="1.8"/><circle cx="17.5" cy="17" r="1.8"/>',
  printer: '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 7.5h16M9 7.5v3.5h6V7.5M11 11v2h2v-2M7.5 17.5h9"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M3 21h12M4 10h10M14 8.5h2a2 2 0 0 1 2 2v5.5a1.5 1.5 0 0 0 3 0V8l-3-3"/>',
  battery: '<rect x="3" y="7" width="16" height="10" rx="2"/><path d="M21 10.5v3"/>',
  unlock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 7.6-1.8"/>',
  vdoor: '<path d="M5 20V9l5-5h8a1.5 1.5 0 0 1 1.5 1.5V20zM5 12.5h14.5M14 15.5h2"/>',
  vwin: '<path d="M4 14l4.5-8H18a2 2 0 0 1 2 2v6zM4 14v6h16v-6"/>',
  vtrunk: '<path d="M3 15h18v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1zM5 15l2-6h10l2 6"/>',
  pin: '<path d="M12 21.5s7-6.6 7-11.5a7 7 0 0 0-14 0c0 4.9 7 11.5 7 11.5z"/><circle cx="12" cy="10" r="2.5"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3.5 17.2l3.3 3.3 5.8-5.8a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
  service: '<path d="M12 8v4l2.5 2.5M3.5 12a8.5 8.5 0 1 0 2.5-6M3 4v4h4"/>',
  nozzle: '<path d="M8 3h8v6l-2 3h-4L8 9zM11 12v3h2v-3M12 18v3"/>',
  bed: '<path d="M3 15h18M5 15v4M19 15v4M7 11.5h10"/>',
  chamber: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
  plug: '<path d="M9 2.5v5M15 2.5v5M6 7.5h12v3.5a6 6 0 0 1-12 0zM12 17v4.5"/>',
  map: '<path d="M9 4 3 6.5v13.5l6-2.5 6 2.5 6-2.5V4l-6 2.5zM9 4v13.5M15 6.5V20"/>',
  navigate: '<path d="M3 11l18-8-8 18-2-8z"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  spool: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/>',
});

// Welche Art von Gerät? Auto / 3D-Drucker – nur für frei gewählte HA-Geräte
function vpKind(g, cfg) {
  if (cfg.device_type === "car" || cfg.device_type === "printer3d") return cfg.device_type;
  if (cfg.device_type || !g || !g.generic) return null;
  const doms = new Set(g.entities.map((e) => e.domain));
  if (doms.has("vacuum") || doms.has("lawn_mower")) return null;
  const ks = g.entities.map((e) => e.k || "");
  const cnt = (rx) => ks.filter((k) => rx.test(k)).length;
  const dev = norm((g.devices || []).map((d) => `${d.dev?.manufacturer || ""} ${d.dev?.model || ""}`).join(" "));
  const pr = cnt(/nozzle|duse|hotend|extruder|bed_?temp|druckbett|heater_bed|print_?(progress|status|stage|state)|druck(fortschritt|status)|current_layer|aktuelle_schicht|filament/);
  if (pr >= 2 || (pr >= 1 && /printer|drucker|bambu|prusa|creality|elegoo|anycubic|voron|klipper|octoprint|moonraker|snapmaker|flashforge|qidi|ultimaker/.test(dev))) return "printer3d";
  const strong = cnt(/odometer|mileage|kilometerstand|reichweite|_range|range_|fuel|kraftstoff|tankinhalt|tank_(level|primary)/);
  const car = cnt(/odometer|mileage|kilometerstand|reichweite|range|fuel|kraftstoff|tankinhalt|tank_(level|primary)|state_of_charge|charging_connector|ladestatus|door|tur_|window|fenster|tire|reifen/);
  if (strong >= 1 && car >= 3) return "car";
  return null;
}
function vpCtx(g) {
  const used = new Set();
  const own = g.entities.filter((e) => !e.child);
  const pickIn = (list, fn) => {
    for (const pass of [true, false]) {
      const e = list.find((x) => !used.has(x.eid) && x.st && (!pass || x.avail) && fn(x));
      if (e) { used.add(e.eid); return e; }
    }
    return null;
  };
  return {
    used, own,
    pick: (fn) => pickIn(own, fn),
    pickAll: (fn) => { const r = own.filter((x) => !used.has(x.eid) && x.st && fn(x)); r.forEach((x) => used.add(x.eid)); return r; },
  };
}
// Zustand als ja/nein: Zahlen gelten ab „mehr als min“ (Ladedauer über 0, Fahrzeugstatus ab 2). Unbekannt bleibt unbekannt.
const vpOn = (hass, id, min) => { const s = id ? hass.states[id]?.state : null; if (s == null || BAD.has(s)) return null; const n = Number(s); return isNaN(n) ? /^(on|true|charging|connected|plugged.*|occupied|preparing|finishing|suspended.*|laden|lädt|verbunden|angesteckt)$/i.test(s) : n > min; };
const vpUsable = (hass, id) => !!id && !!hass.states[id] && hass.states[id].state !== "unavailable";
const vpNum = (e) => { const v = parseFloat(e?.st?.state); return e?.avail && !isNaN(v) ? v : null; };
const vpUnit = (e) => String(e?.st?.attributes?.unit_of_measurement || "").trim();
const vpDc = (e) => e?.st?.attributes?.device_class || "";
const vpTs = (e) => { if (!e?.avail) return null; const t = Date.parse(e.st.state); return isNaN(t) ? null : t; };
const vpFmt = (v, d = 0, lang = "de") => (v == null ? "–" : Number(v).toLocaleString(lang === "de" ? "de-DE" : "en-US", { minimumFractionDigits: d, maximumFractionDigits: d }));
const VP_POS = [["fl", /front_?left|left_?front|vorn_?links|vorne_?links|links_?vorn|driver|fahrer(?!zeug)/], ["fr", /front_?right|right_?front|vorn_?rechts|vorne_?rechts|rechts_?vorn|passenger|beifahrer/], ["rl", /rear_?left|left_?(back|rear)|back_?left|hinten_?links|links_?hinten/], ["rr", /rear_?right|right_?(back|rear)|back_?right|hinten_?rechts|rechts_?hinten/]];
const vpPos = (k) => (VP_POS.find(([, rx]) => rx.test(k)) || [null])[0];
const vpPart = (k) => (/trunk|tailgate|boot|kofferraum|heckklappe|liftgate|hatch/.test(k) ? "trunk" : /hood|bonnet|motorhaube|frunk/.test(k) ? "hood" : /roof|dach|cabrio|convertible/.test(k) ? "roof" : /window|fenster/.test(k) ? "window" : "door");

function vpDist(a, b, c, d) { const R = 6371, r = Math.PI / 180, x = Math.sin(((c - a) * r) / 2) ** 2 + Math.cos(a * r) * Math.cos(c * r) * Math.sin(((d - b) * r) / 2) ** 2; return 2 * R * Math.asin(Math.sqrt(x)); }
// Karte ohne Bibliothek: Kartenkacheln (OpenStreetMap-Daten, Stil von CARTO wie die HA-Karte) rund um die Position
// Kartenkacheln wie die HA-Karte: über Home Assistants eigenen Kachel-Proxy (OpenStreetMap, ohne API-Schlüssel), sonst direkt von OpenStreetMap
const vpTiles = { tok: null, at: 0, busy: false, none: false, wait: new Set() };
function vpTileToken(hass, done) {
  const now = Date.now();
  if (vpTiles.tok && now - vpTiles.at < 20 * 60000) return vpTiles.tok;
  if (done) vpTiles.wait.add(done);
  if (!vpTiles.busy && !vpTiles.none && hass?.connection) {
    vpTiles.busy = true;
    let pr; try { pr = hass.connection.sendMessagePromise({ type: "map_tiles/access_token" }); } catch (e) { pr = Promise.reject(e); }
    pr
      .then((r) => { vpTiles.tok = r?.token || null; vpTiles.at = Date.now(); if (!vpTiles.tok) vpTiles.none = true; })
      .catch(() => { vpTiles.none = true; })
      .finally(() => { vpTiles.busy = false; const w = [...vpTiles.wait]; vpTiles.wait.clear(); w.forEach((f) => f()); });
  }
  return vpTiles.tok;
}
function vpTileUrl(hass, z, x, y) {
  if (vpTiles.tok) return `${hass?.auth?.data?.hassUrl || ""}/api/map_tiles/raster/${z}/${x}/${y}.png?token=${encodeURIComponent(vpTiles.tok)}`;
  return vpTiles.none ? `https://tile.openstreetmap.org/${z}/${x}/${y}.png` : null;
}
function vpPx(lat, lon, z) { const n = 2 ** z, lr = (lat * Math.PI) / 180; return [((lon + 180) / 360) * n * 256, ((1 - Math.log(Math.tan(lr) + 1 / Math.cos(lr)) / Math.PI) / 2) * n * 256]; }
// Neues Auto-Symbol (Seitenansicht, flach): für die Kartenmarkierung und den großen Kreis
const VP_CAR_D = "M45 17.5H41.5A4.5 4.5 0 0 0 32.5 17.5H15.5A4.5 4.5 0 0 0 6.5 17.5H4Q3 17.5 3 16.5V14.6Q3 12.9 5 12.5L12.8 11.1 18.4 6.7Q19.9 5.4 22.4 5.4H31Q33.8 5.4 35.6 7.2L39.4 11 43.5 11.8Q45 12.1 45 13.8Z";
const VP_CAR_W = "M19.6 10.6 22.1 7.6Q22.8 6.8 24 6.8H27.6V10.6ZM29.2 6.8H31Q32.8 6.8 34 8L36.6 10.6H29.2Z";
function vpCarGlyph(size, col = "currentColor") {
  return `<svg class="vglyph" width="${size}" height="${Math.round(size / 2)}" viewBox="2 2 44 22" aria-hidden="true"><path d="${VP_CAR_D}" fill="${col}" fill-opacity=".18" stroke="${col}" stroke-width="1.8" stroke-linejoin="round"/><path d="${VP_CAR_W}" fill="${col}" fill-opacity=".55"/><circle class="vwh" cx="11" cy="17.5" r="3.1" fill="none" stroke="${col}" stroke-width="1.8"/><circle class="vwh" cx="37" cy="17.5" r="3.1" fill="none" stroke="${col}" stroke-width="1.8"/></svg>`;
}
function vpMapTilesAt(X, Y, z, hass) {
  const n = 2 ** z, tx = Math.floor(X / 256), ty = Math.floor(Y / 256), out = [];
  for (let dx = -3; dx <= 3; dx++) for (let dy = -2; dy <= 2; dy++) {
    const x = (((tx + dx) % n) + n) % n, y = ty + dy; if (y < 0 || y >= n) continue;
    const url = vpTileUrl(hass, z, x, y); if (!url) continue;
    out.push(`<img alt="" draggable="false" loading="lazy" onerror="this.remove()" referrerpolicy="strict-origin-when-cross-origin" src="${esc(url)}" style="left:calc(50% + ${Math.round((tx + dx) * 256 - X)}px);top:calc(50% + ${Math.round((ty + dy) * 256 - Y)}px)">`);
  }
  return out.join("");
}
function vpMapTiles(lat, lon, z, hass, cx) {
  const n = 2 ** z, X = ((lon + 180) / 360) * n * 256, lr = (lat * Math.PI) / 180, Y = ((1 - Math.log(Math.tan(lr) + 1 / Math.cos(lr)) / Math.PI) / 2) * n * 256;
  const tx = Math.floor(X / 256), ty = Math.floor(Y / 256), out = [];
  for (let dx = -3; dx <= 3; dx++) for (let dy = -2; dy <= 2; dy++) {
    const x = (((tx + dx) % n) + n) % n, y = ty + dy; if (y < 0 || y >= n) continue;
    const url = vpTileUrl(hass, z, x, y); if (!url) continue;
    out.push(`<img alt="" draggable="false" loading="lazy" onerror="this.remove()" referrerpolicy="strict-origin-when-cross-origin" src="${esc(url)}" style="left:calc(${cx}% + ${Math.round((tx + dx) * 256 - X)}px);top:calc(50% + ${Math.round((ty + dy) * 256 - Y)}px)">`);
  }
  return out.join("");
}
const vpAddr = new Map();
function vpAddress(lat, lon, lang, done) {
  const k = `${lat.toFixed(4)},${lon.toFixed(4)}`;
  if (vpAddr.has(k)) return vpAddr.get(k) || null;
  vpAddr.set(k, "");
  fetch(`https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&lat=${lat}&lon=${lon}&accept-language=${lang}`).then((r) => r.json()).then((j) => {
    const a = j.address || {};
    const street = [a.road || a.pedestrian || a.path, a.house_number].filter(Boolean).join(" ");
    const town = a.city || a.town || a.village || a.municipality || "";
    vpAddr.set(k, [street, town].filter(Boolean).join(", ") || j.display_name || ""); done();
  }).catch(() => {});
  return null;
}
// ---- Laden an der Wallbox, wie in Rondo: Zustand, Preise, Plan und Tasten (gleiche charge_-Einstellungen wie die Rondo-Kachel) ----
const WB_LISTS = ["prices", "prices_today", "today", "raw_today", "data", "forecast", "raw_tomorrow", "prices_tomorrow", "tomorrow"];
function wbParse(l) { const m = new Map(); for (const p of l) { if (!p || typeof p !== "object") continue; const d = p.start_time ?? p.from ?? p.start ?? p.startsAt ?? p.start_date ?? p.time ?? p.datetime ?? p.date, v = parseFloat(p.total ?? p.price ?? p.value ?? p.price_per_kwh ?? p.electricity_price ?? NaN), t = +new Date(d); if (!isNaN(t) && !isNaN(v)) m.set(t, v); } return [...m].sort((a, b) => a[0] - b[0]); }
const wbCent = (p) => { const s = p.map((x) => Math.abs(x[1])).sort((a, b) => a - b), mid = s[s.length >> 1] ?? 0; return mid < 3 ? p.map(([t, v]) => [t, v * 100]) : p; };
const wbGrid = (p) => (p.some((q, i) => { const g = i ? q[0] - p[i - 1][0] : 0; return g > 6e4 && g <= 18e5; }) ? 9e5 : 36e5);
function wbPrices(hass, id) {
  const R = globalThis.__rondoPrices; if (R?.get) { try { const l = R.get(hass, { price: id }); if (l?.length) return l; } catch (e) { /* Rondo noch nicht bereit */ } }
  const a = id ? hass.states[id]?.attributes || {} : {}, own = wbParse(WB_LISTS.flatMap((k) => (Array.isArray(a[k]) ? a[k] : []))); return own.length > 3 ? wbCent(own) : [];
}
function wbMean(p, from, to) { const l = p[p.length - 1]; if (!l || to <= from || p[0][0] > from || l[0] + wbGrid(p) < to - 1) return undefined; let s = 0, w = 0; p.forEach(([t, v], i) => { const e = p[i + 1]?.[0] ?? t + wbGrid(p), a = Math.max(t, from), b = Math.min(e, to); if (b > a) { s += v * (b - a); w += b - a; } }); return w ? s / w : undefined; }
const wbDead = (s) => s == null || ["", "unknown", "unavailable", "none"].includes(String(s).toLowerCase());
const wbSt = (h, id) => { const s = id ? h.states[id]?.state : undefined; return wbDead(s) ? undefined : s; };
const wbVal = (h, id) => { const v = parseFloat(wbSt(h, id) ?? ""); return isNaN(v) ? undefined : v; };
const wbWhen = (h, id) => { const v = Date.parse(String(wbSt(h, id) ?? "").replace(" ", "T")); return isNaN(v) ? undefined : v; };
const wbPlugged = (s) => { if (wbDead(s)) return undefined; const v = String(s).toLowerCase().trim(), n = Number(v); if (!isNaN(n)) return n >= 2; return /^(on|true|yes|b|b[12]|c|c[12]|d|connected|plugged([ _]?in)?|charging|occupied|preparing|finishing|suspended.*|ready|ready_to_charge|awaiting.*|complete[d]?|eingesteckt|angesteckt|verbunden)$/.test(v); };
function wbConf(cfg) {
  const C = {}; Object.keys(cfg).forEach((k) => { if (k.startsWith("charge_")) C[k.slice(7)] = cfg[k]; });
  C.go = C.go || C.start; C.time = C.time || (C.running && /^sensor\./.test(C.running) ? C.running : undefined); return C.plug || C.go ? C : null;
}
function wbState(hass, C, m, now, L) {
  const de = L === "de", h = hass, clock = (x) => fmtClock(new Date(x)), day = (x) => `${new Date(x).toDateString() === new Date(now).toDateString() ? "" : `${new Date(x).toLocaleDateString(de ? "de-DE" : "en-US", { weekday: "short" })} `}${clock(x)}`;
  const unit = (id) => String(h.states[id]?.attributes?.unit_of_measurement || "");
  const tv = wbVal(h, C.time), w0 = wbVal(h, C.power), w = w0 === undefined ? undefined : /^kw$/i.test(unit(C.power)) ? w0 * 1000 : w0;
  const dur = tv !== undefined ? tv * ({ min: 60, h: 3600, ms: 0.001 }[unit(C.time)] ?? 1) : C.time ? undefined : (w !== undefined ? w > 100 : !!m.charging) ? 1 : 0;
  const run = (dur ?? 0) > 0 || (C.running && !C.time && h.states[C.running]?.state === "on");
  if (!run && !(wbPlugged(wbSt(h, C.plug)) ?? (C.plug ? false : m.plugged))) return null;
  const own = !C.own || wbSt(h, C.own) === "on", kw = w !== undefined ? w / 1000 : m.kw, o = { run, own, dur, kw, go: false, stop: false, text: "", title: de ? "Laden an der Wallbox" : "Charging at the wallbox", icon: "plug" };
  const p = C.price ? wbPrices(h, C.price) : [];
  if (run) {
    const fee = parseFloat(C.fee), til = wbWhen(h, C.until); o.icon = "bolt"; o.kwh = wbVal(h, C.energy);
    o.end = m.charging && m.chargeEnd && m.chargeEnd < now + 864e5 ? m.chargeEnd : own && til && til > now ? til : undefined;
    if (fee > 0 && C.time) o.left = fee * 60 - dur; const seen = p.length && dur > 1 ? wbMean(p, Math.max(now - dur * 1000, p[0][0]), now) : undefined; if (o.kwh !== undefined && seen !== undefined) o.cost = (o.kwh * seen) / 100;
    o.stop = !!C.stop && own;
    o.title = kw && kw >= 0.1 ? `${de ? "Lädt mit" : "Charging at"} ${vpFmt(kw, 1, L)} kW` : de ? "Lädt" : "Charging";
    if (!own && o.left !== undefined) { const mm = Math.max(1, Math.round(o.left / 60)); o.text = o.left > 0 ? `${de ? "Von Hand gestartet, Gebühr in" : "Started by hand, fee in"} ${mm < 60 ? `${mm} min` : `${Math.floor(mm / 60)}:${String(mm % 60).padStart(2, "0")} h`}` : de ? "Von Hand gestartet, Blockiergebühr läuft" : "Started by hand, idle fee running"; }
    else o.text = [o.end ? `${de ? "fertig" : "done"} ${day(o.end)}` : "", o.kwh !== undefined ? `${de ? "bisher" : "so far"} ${vpFmt(o.kwh, 1, L)} kWh` : "", o.cost !== undefined ? `${de ? "ca." : "approx."} ${vpFmt(o.cost, 2, L)} €` : ""].filter(Boolean).join(" · ") || (de ? "Vorgang läuft" : "Session running");
    const max = wbVal(h, C.max); o.max = max !== undefined ? max * 60 : undefined; o.fee = fee > 0 ? fee * 60 : undefined;
    return o;
  }
  const done = wbSt(h, C.last), skip = wbSt(h, C.skip) === "on", soc = m.soc;
  if (skip && done) { o.m = "done"; o.icon = "check"; o.title = soc != null && soc >= 97 ? (de ? "Voll geladen" : "Fully charged") : de ? "Laden beendet" : "Charging finished"; o.text = done; return o; }
  if (soc != null && soc >= 95) { o.m = "full"; o.text = de ? "Angesteckt, Akku voll" : "Plugged in, battery full"; return o; }
  o.go = !!C.go;
  const from = wbWhen(h, C.plan), to = wbWhen(h, C.until);
  if (from && from >= now - 6e5) { o.q = { from, to: to && to > from ? to : from }; if (o.q.to > o.q.from && p.length) { o.q.ct = wbMean(p, from, o.q.to); o.q.nowCt = wbMean(p, now, now + o.q.to - from); const k = parseFloat(String(C.kw ?? "").replace(",", ".")); if (k > 0) { const e = (k * (o.q.to - from)) / 36e5; if (o.q.ct !== undefined) o.q.cost = (o.q.ct * e) / 100; if (o.q.nowCt !== undefined) o.q.nowCost = (o.q.nowCt * e) / 100; } } }
  if (skip) { o.m = "skip"; o.text = de ? "Angesteckt, heute kein Laden geplant" : "Plugged in, no charging planned today"; }
  else if (C.auto && wbSt(h, C.auto) !== "on") { o.m = "off"; o.text = de ? "Angesteckt, Automatik ist aus" : "Plugged in, automation is off"; }
  else if (o.q && o.q.from > now) { o.m = "plan"; o.text = `${de ? "Angesteckt, lädt ab" : "Plugged in, charges from"} ${day(o.q.from)}${o.q.ct !== undefined ? ` · Ø ${vpFmt(o.q.ct, 1, L)} ct` : ""}`; }
  else if (o.q) { o.m = "soon"; o.text = de ? "Angesteckt, startet gleich" : "Plugged in, starting soon"; }
  else { o.m = "price"; o.text = de ? "Angesteckt, Laden wird geplant" : "Plugged in, planning charging"; }
  o.p = p; o.by = (() => { const mm = /^(\d{1,2}):(\d{2})/.exec(wbSt(h, C.by) ?? ""); if (!mm) return wbWhen(h, C.by); const d = new Date(now); d.setHours(+mm[1], +mm[2], 0, 0); if (+d <= now) d.setDate(d.getDate() + 1); return +d; })();
  return o;
}
// ---- Alle Fahrzeugdaten: Fahrten, Energie, Technik, Türen & Fenster, Sonstiges, dazu Meldungen des Autos ----
const VD_DE = [["range at 100 ?%?", "Reichweite bei 100 %"], ["charging cable connected", "Ladekabel eingesteckt"], ["charging time left", "Restladezeit"], ["charging connector state", "Ladestecker"], ["charging connector external power", "Externe Stromversorgung"], ["external power supply state", "Externe Stromversorgung"], ["estimated date reached", "voraussichtlich fertig"], ["boardnet battery voltage", "Bordnetzspannung"], ["window lifter position", "Fensterheber"], ["window heating state", "Scheibenheizung"], ["outside temperature indication", "Außentemperatur-Anzeige"], ["outside temperature", "Außentemperatur"], ["parking brake", "Parkbremse"], ["parking lights", "Standlicht"], ["light state", "Licht"], ["parking", "Parken"], ["vehicle state", "Fahrzeugzustand"], ["position type", "Positionsart"], ["charging mode", "Lademodus"], ["charging type", "Ladeart"], ["charging state", "Ladezustand"], ["energy flow", "Energiefluss"], ["adblue range", "AdBlue-Reichweite"], ["primary engine range", "Reichweite Verbrenner"], ["secondary engine range", "Reichweite elektrisch"], ["tank level", "Tankinhalt"], ["fuel level", "Tankfüllstand"], ["battery level", "Akkustand"], ["oil level", "Ölstand"], ["oil inspection days", "Ölwechsel in Tagen"], ["oil inspection distance", "Ölwechsel in km"], ["oil service due after", "Ölwechsel fällig in"], ["oil service due at", "Ölwechsel fällig am"], ["service inspection days", "Inspektion in Tagen"], ["service inspection distance", "Inspektion in km"], ["inspection due after", "Inspektion fällig in"], ["inspection due at", "Inspektion fällig am"], ["inspection distance", "Inspektion in km"], ["climatization state", "Klimatisierung"], ["climatization", "Klimatisierung"], ["consumption", "Verbrauch"], ["odometer", "Kilometerstand"], ["altitude", "Höhe"], ["direction", "Fahrtrichtung"], ["doors locked text", "Türen verriegelt (Text)"], ["doors locked", "Türen verriegelt"], ["door open state", "Tür offen"], ["door closed", "Tür zu"], ["door locked", "Tür verriegelt"], ["window open state", "Fenster offen"], ["window closed", "Fenster zu"], ["lock state", "Verriegelung"], ["hood closed", "Motorhaube zu"], ["hood locked", "Motorhaube verriegelt"], ["trunk closed", "Kofferraum zu"], ["trunk locked", "Kofferraum verriegelt"], ["bonnet", "Motorhaube"], ["tailgate", "Heckklappe"], ["front_left", "vorn links"], ["front_right", "vorn rechts"], ["rear_left", "hinten links"], ["rear_right", "hinten rechts"], ["left front", "links vorn"], ["right front", "rechts vorn"], ["right_front", "rechts vorn"], ["left back", "links hinten"], ["right back", "rechts hinten"], ["primary", "Verbrenner"], ["secondary", "elektrisch"], ["front", "vorn"], ["rear", "hinten"], ["position", "Position"], ["electric", "elektrisch"], ["gazoline", "Benzin"], ["total", "gesamt"]];
const vdLabel = (n, L) => { if (L !== "de") return n; let s = String(n); for (const [a, b] of VD_DE) s = s.replace(new RegExp(a.includes("?") ? a : a.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "gi"), b); return s.charAt(0).toUpperCase() + s.slice(1); };
const VD_SKIP = /other_fields_found|newest_file_timestamp|latitude|longitude|geographische|_lat$|_lon$|breite|lange/;
const VD_TRIP = [["short", /last_short|letzte_fahrt|trip_short|kurzzeit/], ["day", /daily|heute|today|tages/], ["month", /monthly|dieser_monat|this_month|monat/], ["long", /last_long|langzeit|long_term/]];
function vdTrips(own, L) {
  const de = L === "de", per = {};
  for (const e of own) {
    if (!e.avail || e.domain !== "sensor") continue; const k = e.k, hit = VD_TRIP.find(([, r]) => r.test(k)); if (!hit) continue;
    const p = (per[hit[0]] ||= {}), v = vpNum(e); if (v == null) continue;
    if (/electric_consumption|elektr.*verbrauch|kwh\/100/.test(k) || /kwh\/100/i.test(vpUnit(e))) p.ce = v;
    else if (/gas_consumption/.test(k)) { if (v > 0) p.cg = v; }
    else if (/fuel_consumption|kraftstoffverbrauch|l\/100/.test(k) || /l\/100/i.test(vpUnit(e))) p.cf = v;
    else if (/speed|tempo|geschwindigkeit/.test(k)) p.sp = v;
    else if (/duration|dauer/.test(k)) p.du = /h/.test(vpUnit(e)) ? v * 60 : /^s$/.test(vpUnit(e)) ? v / 60 : v;
    else if (/length|strecke|distance|distanz|fahrstrecke/.test(k)) p.km = /^mi$/i.test(vpUnit(e)) ? v * 1.609344 : v;
    else continue;
    e._trip = true;
  }
  const week = own.find((e) => e.avail && /pro_woche|per_week|weekly/.test(e.k) && vpNum(e) != null && !e._trip);
  if (week) { week._trip = true; (per.long ||= {}).wk = vpNum(week); }
  const out = VD_TRIP.map(([id]) => ({ id, label: { short: de ? "Letzte" : "Last", day: de ? "Heute" : "Today", month: de ? "Monat" : "Month", long: de ? "Langzeit" : "Long term" }[id], ...(per[id] || {}) })).filter((x) => x.km != null || x.du != null || x.wk != null);
  return out;
}
function vdCollect(hass, own, used, L) {
  const de = L === "de", groups = { energy: [], tech: [], body: [], misc: [] }, seen = new Set();
  const fmt = (e) => { try { if (hass.formatEntityState) return hass.formatEntityState(e.st); } catch (x) { /* ältere HA */ } const u = vpUnit(e), w = { on: de ? "an" : "on", off: de ? "aus" : "off" }[e.st.state]; return w || `${e.st.state}${u ? ` ${u}` : ""}`; };
  for (const e of own) {
    if (!e.st || e._trip || VD_SKIP.test(e.k) || !["sensor", "binary_sensor", "lock", "switch", "number", "select", "climate"].includes(e.domain)) continue;
    const body = /door|_tur|tuer|window|fenster|lock|schloss|verriegel|trunk|kofferraum|hood|motorhaube|bonnet|tailgate|heckklappe|roof|dach|cabrio/.test(e.k);
    if (used.has(e.eid) && !body) continue;
    const key = `${e.key}|${e.st.state}`; if (seen.has(key)) continue; seen.add(key);
    const row = { eid: e.eid, label: vdLabel(e.name, L), value: e.avail ? fmt(e) : (de ? "nicht verfügbar" : "unavailable"), num: vpNum(e) != null && !!vpUnit(e), unit: vpUnit(e), dc: vpDc(e), avail: e.avail };
    const g = body ? "body" : /range|reichweite|tank|fuel|kraftstoff|charg|lade|soc|battery_level|akkustand|adblue|energy|energie|consumption|verbrauch|plug|cable|kabel|connector|stecker|prognose/.test(e.k) ? "energy" : /voltage|spannung|batter|coolant|kuhl|temp|altitude|hohe|normalhohe|direction|richtung|brake|bremse|light|licht|heating|heizung|oil|_ol|tire|reifen|pressure|druck|engine|motor|state|zustand|teleservice|climat|klima|speed|nachladung/.test(e.k) ? "tech" : "misc";
    groups[g].push(row);
  }
  return groups;
}
function vdAlerts(hass, own, L) {
  const de = L === "de", out = [];
  for (const e of own) {
    if (!e.avail) continue; const k = e.k, on = e.st.state === "on", v = vpNum(e);
    if (/check_?control/.test(k) && v != null && v > 0) out.push({ lvl: "bad", icon: "alert", title: de ? `Check-Control: ${v} ${v === 1 ? "Meldung" : "Meldungen"}` : `Check control: ${v} ${v === 1 ? "message" : "messages"}`, sub: de ? "Bitte im Auto oder in der App ansehen" : "See the car or the app" });
    else if (/nachladung|needs?_?recharg|low_?12v|battery_?recharge/.test(k) && (on || (v != null && v > 0))) out.push({ lvl: "bad", icon: "battery", title: de ? "12-V-Batterie nachladen" : "Recharge the 12 V battery", sub: de ? "Das Auto meldet niedrige Bordnetzspannung" : "The car reports a low 12 V battery" });
    else if (/(boardnet|bordnetz|batteriespannung|12v).*(volt|spannung)|batteriespannung/.test(k) && vpUnit(e) === "V" && v != null && v > 6 && v < 11.8) out.push({ lvl: "bad", icon: "battery", title: de ? "12-V-Batterie schwach" : "12 V battery low", sub: `${vpFmt(v, 1, L)} V` });
    else if (e.domain === "binary_sensor" && ["problem", "safety"].includes(vpDc(e)) && on) out.push({ lvl: "bad", icon: "alert", title: vdLabel(e.name, L), sub: "" });
    else if (e.domain === "binary_sensor" && /parking_?light|standlicht|light_state_parking/.test(k) && on) out.push({ lvl: "bad", icon: "bulb", title: de ? "Standlicht an" : "Parking lights on", sub: "" });
    else if (e.domain === "binary_sensor" && /window_heating|scheibenheizung|heckscheibe/.test(k) && on) out.push({ lvl: "info", icon: "fan", title: de ? "Scheibenheizung läuft" : "Window heating on", sub: /rear|hinten|heck/.test(k) ? (de ? "hinten" : "rear") : /front|vorn/.test(k) ? (de ? "vorn" : "front") : "" });
  }
  const seen = new Set(); return out.filter((a) => { const x = a.title + a.sub; if (seen.has(x)) return false; seen.add(x); return true; });
}
function buildVehicleModel(hass, g, cfg, lang) {
  const T = I18N[lang];
  const { pick, pickAll, own, used } = vpCtx(g);
  const S = (e) => e.domain === "sensor";
  const pct = (e) => vpUnit(e) === "%";
  const dist = (e) => vpDc(e) === "distance" || /^(km|mi|m)$/i.test(vpUnit(e));
  const km = (e) => { let v = vpNum(e); if (v == null) return null; const u = vpUnit(e).toLowerCase(); if (u === "m") v /= 1000; else if (u === "mi") v *= 1.609344; return v; };
  const NOAUX = /12_?v|starter|boardnet|bordnetz|aux|phone|handy|key|schlussel|tracker|voltage|spannung|health|gesundheit|range|reichweite|soll|target|ziel|limit|minimum|nachladung/;
  const m = {
    type: "car", profile: "vehicle", name: cfg.name || g.name, key: g.key, demo: false, source: "ext",
    platformLabel: (own.find((e) => e.avail && e.platform && e.platform !== "extra")?.platform || "").replace(/_/g, " ").toUpperCase(),
    programs: [], options: [], consumables: [], controls: {}, actions: {}, more: [], counters: [], svcActions: [], info: [], temp: {},
  };
  // Energie
  const soc = pick((e) => S(e) && pct(e) && (vpDc(e) === "battery" || /soc|state_of_charge|ladezustand|ladestand|akku|battery_level|batteriestand|charge_level|hv_?batt/.test(e.k)) && !NOAUX.test(e.k));
  const fuel = pick((e) => S(e) && pct(e) && /fuel|kraftstoff|tank|benzin|diesel|petrol|gasoline/.test(e.k) && !/range|reichweite|adblue|water|wasser|consum|verbrauch/.test(e.k));
  const fuelL = fuel ? null : pick((e) => S(e) && (vpDc(e) === "volume_storage" || /^l$/i.test(vpUnit(e))) && /fuel|kraftstoff|tank/.test(e.k));
  const RX_NOT = /at_?100|max|full|voll|adblue|prognose|forecast|wahrend|during|threshold|schwell/;
  const rE = pick((e) => S(e) && dist(e) && /range|reichweite/.test(e.k) && /electric|elektr|_ev|ev_|battery|batter|akku|secondary|hv_/.test(e.k) && !RX_NOT.test(e.k));
  const rF = pick((e) => S(e) && dist(e) && /range|reichweite/.test(e.k) && /fuel|gas|gazoline|petrol|benzin|diesel|combust|verbrenn|primary|tank|engine/.test(e.k) && !/secondary|electric|elektr/.test(e.k) && !RX_NOT.test(e.k));
  const rT = pick((e) => S(e) && dist(e) && /range|reichweite/.test(e.k) && !RX_NOT.test(e.k));
  m.soc = vpNum(soc); m.fuel = vpNum(fuel); m.fuelL = vpNum(fuelL);
  if (m.fuel == null && m.fuelL != null && +cfg.tank_size > 0) m.fuel = Math.min(100, (m.fuelL / +cfg.tank_size) * 100);
  m.rangeE = km(rE); m.rangeF = km(rF);
  const hasE = m.soc != null || m.rangeE != null, hasF = fuel || fuelL || m.rangeF != null;
  m.drive = cfg.drive || (hasE && hasF ? "phev" : hasE ? "ev" : "ice");
  let rt = km(rT);
  if (rt != null && m.drive === "ev" && m.rangeE == null) { m.rangeE = rt; rt = null; }
  if (rt != null && m.drive === "ice" && m.rangeF == null) { m.rangeF = rt; rt = null; }
  m.range = rt ?? (m.rangeE != null && m.rangeF != null ? m.rangeE + m.rangeF : m.rangeE ?? m.rangeF);
  m.odo = km(pick((e) => S(e) && /odometer|mileage|kilometerstand|km_?stand|odo_|total_?distance|gesamtkilometer/.test(e.k)));
  // Laden
  const chB = pick((e) => e.domain === "binary_sensor" && (vpDc(e) === "battery_charging" || (/charging|ladestatus|ladevorgang|ladt/.test(e.k) && !/cable|kabel|plug|stecker|connector|flap|klappe/.test(e.k))));
  const chS = chB ? null : pick((e) => S(e) && /charging_?(state|status)|charge_?state|ladestatus|ladevorgang/.test(e.k) && !/type|art|mode|modus|connector/.test(e.k));
  m.charging = chB ? chB.st.state === "on" : chS ? /^(charging|laden|ladt|in_?progress|active|on|true|charge|fast_?charging|ac|dc|conservation)$/i.test(chS.st.state) : false;
  const plB = pick((e) => e.domain === "binary_sensor" && (vpDc(e) === "plug" || /plug|stecker|cable_?connected|kabel/.test(e.k)));
  const plS = plB ? null : pick((e) => S(e) && /connector_?state|plug_?state|steckerstatus|external_power|cable/.test(e.k));
  m.plugged = plB ? plB.st.state === "on" : plS ? /connected|plugged|verbunden|station|locked|ready/i.test(plS.st.state) && !/disconn|unplug|getrennt|^not/i.test(plS.st.state) : m.charging;
  const chP = pick((e) => S(e) && (vpDc(e) === "power" || /^(k?w)$/i.test(vpUnit(e))) && /charg|lade/.test(e.k));
  if (chP && vpNum(chP) != null) m.chargePower = vpUnit(chP).toLowerCase() === "w" ? vpNum(chP) / 1000 : vpNum(chP);
  const chT = pick((e) => S(e) && vpDc(e) === "duration" && /charg|lade/.test(e.k) && /left|remain|rest|verbleib|time|dauer|zeit/.test(e.k));
  const sec = chT ? toSeconds(chT.st) : null;
  m.chargeLeft = sec != null && sec > 0 ? sec : null;
  const chE = pick((e) => S(e) && vpDc(e) === "timestamp" && /charg|lade/.test(e.k) && /estimat|complet|end|finish|reached|fertig|ende/.test(e.k));
  const te = vpTs(chE);
  m.chargeEnd = te && te > Date.now() ? te : m.chargeLeft ? Date.now() + m.chargeLeft * 1000 : null;
  const tgt = pick((e) => ["sensor", "number"].includes(e.domain) && pct(e) && /target|soll|ziel|limit|max_?soc|charge_?limit/.test(e.k) && /charg|lade|soc|batter|akku|zustand/.test(e.k));
  m.target = vpNum(tgt);
  if (tgt?.domain === "number" && tgt.avail) m.targetCtl = { entity: tgt.eid, min: +tgt.st.attributes.min || 0, max: +tgt.st.attributes.max || 100, step: +tgt.st.attributes.step || 5 };
  const chSw = pick((e) => e.domain === "switch" && /charg|lade/.test(e.k) && !/limit|port|flap|klappe|plug|stecker|socket/.test(e.k));
  if (chSw) m.chargeSw = { entity: chSw.eid, on: chSw.st.state === "on", avail: chSw.avail };
  // Eigene Tasten für die Wallbox, zum Beispiel Skripte. Läuft ein Vorgang, wird aus Starten Beenden.
  if (cfg.charge_start || cfg.charge_stop || cfg.charge_cheap) {
    const run = vpOn(hass, cfg.charge_running, 0) ?? m.charging, plug = run || (vpOn(hass, cfg.charge_plug, 1) ?? m.plugged);
    m.wallbox = { run, plug, act: run ? (vpUsable(hass, cfg.charge_stop) ? "stop" : null) : plug && vpUsable(hass, cfg.charge_start) ? "start" : null };
    if (!run && plug && vpUsable(hass, cfg.charge_cheap)) {
      const at = Date.parse(String(hass.states[cfg.charge_plan]?.state || "").replace(" ", "T")), on = !!vpOn(hass, cfg.charge_planned, 0);
      m.wallbox.cheap = { on, at: on && at > Date.now() - 6e5 ? at : null };
    }
  }
  // Schloss
  const lk = pick((e) => e.domain === "lock" && !/charg|port|flap|klappe|cable|kabel/.test(e.k));
  if (lk) m.lock = { entity: lk.eid, ctl: lk.avail, state: lk.st.state === "locked" ? "locked" : ["unlocked", "open"].includes(lk.st.state) ? "unlocked" : null };
  else {
    const lb = pick((e) => e.domain === "binary_sensor" && vpDc(e) === "lock" && !vpPos(e.k) && !/trunk|tailgate|boot|kofferraum|hood|bonnet|motorhaube|charg|flap|klappe|tank|fuel/.test(e.k));
    const ls = lb ? null : pick((e) => S(e) && /lock|verriegel|zustand_der_turen|status_der_turen|doors_?locked|door_?lock/.test(e.k) && !vpPos(e.k));
    if (lb) m.lock = { state: lb.st.state === "on" ? "unlocked" : lb.st.state === "off" ? "locked" : null };
    else if (ls) { const v = norm(ls.st.state); m.lock = { state: /^(secured|locked|lock|verriegelt|closed_?locked|double_?locked|true)$/.test(v) ? "locked" : /unlock|entriegelt|open|selective|false/.test(v) ? "unlocked" : null }; }
  }
  pickAll((e) => e.domain === "binary_sensor" && vpDc(e) === "lock"); // Einzelschlösser nicht weiter auswerten
  // Öffnungen
  const opens = [];
  pickAll((e) => e.domain === "binary_sensor" && ["door", "opening", "window", "garage_door"].includes(vpDc(e)) && !/charg|lade|flap|klappe|tank|port/.test(e.k))
    .forEach((e) => opens.push({ part: vpDc(e) === "window" ? "window" : vpPart(e.k), pos: vpPos(e.k), open: e.st.state === "on", avail: e.avail }));
  pickAll((e) => S(e) && /window|fenster|roof|dach|sunroof/.test(e.k) && (/^(open|closed|intermediate|tilt|ajar|geoffnet|geschlossen|closedsecured|opensecured)/i.test(e.st.state) || /open/.test(vpUnit(e))))
    .forEach((e) => { const v = norm(e.st.state); const p = /open/.test(vpUnit(e)) ? (vpNum(e) || 0) > 0 : /^(open|intermediate|tilt|ajar|geoffnet|opensecured)/.test(v); opens.push({ part: /roof|dach/.test(e.k) ? "roof" : "window", pos: vpPos(e.k), open: p, avail: e.avail }); });
  m.opens = opens.filter((o) => o.avail);
  // Klima, Ort, Bild
  const cl = pick((e) => e.domain === "climate");
  const clSw = cl ? null : pick((e) => ["switch", "button"].includes(e.domain) && /climat|klima|preheat|standheiz|vorklima|precondition|aircon|hvac|defrost|heater/.test(e.k));
  const clS = pick((e) => S(e) && /climati[sz]ation_?(state|status)|klimatisierung|climate_?state/.test(e.k));
  const clOn = cl ? !["off", "unavailable"].includes(cl.st.state) : clSw?.domain === "switch" ? clSw.st.state === "on" : clS ? !/^(off|aus|inactive|idle|false|none)$/i.test(clS.st.state) : false;
  if (cl || clSw) m.climate = { entity: (cl || clSw).eid, domain: (cl || clSw).domain, on: clOn, avail: (cl || clSw).avail };
  m.climateOn = clOn;
  const trk = pick((e) => e.domain === "device_tracker");
  if (trk) {
    let n = trk.st.state;
    if (n === "home") n = T.home || (lang === "de" ? "Zuhause" : "Home");
    else if (n === "not_home") n = T.v_away;
    else { const z = Object.values(hass.states).find((s) => s.entity_id.startsWith("zone.") && norm(s.attributes.friendly_name) === norm(n)); if (z) n = z.attributes.friendly_name; }
    m.loc = { entity: trk.eid, name: trk.avail ? n : null, addr: trk.st.attributes.address || trk.st.attributes.formatted_address || null };
    const la = +trk.st.attributes.latitude, lo = +trk.st.attributes.longitude;
    if (trk.avail && isFinite(la) && isFinite(lo) && (la || lo)) Object.assign(m.loc, { lat: la, lon: lo });
  }
  if (!m.loc?.lat) {
    const la = vpNum(pick((e) => S(e) && /latitude|breite|^lat_|_lat$/.test(e.k))), lo = vpNum(pick((e) => S(e) && /longitude|lange|^lon_|_lon$|_lng$/.test(e.k)));
    if (la != null && lo != null) m.loc = { ...(m.loc || {}), name: m.loc?.name ?? null, lat: la, lon: lo };
  }
  const zh = hass.states["zone.home"]?.attributes;
  if (m.loc?.lat != null && zh?.latitude != null) { m.loc.homeKm = vpDist(m.loc.lat, m.loc.lon, zh.latitude, zh.longitude); m.loc.home = { lat: zh.latitude, lon: zh.longitude }; }
  const img = pick((e) => e.domain === "image" && e.avail && e.st.attributes.entity_picture && !/qr|map|karte/.test(e.k));
  m.picture = cfg.picture || img?.st.attributes.entity_picture || null;
  // Kacheln
  const tiles = [];
  const add = (label, val, unit) => { if (val != null && val !== "") tiles.push({ label, value: val, unit }); };
  if (m.charging && m.chargePower != null) add(T.v_power, vpFmt(m.chargePower, 1, lang), "kW");
  const ot = pick((e) => S(e) && vpDc(e) === "temperature" && /outside|aussen|ambient|exterior|outdoor/.test(e.k));
  add(T.v_outside, ot && vpNum(ot) != null ? vpFmt(vpNum(ot), 0, lang) : null, "°C");
  const cf = pick((e) => S(e) && /l\/100|liter|l per/i.test(vpUnit(e)) && /consum|verbrauch/.test(e.k));
  const ce = pick((e) => S(e) && /kwh\/100/i.test(vpUnit(e)) && /consum|verbrauch/.test(e.k));
  const both = m.drive === "phev" && cf && ce;
  if (m.drive !== "ev") add(both ? `${T.v_cons} ${T.v_tank}` : T.v_cons, cf && vpNum(cf) != null ? vpFmt(vpNum(cf), 1, lang) : null, "l/100km");
  if (m.drive !== "ice") add(both ? `${T.v_cons} ${T.v_battery}` : T.v_cons, ce && vpNum(ce) != null ? vpFmt(vpNum(ce), 1, lang) : null, "kWh/100km");
  const oil = pick((e) => S(e) && pct(e) && /oil|olstand|ol_?level|motorol/.test(e.k) && !/service|inspection|wechsel|change/.test(e.k));
  add(T.v_oil, oil && vpNum(oil) != null ? vpFmt(vpNum(oil), 0, lang) : null, "%");
  const tires = pickAll((e) => S(e) && (vpDc(e) === "pressure" || /bar|psi|kpa/i.test(vpUnit(e))) && /tire|tyre|reifen|wheel|rad/.test(e.k)).map((e) => ({ v: vpNum(e), u: vpUnit(e) })).filter((x) => x.v != null);
  if (tires.length) { const mn = tires.reduce((a, b) => (b.v < a.v ? b : a)); add(T.v_tire, vpFmt(mn.v, /bar/i.test(mn.u) ? 1 : 0, lang), mn.u); }
  m.tiles = tiles;
  // Alle Daten (nach dem Rest, damit schon Gezeigtes nicht doppelt kommt) – siehe unten nach dem Service
  // Service
  const svc = new Map();
  pickAll((e) => S(e) && /inspection|inspektion|service|wartung|oil|olwechsel|ol_?service|cbs|_hu_|tuv|abgas|vehicle_?check/.test(e.k) && !/threshold|schwellwert|anzahl|count|meldungen|condition_based|teleservice|verfugbarkeit|level|stand/.test(e.k))
    .forEach((e) => {
      const kind = /oil|olwechsel|ol_/.test(e.k) ? "oil" : /_hu_|tuv|abgas|vehicle_?check/.test(e.k) ? "hu" : /inspection|inspektion/.test(e.k) ? "insp" : "gen";
      const it = svc.get(kind) || { kind }; svc.set(kind, it);
      const dcl = vpDc(e), u = vpUnit(e).toLowerCase();
      if (dcl === "timestamp" || dcl === "date") { const t = vpTs(e); if (t) it.date = t; }
      else if (dcl === "duration" || u === "d") { const s = toSeconds(e.st); if (s != null) it.days = Math.round(s / 86400); }
      else if (dist(e) || /distanz|distance|km/.test(e.k)) { const k = vpNum(e); if (k != null) it.km = k; }
    });
  const now = Date.now();
  m.service = [...svc.values()].map((it) => {
    const days = it.date ? Math.round((it.date - now) / 86400000) : it.days;
    if (days == null && it.km == null) return null;
    return { kind: it.kind, label: { oil: T.v_oilchange, hu: T.v_hu, insp: T.v_inspection, gen: T.v_service_gen }[it.kind], days, date: it.date || (it.days != null ? now + it.days * 86400000 : null), km: it.km != null && it.km > 0 ? it.km : null, due: days != null ? days <= 0 : false, soon: days != null && days > 0 && days <= 30 };
  }).filter(Boolean).sort((a, b) => (b.due - a.due) || ((a.days ?? 9e9) - (b.days ?? 9e9)));
  // Weitere Knöpfe (Hupe, Licht, Aktualisieren …)
  m.buttons = pickAll((e) => e.domain === "button" && e.avail && !e.cat).slice(0, 6).map((e) => ({ entity: e.eid, label: e.name }));
  own.forEach((e) => { delete e._trip; });
  m.trips = vdTrips(own, lang);
  m.data = vdCollect(hass, own, used, lang);
  m.alertsX = vdAlerts(hass, own, lang);
  // Zustand
  const open = m.opens.filter((o) => o.open);
  const pn = (o) => (o.part === "door" && o.pos ? T[`v_p_${o.pos}`] : T[`v_p_${o.part}`]);
  m.openText = open.length === 1 ? T.v_open.replace("{p}", pn(open[0])) : open.length > 1 ? T.v_n_open.replace("{n}", open.length) : null;
  m.status = m.charging ? "charging" : open.length ? "open" : "idle";
  m.running = m.charging;
  m.ringPct = m.drive === "ice" ? m.fuel : m.soc;
  m.progress = null;
  const parts = [];
  if (m.openText) parts.push(m.openText);
  if (m.charging) { parts.push(T.v_charging); if (m.chargeEnd) parts.push(`${lang === "de" ? "fertig" : "done"} ${fmtClock(new Date(m.chargeEnd))}`); else if (m.chargePower) parts.push(`${vpFmt(m.chargePower, 1, lang)} kW`); }
  else {
    if (m.lock?.state && !m.openText) parts.push(m.lock.state === "locked" ? T.v_locked : T.v_unlocked);
    if (m.loc?.name) parts.push(m.loc.name);
    if (m.plugged && m.drive !== "ice") parts.push(T.v_plugged);
    if (m.climateOn) parts.push(T.v_climate_on);
  }
  if (!parts.length) parts.push(T.v_ready);
  m.statusText = parts.join(" · ");
  return m;
}

const VP_PST = [[/^(printing|running|druckt|busy|in_?progress|started|resum|print)/, "run"], [/prepar|heat|slic|init|warm|calib|homing|level|vorbereit|aufheiz|download/, "prepare"], [/paus/, "pause"], [/finish|complet|done|fertig|success/, "finished"], [/fail|error|fehler|cancel|abort|stopped/, "error"], [/idle|standby|ready|operational|bereit|online|available|leerlauf|^on$/, "idle"], [/offline|disconnect|unavail|^off$/, "offline"]];
function vpPrintStatus(v) { const s = norm(v); for (const [rx, k] of VP_PST) if (rx.test(s)) return k; return null; }
function buildPrinterModel(hass, g, cfg, lang) {
  const T = I18N[lang];
  const { pick, own } = vpCtx(g);
  const S = (e) => e.domain === "sensor";
  const temp = (e) => S(e) && (vpDc(e) === "temperature" || /°c|°f/i.test(vpUnit(e)));
  const m = {
    type: "printer3d", profile: "printer", name: cfg.name || g.name, key: g.key, demo: false, source: "ext",
    platformLabel: [...new Set(own.map((e) => e.platform).filter((p) => p && p !== "extra"))].slice(0, 1).map((p) => p.replace(/_/g, " ").toUpperCase()).join(""),
    programs: [], options: [], consumables: [], controls: {}, actions: {}, more: [], counters: [], svcActions: [], info: [], temp: {},
  };
  const stE = pick((e) => S(e) && /print_?(status|state)|druckstatus|current_?state|printer_?state|job_?state|state_?message|print_?stage/.test(e.k) && !/ams|dry|trock|sd_|filament|wechsel/.test(e.k));
  const prB = stE ? null : pick((e) => e.domain === "binary_sensor" && /printing|druckt/.test(e.k));
  const stage = pick((e) => S(e) && /current_?stage|arbeitsschritt|print_?sub_?stage/.test(e.k));
  const online = pick((e) => e.domain === "binary_sensor" && (vpDc(e) === "connectivity" || /online|connected/.test(e.k)));
  let st = stE ? vpPrintStatus(stE.st.state) : prB ? (prB.st.state === "on" ? "run" : "idle") : null;
  if (!st && stE && !stE.avail) st = "offline";
  if (online && online.st.state === "off") st = "offline";
  const prg = pick((e) => S(e) && vpUnit(e) === "%" && /progress|fortschritt|completion|percent|job_?percentage/.test(e.k) && !/download|trock|dry|upload|filament|ams/.test(e.k));
  const rem = pick((e) => S(e) && (vpDc(e) === "duration" || /^(s|min|h|d)$/.test(vpUnit(e))) && /remaining|verbleib|time_?left|restzeit|time_?remaining|eta/.test(e.k) && !/dry|trock/.test(e.k));
  const endE = pick((e) => S(e) && vpDc(e) === "timestamp" && /end_?time|endzeit|finish|completion|estimated|eta/.test(e.k));
  const ela = pick((e) => S(e) && (vpDc(e) === "duration" || /^(s|min|h)$/.test(vpUnit(e))) && /elapsed|verstrichen|print_?time|druckzeit|print_?duration/.test(e.k) && !/remaining|verbleib|total|gesamt/.test(e.k));
  const lyT = pick((e) => S(e) && /total_?layer|gesamtzahl_der_schichten|layer_?total|total_?layers|layer_?count|schichten_?gesamt/.test(e.k));
  const lyC = pick((e) => S(e) && /current_?layer|aktuelle_?schicht|layer_?current|^sensor\.[a-z0-9_]*_layer( |$)|schicht/.test(e.k));
  const job = pick((e) => S(e) && /task_?name|name_der_aufgabe|job_?name|print_?name|current_?print|subtask|projekt/.test(e.k))
    || pick((e) => S(e) && /file_?name|dateiname|current_?file|gcode/.test(e.k) && !/download|heruntergeladen/.test(e.k));
  const wt = pick((e) => S(e) && vpUnit(e) === "g" && /weight|gewicht/.test(e.k) && !/remaining|tray|spool/.test(e.k));
  const ln = pick((e) => S(e) && vpUnit(e) === "m" && /length|lange/.test(e.k));
  const hours = pick((e) => S(e) && /total_?usage|gesamtnutzung|print_?hours|betriebsstunden|total_?print_?time/.test(e.k));
  const rawStage = stage?.avail ? String(stage.st.state) : "";
  if (st === "run" && rawStage && !/^(printing|print|druckt|idle|none|unknown)$/i.test(rawStage) && vpPrintStatus(rawStage) === "prepare") st = "prepare";
  m.pstatus = st || "idle";
  m.status = { run: "run", prepare: "run", pause: "pause", finished: "finished", error: "error", idle: "ready", offline: "offline" }[m.pstatus];
  m.running = ["run", "prepare", "pause"].includes(m.pstatus);
  m.progress = vpNum(prg);
  const rs = rem ? toSeconds(rem.st) : null;
  m.remaining = m.running && rs != null && rs > 0 ? rs : null;
  const te = vpTs(endE);
  m.end = m.running ? (te && te > Date.now() - 60000 ? new Date(te) : m.remaining ? new Date(Date.now() + m.remaining * 1000) : null) : null;
  m.elapsed = ela ? toSeconds(ela.st) : null;
  m.layer = vpNum(lyC); m.layers = vpNum(lyT);
  if (m.layers != null && m.layers <= 0) m.layers = null;
  let jn = job?.avail ? String(job.st.state) : "";
  jn = jn.split(/[\\/]/).pop().replace(/\.(gcode|3mf|bgcode|gco|g)$/i, "").replace(/\.gcode$/i, "");
  m.job = /^(plate_\d+|unknown|none|)$/i.test(jn) ? null : jn;
  m.program = { label: m.job || T.p_printing };
  m.weight = vpNum(wt) > 0 ? vpNum(wt) : null; m.length = vpNum(ln) > 0 ? vpNum(ln) : null;
  m.hours = hours ? toSeconds(hours.st) : null;
  m.phase = rawStage && m.pstatus === "prepare" ? cap(rawStage.replace(/_/g, " ")) : null;
  // Temperaturen
  const TG = /target|ziel|soll|setpoint/;
  const nz = (side) => {
    const sideRx = side === "l" ? /left|links|linke/ : side === "r" ? /right|rechts|rechte/ : null;
    const base = (e) => temp(e) && /nozzle|duse|hotend|extruder|tool\d?/.test(e.k) && (sideRx ? sideRx.test(e.k) : !/left|links|linke|right|rechts|rechte/.test(e.k));
    const cur = pick((e) => base(e) && !TG.test(e.k)), tg = pick((e) => base(e) && TG.test(e.k));
    return cur ? { cur: vpNum(cur), tgt: vpNum(tg) } : null;
  };
  const nl = nz("l"), nr = nz("r"), n0 = nz(null);
  const actN = pick((e) => S(e) && /active_?nozzle|aktive_?duse|active_?extruder|active_?tool/.test(e.k));
  const an = actN?.avail ? (/left|links|^0$/i.test(actN.st.state) ? "l" : /right|rechts|^1$/i.test(actN.st.state) ? "r" : null) : null;
  const bedC = pick((e) => temp(e) && /bed|bett|heater_?bed|plate/.test(e.k) && !TG.test(e.k)), bedT = pick((e) => temp(e) && /bed|bett|heater_?bed|plate/.test(e.k) && TG.test(e.k));
  const chC = pick((e) => temp(e) && /chamber|kammer|druckraum|enclosure|gehause/.test(e.k) && !TG.test(e.k)), chT = pick((e) => temp(e) && /chamber|kammer|druckraum|enclosure/.test(e.k) && TG.test(e.k));
  const temps = [];
  if (nl && nr) { temps.push({ k: "nozzle", label: T.p_nozzle_l, cur: nl.cur, tgt: nl.tgt, act: an === "l" }); temps.push({ k: "nozzle", label: T.p_nozzle_r, cur: nr.cur, tgt: nr.tgt, act: an === "r" }); }
  else if (n0 || nl || nr) { const n = n0 || nl || nr; temps.push({ k: "nozzle", label: T.p_nozzle, cur: n.cur, tgt: n.tgt }); }
  if (bedC) temps.push({ k: "bed", label: T.p_bed, cur: vpNum(bedC), tgt: vpNum(bedT) });
  if (chC) temps.push({ k: "chamber", label: T.p_chamber, cur: vpNum(chC), tgt: vpNum(chT) || null });
  m.temps = temps.filter((t) => t.cur != null);
  // Licht, Kamera, Titelbild, Knöpfe
  const lt = pick((e) => e.domain === "light" && e.avail && !/bed|bett|heiz/.test(e.k)) || pick((e) => e.domain === "switch" && /light|licht|beleuchtung|led|lamp/.test(e.k));
  if (lt) m.light = { control: lt.avail, on: lt.st.state === "on", entity: lt.eid, domain: lt.domain };
  const cam = pick((e) => e.domain === "camera");
  if (cam) m.camera = cam.eid;
  const cover = pick((e) => e.domain === "image" && e.avail && e.st.attributes.entity_picture && /cover|titel|thumbnail|preview|vorschau|model_?image/.test(e.k));
  m.cover = cover ? cover.st.attributes.entity_picture : cfg.picture || null;
  const bt = (rx) => pick((e) => e.domain === "button" && rx.test(e.k) && !/dry|trock|ams|filament|unload|load/.test(e.k));
  m.actions = { pause: bt(/pause/)?.eid, resume: bt(/resume|fortsetz|continue/)?.eid, stop: bt(/stop|abbrech|cancel|abort/)?.eid };
  const err = pick((e) => e.domain === "binary_sensor" && /print_?error|druckfehler|printer_?error/.test(e.k));
  if (m.pstatus === "error" || err?.st.state === "on") m.banner = { kind: "error", title: T.p_error_t, text: T.p_error_d };
  // Filament (eigene Einträge und Unter-Geräte wie AMS / externe Spule)
  const trays = g.entities.filter((e) => e.st && e.domain === "sensor" && typeof e.st.attributes.color === "string" && /^#[0-9a-f]{6}/i.test(e.st.attributes.color)
    && ("remain" in e.st.attributes || "tray_uuid" in e.st.attributes || "type" in e.st.attributes) && !/active_?(slot|tray|spool)|aktiver_?slot|aktive_?spule|extruder|in_?use/.test(e.k));
  const groups = new Map();
  for (const e of trays) {
    const a = e.st.attributes, dev = e.devName;
    const gk = e.reg?.device_id || "main";
    if (!groups.has(gk)) {
      const dents = e.child ? g.entities.filter((x) => x.reg?.device_id === e.reg?.device_id && x.st) : [];
      const hum = dents.find((x) => vpDc(x) === "humidity" || (/humid|feucht/.test(x.k) && vpUnit(x) === "%"));
      const tmp = dents.find((x) => vpDc(x) === "temperature" && !/dry|trock/.test(x.k));
      const noz = dents.find((x) => /connected_?nozzle|verbundene_?duse|nozzle/.test(x.k) && /left|right|links|rechts/i.test(x.st.state));
      groups.set(gk, { label: dev ? (dev.model && !/^(none|null)$/i.test(dev.model) ? dev.model : (dev.name_by_user || dev.name)) : T.p_filament, hum: vpNum(hum), temp: vpNum(tmp), nozzle: noz ? (/left|links/i.test(noz.st.state) ? T.p_left : T.p_right) : null, slots: [] });
    }
    const col = a.color.slice(0, 7), alpha = a.color.length >= 9 ? parseInt(a.color.slice(7, 9), 16) : 255;
    const empty = a.empty === true || /^(empty|leer|none)$/i.test(e.st.state) || alpha === 0;
    const r = +a.remain;
    groups.get(gk).slots.push({ color: empty ? null : col, name: empty ? T.p_empty : (a.type && a.type !== "Empty" ? `${String(a.name || e.st.state).replace(/^(bambu|generic)\s+/i, "")}` : e.st.state), remain: !empty && r >= 0 && a.remain_enabled !== false ? r : null, active: a.active === true || a.in_use === true, slot: +a.slot || null });
  }
  m.filament = [...groups.values()].filter((x) => x.slots.length).map((x) => ({ ...x, slots: x.slots.sort((a, b) => (a.slot || 0) - (b.slot || 0)) }));
  // Status-Text
  const P = { run: T.p_printing, prepare: m.phase || T.p_prepare, pause: T.p_paused, finished: T.p_finished, error: T.p_error, idle: T.p_idle, offline: T.p_offline }[m.pstatus];
  const parts = [P];
  if (m.running && m.job) parts.push(m.job);
  else if (m.pstatus === "finished" && te) parts.push(fmtClock(new Date(te)));
  else if (m.pstatus === "idle") { const b = m.temps.find((t) => t.k === "bed"); if (b) parts.push(`${T.p_bed} ${Math.round(b.cur)} °C`); }
  m.statusText = parts.join(" · ");
  m.ringPct = m.pstatus === "finished" ? 100 : m.progress;
  return m;
}
// Demo: echte Erkennung mit erfundenen Zuständen
function vpDemo(kind, lang, cfg) {
  const t = Date.now() / 1000;
  const S = {};
  const add = (eid, state, attrs = {}) => { S[eid] = { entity_id: eid, state: String(state), attributes: { friendly_name: eid.split(".")[1].replace(/_/g, " "), ...attrs } }; };
  if (kind === "car") {
    const soc = Math.round(40 + ((t / 6) % 40));
    add("sensor.demo_battery_level", soc, { unit_of_measurement: "%", device_class: "battery" });
    add("sensor.demo_fuel_level", 59, { unit_of_measurement: "%" });
    add("sensor.demo_range_electric", Math.round(soc * 0.45), { unit_of_measurement: "km", device_class: "distance" });
    add("sensor.demo_range_fuel", 290, { unit_of_measurement: "km", device_class: "distance" });
    add("sensor.demo_odometer", 62549, { unit_of_measurement: "km", device_class: "distance" });
    add("binary_sensor.demo_charging", "on", { device_class: "battery_charging" });
    add("binary_sensor.demo_plug", "on", { device_class: "plug" });
    add("sensor.demo_charging_power", 3.6, { unit_of_measurement: "kW", device_class: "power" });
    add("sensor.demo_charging_time_left", Math.round((80 - soc) * 4), { unit_of_measurement: "min", device_class: "duration" });
    add("sensor.demo_target_soc", 80, { unit_of_measurement: "%" });
    add("lock.demo_doors", "locked");
    add("binary_sensor.demo_door_front_left", "off", { device_class: "door" });
    add("binary_sensor.demo_door_front_right", "off", { device_class: "door" });
    add("binary_sensor.demo_trunk", "off", { device_class: "door" });
    add("binary_sensor.demo_window_front_left", "off", { device_class: "window" });
    add("sensor.demo_outside_temperature", 9, { unit_of_measurement: "°C", device_class: "temperature" });
    add("sensor.demo_inspection_due", new Date(Date.now() + 259 * 86400000).toISOString(), { device_class: "timestamp" });
    add("device_tracker.demo_position", "home");
  } else {
    const p = Math.round((t / 3) % 100);
    add("sensor.demo_print_status", "running");
    add("sensor.demo_print_progress", p, { unit_of_measurement: "%" });
    add("sensor.demo_remaining_time", Math.round((100 - p) * 2.4), { unit_of_measurement: "min", device_class: "duration" });
    add("sensor.demo_current_layer", Math.round(p * 3.7));
    add("sensor.demo_total_layer_count", 370);
    add("sensor.demo_task_name", "Benchy");
    add("sensor.demo_nozzle_temperature", 220, { unit_of_measurement: "°C", device_class: "temperature" });
    add("sensor.demo_nozzle_target_temperature", 220, { unit_of_measurement: "°C", device_class: "temperature" });
    add("sensor.demo_bed_temperature", 55, { unit_of_measurement: "°C", device_class: "temperature" });
    add("sensor.demo_bed_target_temperature", 55, { unit_of_measurement: "°C", device_class: "temperature" });
    add("sensor.demo_chamber_temperature", 25, { unit_of_measurement: "°C", device_class: "temperature" });
    add("light.demo_chamber_light", "on");
    add("button.demo_pause", "unknown"); add("button.demo_stop", "unknown");
    [["#2d2d2d", "PLA Matte", 78], ["#f5f5f5", "PLA Basic", 35], ["#e0332f", "PLA Basic", 92], ["#00000000", "Empty", -1]].forEach(([c, n, r], i) =>
      add(`sensor.demo_ams_slot_${i + 1}`, n, { color: c, name: n, type: n === "Empty" ? "Empty" : "PLA", remain: r, active: i === 1, slot: i + 1, empty: n === "Empty" }));
  }
  const hass = { states: S };
  const g = { key: `demo-${kind}`, name: cfg.name || I18N[lang][`t_${kind}`], generic: true, devices: [], platforms: [],
    entities: Object.keys(S).map((eid) => ({ eid, platform: "demo", rank: 0, reg: { entity_id: eid }, devName: null })) };
  enrich(hass, g);
  const m = kind === "car" ? buildVehicleModel(hass, g, { ...cfg, name: g.name }, lang) : buildPrinterModel(hass, g, { ...cfg, name: g.name }, lang);
  m.demo = true; m.platformLabel = "DEMO";
  return m;
}
// Fahrzeug von oben mit markierten Öffnungen
function vpTopView(opens, col) {
  const o = (part, pos) => opens.some((x) => x.open && x.part === part && (!pos || !x.pos || x.pos === pos));
  const W = "var(--hc-warn)";
  const side = (x, y, p, part = "door") => `<path d="M${x} ${y}v34" stroke="${o(part, p) ? W : col}" stroke-width="${o(part, p) ? 6 : 3}" stroke-linecap="round"/>${o(part, p) ? `<circle cx="${x < 60 ? x - 9 : x + 9}" cy="${y + 17}" r="7" fill="${W}"/><text x="${x < 60 ? x - 9 : x + 9}" y="${y + 21}" font-size="10" font-weight="800" text-anchor="middle" fill="#141414">!</text>` : ""}`;
  return `<svg class="vtop" width="110" height="196" viewBox="0 0 120 210" aria-hidden="true">
    <rect x="22" y="8" width="76" height="194" rx="30" fill="color-mix(in srgb,${col} 12%,transparent)" stroke="${col}" stroke-width="2.5"/>
    <path d="M30 30 Q60 18 90 30" stroke="${o("hood") ? W : col}" stroke-width="${o("hood") ? 6 : 2.5}" fill="none" stroke-linecap="round"/>
    <rect x="32" y="44" width="56" height="34" rx="8" fill="${o("window") ? "color-mix(in srgb,var(--hc-warn) 45%,transparent)" : "var(--hc-s2)"}"/>
    <rect x="34" y="88" width="52" height="40" rx="6" fill="${o("roof") ? "color-mix(in srgb,var(--hc-warn) 45%,transparent)" : "transparent"}" stroke="var(--hc-s2)" stroke-width="2"/>
    <rect x="32" y="138" width="56" height="26" rx="8" fill="var(--hc-s2)"/>
    <path d="M32 184 Q60 194 88 184" stroke="${o("trunk") ? W : col}" stroke-width="${o("trunk") ? 6 : 2.5}" fill="none" stroke-linecap="round"/>
    ${side(22, 70, "fl")}${side(98, 70, "fr")}${side(22, 116, "rl")}${side(98, 116, "rr")}
  </svg>`;
}
function vpCarArt(col, m) {
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <g transform="translate(5 30) scale(2.5)"><path d="${VP_CAR_D}" fill="${col}" fill-opacity=".16" stroke="${col}" stroke-width="1.2" stroke-linejoin="round"/><path d="${VP_CAR_W}" fill="${col}" fill-opacity=".38"/>
  <circle cx="11" cy="17.5" r="3.4" fill="var(--hc-card)" stroke="${col}" stroke-width="1.2"/><circle cx="37" cy="17.5" r="3.4" fill="var(--hc-card)" stroke="${col}" stroke-width="1.2"/><circle cx="11" cy="17.5" r="1.2" fill="${col}"/><circle cx="37" cy="17.5" r="1.2" fill="${col}"/></g>
  ${m.charging ? `<path class="vbolt" d="M64 52 53 68h8l-2 11 11-16h-8z" fill="#ffd24a" stroke="#141414" stroke-width="1.5" stroke-linejoin="round"/>` : ""}
  ${m.plugged && m.drive !== "ice" ? `<path d="M112 66 Q118 66 118 76 L118 100" stroke="${col}" stroke-width="3" fill="none" stroke-linecap="round" stroke-dasharray="3 4"/>` : ""}
  ${m.climateOn ? `<path class="vair" d="M44 30q4-5 0-10M60 28q4-5 0-10M76 30q4-5 0-10" stroke="${col}" stroke-width="2.5" fill="none" stroke-linecap="round"/>` : ""}
  </svg>`;
}
function vpPrinterArt(col, pct) {
  const h = Math.round(40 * Math.max(0, Math.min(100, pct || 0)) / 100);
  return `<svg viewBox="0 0 120 120" aria-hidden="true">
  <rect x="18" y="14" width="84" height="92" rx="12" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-width="3"/>
  <path d="M18 30h84" stroke="${col}" stroke-width="3"/>
  <rect x="30" y="40" width="60" height="4" rx="2" fill="${col}" fill-opacity=".6"/>
  <g class="phead"><path d="M54 44h12l-3 7h-6z" fill="${col}"/></g>
  <rect x="38" y="${90 - h}" width="44" height="${h}" rx="3" fill="${col}" fill-opacity=".45"/>
  ${Array.from({ length: Math.floor(h / 5) }, (_, i) => `<path d="M38 ${90 - i * 5}h44" stroke="#000" stroke-opacity=".25" stroke-width="1"/>`).join("")}
  <path d="M28 92h64" stroke="${col}" stroke-width="4" stroke-linecap="round"/>
  </svg>`;
}
const VP_FUEL = "#ff9800", VP_LOW = "#f44336";
// Rondo oder Bubble Card? Liegt die Karte in Rondo oder steht Rondo in derselben Ansicht, übernimmt sie dessen Farben, Ecken und Schrift.
const RONDO_COLORS = { car: "#62d18c", printer3d: "#b79cff", fuel: "#ff8c3c", low: "#f0665b" };
const RONDO_R = { round: 28, soft: 18, square: 8 };
const hcViewRondo = new WeakMap();
function hcDeepHas(root, tag, depth = 0) {
  const r = root.shadowRoot || root;
  if (r.querySelector?.(tag)) return true;
  if (depth > 7) return false;
  for (const el of r.querySelectorAll?.("*") || []) if (el.shadowRoot && hcDeepHas(el, tag, depth + 1)) return true;
  return false;
}
function hcRondoAround(el) {
  let n = el;
  for (let i = 0; i < 60 && n; i++) {
    const tag = n.tagName || "";
    if (tag.startsWith("RONDO-")) return true;
    if (/^HUI-(SECTIONS-|MASONRY-|PANEL-|SIDEBAR-)?VIEW$/.test(tag)) {
      if (!customElements.get("rondo-card")) return false;
      const c = hcViewRondo.get(n);
      if (c && Date.now() - c.t < 15000) return c.v;
      const v = hcDeepHas(n, "rondo-card");
      hcViewRondo.set(n, { t: Date.now(), v });
      return v;
    }
    n = n.parentNode || n.host;
  }
  return null;
}
const VP_STYLE = `
.vgrid{display:grid;grid-template-columns:repeat(auto-fit,minmax(96px,1fr));gap:8px}
.vtile{background:var(--hc-s1);border-radius:18px;padding:10px 12px;display:flex;flex-direction:column;gap:3px;min-width:0}
.vtile .v{font-size:16px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.vtile .v small{font-size:12px;font-weight:500;color:var(--hc-muted)}
.vtile .lbl{display:flex;align-items:center;gap:4px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vtile.act{box-shadow:inset 0 0 0 2px var(--hc-accent)}
.vchips{display:flex;flex-wrap:wrap;gap:8px}
.vchip{display:inline-flex;align-items:center;gap:6px;padding:7px 11px;border-radius:99px;background:var(--hc-s1);font-size:12.5px;font-weight:600;color:color-mix(in srgb,var(--hc-ok) 45%,var(--hc-text))}
.vchip.warn{background:color-mix(in srgb,var(--hc-warn) 18%,transparent);color:color-mix(in srgb,var(--hc-warn) 70%,var(--hc-text))}
.vchip.neu{color:var(--hc-text)}
.vsplit{display:flex;gap:16px}.vsplit .dot{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:5px}
.vbars{flex:1;min-width:0;display:flex;flex-direction:column;gap:12px;justify-content:center}
.vbar{height:8px;border-radius:4px;background:var(--hc-s2);position:relative}.vbar i{display:block;height:100%;border-radius:4px}
.vbar .tg{position:absolute;top:-3px;bottom:-3px;width:2px;background:var(--hc-text);border-radius:1px}
.vsec{display:flex;align-items:center;justify-content:space-between;gap:8px}
.vrow{display:flex;align-items:center;gap:12px}.vrow .t{flex:1;min-width:0;display:flex;flex-direction:column}.vrow .t b{font-size:14px}
.vacts{display:flex;gap:8px}.vacts .abtn{flex:1;min-width:0;padding:0 10px;font-size:14px}
.vslots{display:grid;grid-template-columns:repeat(auto-fill,minmax(70px,1fr));gap:8px}
.vslot{background:var(--hc-s1);border-radius:16px;padding:8px 6px;display:flex;flex-direction:column;align-items:center;gap:4px;font-size:11.5px;text-align:center;min-width:0}
.vslot b{font-size:11.5px;line-height:1.2;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.vslot .vsw{width:30px;height:30px;border-radius:50%;position:relative;overflow:hidden;border:2px solid var(--hc-line)}
.vslot .vsw i{position:absolute;left:0;right:0;top:0;background:rgba(0,0,0,.5)}
.vslot.empty .vsw{border-style:dashed}.vslot.act{box-shadow:inset 0 0 0 2px var(--hc-accent)}
.vstep{display:flex;align-items:center;gap:6px}
.vcover{width:104px;height:104px;margin:8px;border-radius:50%;object-fit:cover;display:block;background:var(--hc-s1)}
.vpic{width:120px;height:120px;object-fit:contain;display:block}
.vmapwrap{display:flex;flex-direction:column;gap:inherit}
.vmapbox{position:relative;overflow:hidden;min-height:230px;transition:min-height .45s cubic-bezier(.65,0,.35,1)}
.vmapwrap.big .vmapbox{min-height:330px}
.vmapw,.vmaph{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.vmapw{-webkit-mask-image:linear-gradient(180deg,transparent 0,#000 24%,#000 72%,transparent 100%);mask-image:linear-gradient(180deg,transparent 0,#000 24%,#000 72%,transparent 100%)}
.vmaph{-webkit-mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.25) 15%,#000 34%,#000 100%);mask-image:linear-gradient(90deg,transparent 0,rgba(0,0,0,.25) 15%,#000 34%,#000 100%);-webkit-mask-size:200% 100%;mask-size:200% 100%;-webkit-mask-position:0 0;mask-position:0 0;-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;transition:-webkit-mask-position .45s cubic-bezier(.65,0,.35,1),mask-position .45s cubic-bezier(.65,0,.35,1)}
.ms6 .vmaph{-webkit-mask-image:linear-gradient(90deg,transparent 0,transparent 21%,#000 39%,#000 100%);mask-image:linear-gradient(90deg,transparent 0,transparent 21%,#000 39%,#000 100%)}
.vmapwrap.big .vmaph{-webkit-mask-position:100% 0;mask-position:100% 0}
.vmap{position:absolute;inset:0;transform-origin:76% 50%;transition:transform .45s cubic-bezier(.65,0,.35,1),filter .45s}
.vmapwrap.big .vmap{transform:translateX(-26%) scale(var(--vs,1.22))}
.vmap img{position:absolute;width:256px;height:256px;max-width:none;user-select:none}
.vtint{position:absolute;inset:0;background:var(--hc-accent);mix-blend-mode:color;opacity:0}
.ms3 .vtint{opacity:.32}
.vmapbox .vmap img{filter:invert(1) grayscale(1) brightness(.72) contrast(.95)}
.ms2 .vmap img,.ms3 .vmap img{filter:invert(1) grayscale(1) brightness(.52) contrast(1.02)}
.ms4 .vmap img{filter:invert(1) grayscale(1) brightness(.9) contrast(1.6)}.ms4 .vmap{opacity:.45}
.ms5 .vmap img{filter:invert(1) grayscale(1) brightness(.6) contrast(1)}.ms5:not(.big) .vmap{filter:blur(1.4px)}
.ms6 .vmap img{filter:invert(1) grayscale(1) brightness(.64) contrast(1)}
.vmapbox.black .vmap{opacity:.72}.ms4 .vmapbox.black .vmap{opacity:.34}
.vmapbox.bright .vmap img{filter:grayscale(1) contrast(.88) brightness(1.02)}
.ms2 .vmapbox.bright .vmap,.ms3 .vmapbox.bright .vmap{opacity:.62}.ms4 .vmapbox.bright .vmap{opacity:.38}.ms4 .vmapbox.bright .vmap img{filter:grayscale(1) contrast(1.5)}
.vmapbox.bright .vmap{opacity:.82}
.vmk{position:absolute;left:76%;top:50%;width:40px;height:40px;transform:translate(-50%,-50%);pointer-events:none;z-index:1;transition:left .45s cubic-bezier(.65,0,.35,1)}
.vmapwrap.big .vmk{left:50%}
.vmk i{position:absolute;inset:-10px;border-radius:50%;background:color-mix(in srgb,var(--hc-accent) 16%,transparent);animation:vping 3s ease-out infinite}
.vmk b{position:absolute;inset:0;border-radius:50%;background:rgba(30,31,34,.8);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);box-shadow:0 0 0 2px color-mix(in srgb,var(--hc-accent) 68%,transparent),0 4px 12px rgba(0,0,0,.45);display:grid;place-items:center;color:var(--hc-accent)}
.vmapbox.bright .vmk b{background:rgba(255,255,255,.88);box-shadow:0 0 0 2px color-mix(in srgb,var(--hc-accent) 75%,transparent),0 4px 12px rgba(0,0,0,.18)}
.vmk .vglyph{animation:vdrive 2.6s ease-in-out infinite;overflow:visible}
.vmk .vwh{transform-box:fill-box;transform-origin:center}
@keyframes vdrive{0%,100%{transform:translateY(0)}50%{transform:translateY(-1.5px)}}
@keyframes vping{0%{transform:scale(.7);opacity:.9}100%{transform:scale(1.35);opacity:0}}
.vhome{position:absolute;width:28px;height:28px;margin:-14px 0 0 -14px;border-radius:50%;display:grid;place-items:center;background:rgba(30,31,34,.85);color:var(--hc-sub,#a0a6af);box-shadow:0 0 0 1.5px color-mix(in srgb,currentColor 60%,transparent);z-index:1;opacity:0;transform:scale(.6);transition:opacity .3s,transform .3s;pointer-events:none}
.vmapbox.bright .vhome{background:rgba(255,255,255,.9)}
.vroute{position:absolute;left:50%;top:50%;height:3px;margin-top:-1.5px;transform-origin:0 50%;background:radial-gradient(circle,var(--hc-accent) 1.3px,transparent 1.6px) 0 50%/8px 3px repeat-x;opacity:0;clip-path:inset(0 100% 0 0);transition:opacity .3s,clip-path .5s ease;pointer-events:none}
.vmapwrap.big .vhome{opacity:1;transform:scale(1);transition-delay:.35s}
.vmapwrap.big .vroute{opacity:.85;clip-path:inset(0 0 0 0);transition-delay:.3s}
.vaddr{position:relative;z-index:1;display:flex;flex-direction:column;gap:1px;max-width:70%}.vaddr b{font-size:14px}
.vbigonly{transition:opacity .3s}.vmapwrap:not(.big) .vbigonly{opacity:0}
.vmbody{position:relative;z-index:1;display:flex;flex-direction:column;gap:12px;transform-origin:20% 50%;transition:opacity .3s ease,transform .45s cubic-bezier(.65,0,.35,1),filter .35s}
.vmapwrap.big .vmbody{opacity:0;transform:scale(.88) translateX(-30px);filter:blur(3px);pointer-events:none}
.vmapbar{position:absolute;left:12px;right:12px;bottom:12px;display:flex;align-items:center;gap:8px;z-index:2}
.vmapbar .vosm{flex:1;text-align:right;font-size:9px;opacity:.55;color:var(--hc-text);transition:opacity .3s}
.vmapwrap:not(.big) .vosm{opacity:0}
.vmapbtn{flex:none;margin-left:auto}
.vmapbar .vmapbtn.on{background:rgba(30,31,34,.8);color:var(--hc-text);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}.vmapbox.bright .vmapbtn.on{background:rgba(255,255,255,.88)}
.vmapbtn .ix{display:none}.vmapwrap.big .vmapbtn .ix{display:inline-flex}.vmapwrap.big .vmapbtn .im{display:none}
.vnav{display:inline-flex;align-items:center;gap:7px;height:38px;padding:0 16px;border-radius:19px;background:rgba(30,31,34,.8);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08);color:var(--hc-text);font-weight:600;font-size:14px;text-decoration:none;opacity:0;transform:translateY(14px);pointer-events:none;transition:opacity .25s,transform .35s cubic-bezier(.65,0,.35,1)}
.vnav svg{color:var(--hc-accent)}
.vmapbox.bright .vnav{background:rgba(255,255,255,.88);box-shadow:inset 0 0 0 1px rgba(0,0,0,.08)}
.vmapwrap.big .vnav{opacity:1;transform:none;pointer-events:auto;transition-delay:.22s}
.vmapwrap:not(.big) .vmbody{padding-bottom:28px}
.vrestc{display:grid;grid-template-rows:1fr;transition:grid-template-rows .45s cubic-bezier(.65,0,.35,1),opacity .3s}.vrestc>div{min-height:0;overflow:hidden}
.vmapwrap.big .vrestc{grid-template-rows:0fr;opacity:0}
.vmapwrap.nav .vmap{transform:none!important;transition:none;transform-origin:50% 50%}.vmapwrap.nav .vmko,.vmapwrap.nav .vroute,.vmapwrap.nav>.vmapbox>.vhome{display:none}
.vtl{position:absolute;inset:0;transform-origin:50% 50%}.vol{position:absolute;inset:0;pointer-events:none;z-index:1}
.vol .vmkn{transition:none}.vrn{position:absolute;left:50%;top:50%;overflow:visible}.vrn line{stroke:var(--hc-accent);stroke-width:2.6;stroke-dasharray:.1 8;stroke-linecap:round;opacity:.85}
.vol .vhn{opacity:1;transform:none;transition:none}
.vmapwrap.nav .vmapbox{cursor:grab;touch-action:none}.vmapwrap.nav .vmapbox:active{cursor:grabbing}
.vzoom{position:absolute;right:12px;top:50%;z-index:2;display:flex;flex-direction:column;gap:6px;transform:translate(14px,-50%);opacity:0;pointer-events:none;transition:opacity .25s,transform .35s cubic-bezier(.65,0,.35,1)}
.vmapwrap.big .vzoom{opacity:1;transform:translate(0,-50%);pointer-events:auto;transition-delay:.22s}
.vzoom button{width:38px;height:38px;border-radius:19px;border:0;display:grid;place-items:center;cursor:pointer;background:rgba(30,31,34,.8);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:var(--hc-text);box-shadow:inset 0 0 0 1px rgba(255,255,255,.08)}
.vmapbox.bright~* .vzoom button,.vmapbox.bright .vzoom button{background:rgba(255,255,255,.88)}
.vdata{gap:8px}.vdhead{display:flex;align-items:baseline;gap:8px;padding:0 2px 2px}.vdhead b{font-size:15px}.vdhead small{margin-left:auto;color:var(--hc-sub,var(--secondary-text-color));font-size:12.5px}
.vdg{background:var(--hc-s1);border-radius:calc(var(--hc-radius,28px) * .64);overflow:hidden}
.vdgh{all:unset;box-sizing:border-box;width:100%;display:flex;align-items:center;gap:10px;padding:11px 12px;cursor:pointer}
.vdgh .ico{--c:var(--hc-accent);width:38px;height:38px;border-radius:min(19px,calc(var(--hc-radius,28px) * .68));display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--c) 22%,var(--hc-s2,transparent));color:var(--c);--mdc-icon-size:22px}:host([rondo]) .vdgh .ico{--c:#62d18c}
.vdgh .t{flex:1;min-width:0;display:flex;flex-direction:column}.vdgh b{font-size:14px;color:var(--hc-text)}.vdgh small{color:var(--hc-sub,var(--secondary-text-color));font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.vdgh .chev{color:var(--hc-sub,var(--secondary-text-color));transition:transform .25s;transform:rotate(-90deg)}.vdg.open .chev{transform:none}
.vdgb{padding:0 12px 12px;display:grid;gap:10px}.vdgb .vtile{background:color-mix(in srgb,var(--hc-text) 6%,transparent)}
.vdrows{display:grid}.vdr{display:flex;justify-content:space-between;gap:12px;padding:8px 2px;border-bottom:1px solid color-mix(in srgb,var(--hc-text) 9%,transparent);font-size:13px;cursor:pointer}.vdr:last-child{border:0}.vdr span{color:var(--hc-sub,var(--secondary-text-color));min-width:0}.vdr b{font-weight:600;text-align:right;color:var(--hc-text)}.vdr.na b{opacity:.5;font-weight:500}
.vdseg{display:flex;background:color-mix(in srgb,var(--hc-text) 7%,transparent);border-radius:16px;padding:3px;gap:3px}.vdseg button{all:unset;flex:1;text-align:center;font-size:12.5px;font-weight:600;padding:7px 0;border-radius:13px;color:var(--hc-sub,var(--secondary-text-color));cursor:pointer}.vdseg .on{background:color-mix(in srgb,var(--hc-text) 14%,transparent);color:var(--hc-text)}
.vdtrip{display:flex;align-items:center;gap:12px}.vdtrip .km{font-size:26px;font-weight:700;white-space:nowrap}.vdtrip .sub{color:var(--hc-sub,var(--secondary-text-color));font-size:12.5px}
.val.soon{background:color-mix(in srgb,#ffb347 15%,var(--hc-card,transparent));box-shadow:inset 0 0 0 1.5px color-mix(in srgb,#ffb347 60%,transparent)}.val.soon .i{background:#ffb347;color:#1f1203}
.val.info{background:color-mix(in srgb,#5aa9ff 14%,var(--hc-card,transparent));box-shadow:inset 0 0 0 1.5px color-mix(in srgb,#5aa9ff 55%,transparent)}.val.info .i{background:#5aa9ff;color:#04101f}
.valerts{display:grid;gap:8px}.vabox{display:grid;gap:10px}.vabox .val{display:flex;flex-direction:row;text-align:left;width:100%;box-sizing:border-box;min-width:0}.vabox .val small{white-space:normal}
.val{display:flex;align-items:center;gap:12px;padding:12px 14px;border-radius:calc(var(--hc-radius,28px) * .72);background:color-mix(in srgb,var(--hc-bad,#f0665b) 18%,var(--hc-card,transparent));box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--hc-bad,#f0665b) 70%,transparent)}
.val .i{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;flex:none;background:var(--hc-bad,#f0665b);color:#170303}
.val .t{display:flex;flex-direction:column;gap:1px;min-width:0}.val b{font-size:14px;color:var(--hc-text)}.val small{color:var(--hc-sub,var(--secondary-text-color));font-size:12.5px}
.val.good{background:color-mix(in srgb,var(--hc-ok) 14%,var(--hc-card,transparent));box-shadow:inset 0 0 0 1.5px color-mix(in srgb,var(--hc-ok) 55%,transparent)}.val.good .i{background:var(--hc-ok);color:#04140a}
:host([rondo]) .val.bad,:host([rondo]) .val.bad .i{--hc-bad:#f0665b}:host([rondo]) .val.good{--hc-ok:#62d18c}
.vokline{font-size:12.5px;color:var(--hc-sub,var(--secondary-text-color));text-align:center}
.vg2{grid-template-columns:repeat(2,minmax(0,1fr))}
.vwb{--wg:var(--hc-ok);--wb:var(--hc-s2);gap:12px}
:host([rondo]) .vwb{--wg:#62d18c}
.wbst{display:flex;align-items:center;gap:10px}.wbsym{width:40px;height:40px;border-radius:50%;display:grid;place-items:center;flex:none;background:color-mix(in srgb,var(--wg) 22%,transparent);color:var(--wg)}.wbsym.pulse{animation:wbpu 1.1s ease-in-out infinite alternate}@keyframes wbpu{from{opacity:.5}}
.wbtx{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}.wbtx b{font-size:14px}.wbtx small{color:var(--hc-sub,var(--secondary-text-color));font-size:12.5px}
.wbtwo{display:flex;gap:8px}.wbtwo button{flex:1;min-width:0;height:42px;border:0;border-radius:min(21px,var(--hc-radius,21px));background:var(--wb);color:var(--hc-text);font:inherit;font-weight:620;font-size:13.5px;display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer}
.wbtwo .go{background:var(--wg);color:#0a0b0d}.wbtwo .yes{background:#f0665b;color:#0a0b0d}.wbtwo .cog{flex:0 0 50px}.wbtwo .cog.on{box-shadow:inset 0 0 0 1.5px var(--wg)}
.wbq{display:grid;gap:10px;text-align:center}.wbq>b{font-size:15px}
.wbcmp{display:grid;grid-template-columns:1fr 1fr;gap:8px}.wbcmp>div{background:var(--wb);border-radius:18px;padding:10px;display:grid;gap:2px}.wbcmp .ok{box-shadow:inset 0 0 0 1.5px var(--wg);background:color-mix(in srgb,var(--wg) 16%,var(--wb))}.wbcmp small{color:var(--hc-sub,var(--secondary-text-color));font-size:12px}.wbcmp b{font-size:18px}
.wbch svg{display:block;width:100%;height:70px}.wbch rect{fill:color-mix(in srgb,var(--hc-text) 24%,transparent)}.wbch .on{fill:var(--wg)}.wbch>div{display:flex;justify-content:space-between;margin-top:5px;font-size:11.5px;color:var(--hc-sub,var(--secondary-text-color));font-variant-numeric:tabular-nums}
.wbdays{display:grid;grid-template-columns:repeat(3,1fr);gap:7px}.wbdays button{min-height:46px;border:0;border-radius:18px;background:var(--wb);color:var(--hc-text);font:inherit;font-weight:620;font-size:13px;line-height:1.25;padding:4px;cursor:pointer}.wbdays small{display:block;font-weight:450;font-size:11.5px;color:var(--hc-sub,var(--secondary-text-color))}.wbdays [aria-pressed=true]{background:color-mix(in srgb,var(--wg) 30%,var(--wb));box-shadow:inset 0 0 0 1.5px var(--wg)}.wbdays button:disabled{opacity:.4;cursor:default}
.wbstp{display:flex;align-items:center;gap:8px;min-height:40px}.wbstp span{flex:1}.wbstp b{min-width:58px;text-align:center;font-size:16px;font-variant-numeric:tabular-nums}.wbstp .rb{width:38px;height:38px;border-radius:19px;border:0;background:var(--wb);color:var(--hc-text);display:grid;place-items:center;cursor:pointer}
.wblim{display:grid;gap:7px}.wblim>div{display:flex;justify-content:space-between;align-items:baseline;gap:8px}.wblim small{color:var(--hc-sub,var(--secondary-text-color));font-size:12.5px}.wblim b{font-size:13.5px}.wblim i{height:10px;border-radius:5px;background:color-mix(in srgb,var(--hc-text) 10%,transparent);position:relative;display:block}.wblim u{position:absolute;inset:0 auto 0 0;border-radius:5px;background:var(--wg);overflow:hidden}.wblim u::after{content:"";position:absolute;inset:0 0 0 -34px;background:repeating-linear-gradient(115deg,rgba(255,255,255,.26) 0 9px,transparent 9px 24px);animation:wbgo 1.5s linear infinite}@keyframes wbgo{to{transform:translateX(26.48px)}}.wblim em{position:absolute;top:-3px;width:3px;height:16px;border-radius:2px;background:#f0665b}
@media (prefers-reduced-motion:reduce){.vmk i,.vmk .vglyph{animation:none}.vmapbox,.vmap,.vmk,.vmbody,.vnav,.vroute,.vhome,.vrestc,.vmaph{transition:none!important}}

.camov{position:absolute;left:10px;right:10px;bottom:10px;background:rgba(10,12,15,.62);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);border-radius:16px;padding:10px 12px;display:flex;flex-direction:column;gap:6px;color:#fff;pointer-events:none}
.vpcam .camrf{top:10px;bottom:auto}
.camov .vbar{background:rgba(255,255,255,.18)}.camov .lbl{color:rgba(255,255,255,.75)}
.pill .vf{position:absolute;left:0;top:0;bottom:0;transition:width 1s linear}
.pill .vfb{position:absolute;left:14px;right:14px;bottom:4px;height:4px;border-radius:2px;background:var(--hc-s2);overflow:hidden}.pill .vfb i{position:absolute;left:0;top:0;bottom:0;border-radius:2px}
.pill .vfl{position:absolute;top:3px;display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:700;color:#fff;pointer-events:none}
.pill.vfill .name,.pill.vfill .val,.pill.vfill .val .u{color:#fff!important}.pill.vfill .state{color:rgba(255,255,255,.82)!important}
.pill.vfill .name,.pill.vfill .state,.pill.vfill .val,.pill .vfl{text-shadow:0 1px 2px rgba(0,0,0,.35)}
.pill.vfill .ico{background:rgba(0,0,0,.25)!important;color:#fff!important}
.pill .vstripe{background-image:repeating-linear-gradient(135deg,rgba(255,255,255,.09) 0 8px,transparent 8px 14px)!important;background-size:28px 28px;animation:vmove 1s linear infinite}
@keyframes vmove{to{background-position:28px 0}}
@container (max-width:360px){.pill.compact.vpc:has(.qs) .val{display:inline-flex}.pill.compact.vpc .qs{display:none}}
.vbolt{animation:vpulse 1.6s ease-in-out infinite;transform-origin:62px 62px}
.vair{animation:vrise 2.2s ease-in-out infinite}
.phead{animation:vhead 2.4s ease-in-out infinite}
@keyframes vpulse{0%,100%{opacity:1}50%{opacity:.35}}
@keyframes vrise{0%{opacity:0;transform:translateY(6px)}50%{opacity:1}100%{opacity:0;transform:translateY(-6px)}}
@keyframes vhead{0%,100%{transform:translateX(-16px)}50%{transform:translateX(16px)}}
@media (prefers-reduced-motion:reduce){.vbolt,.vair,.phead,.pill .vstripe{animation:none}}
`;
const RONDO_STYLE = `
.pill .ico,.pill .ico.idle{background:color-mix(in srgb,var(--hc-accent) 22%,var(--bubble-sub-button-background-color,#303137))!important;color:var(--hc-accent)!important}
.pill .ico.off{opacity:.55}
.pill.vfill .ico{background:rgba(0,0,0,.25)!important;color:#fff!important}
.pill .txt .name{font-weight:620}
.pill .txt .name,.pill .txt .state{text-overflow:clip!important;-webkit-mask:linear-gradient(90deg,#000 calc(100% - 24px),transparent);mask:linear-gradient(90deg,#000 calc(100% - 24px),transparent)}
`;
const VEH_MODULES = ["banner", "hero", "charge", "actions", "data", "location", "service", "alerts"];
const PRN_MODULES = ["banner", "hero", "actions", "filament", "camera"];

class HomeConnectCard extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this._ui = { tab: null, search: "", demoSel: {}, demoOpts: {} };
    this._sig = "";
    hcDesign(this);
  }
  static getConfigElement() { return document.createElement("home-connect-card-editor"); }
  static getStubConfig(hass) {
    const g = discover(hass || {})[0];
    return g ? { device: g.key } : { demo: "oven" };
  }
  setConfig(config) {
    this._config = Object.assign({ layout: "full" }, config || {});
    this._sig = "";
    if (this._config.dish_photos === true && !DishPack.want) { DishPack.want = true; setTimeout(() => DishPack.notify(true), 0); }
    if (this._hass) this._update();
  }
  set hass(hass) {
    this._hass = hass;
    if (this._wbRc?.isConnected) this._wbRc.hass = hass;
    // Unsichtbar (geschlossenes Pop-up, außerhalb des Bildschirms): nichts rechnen, nur vormerken
    if (this._visible === false) { this._dirty = true; return; }
    this._update();
    if (!this._config?.demo && this._config?.schedule !== false && Date.now() - (this._plansAt || 0) > 60000) this._loadPlans();
  }
  _setVisible(v) {
    if (v === this._visible) return;
    this._visible = v;
    if (v && this._hass) {
      if (this._dirty) { this._dirty = false; this._update(); }
      this._refreshCam();
      if (!this._config?.demo && this._config?.schedule !== false && Date.now() - (this._plansAt || 0) > 60000) this._loadPlans();
    }
  }
  get lang() { return (this._config?.language || this._hass?.language || "de").startsWith("de") ? "de" : "en"; }
  connectedCallback() {
    // Vor dem Einhängen war der geerbte Glas-Stil noch nicht lesbar
    if (this._glassLate) { this._glassLate = false; setTimeout(() => { if (this.isConnected) { this._sig = ""; this._update(true); } }, 0); }
    this._timer = setInterval(() => this._tick(), 1000);
    if (!this._dpSub) { this._dpSub = () => { if (DishPack.on(this._config)) { this._sig = ""; this._update(true); } }; }
    DishPack.subs.add(this._dpSub);
    if (typeof IntersectionObserver === "function" && !this._io) {
      this._io = new IntersectionObserver((entries) => {
        const e = entries[entries.length - 1];
        this._setVisible(!!e && e.isIntersecting);
      });
      this._io.observe(this);
    }
  }
  disconnectedCallback() {
    clearInterval(this._timer);
    if (this._dpSub) DishPack.subs.delete(this._dpSub);
    if (this._io) { this._io.disconnect(); this._io = null; }
    this._visible = undefined;
  }
  getCardSize() { return this._config?.layout === "compact" ? 1 : 8; }
  getGridOptions() { return this._config?.layout === "compact" ? { columns: 12, rows: 1, min_rows: 1 } : { columns: 12, rows: "auto" }; }

  _tick() {
    if (!this._hass && !this._config?.demo) return;
    if (this._visible === false) return; // unsichtbar: Timer, Kamera und Live-Texte ruhen
    this._tickN = (this._tickN || 0) + 1;
    if (this._config?.demo) { this._update(); return; }
    if (this._tickN % 30 === 0 && this._m) { const T = I18N[this.lang]; this._updateLive(this._m, { state: this._statusText(this._m, T) }); }
    if (this._tickN % 10 === 0) this._refreshCam();
    if (this._tickN % 60 === 0) this._fillGraph();
    if (this._tickN % 15 === 0 && this._m?.camTime != null) {
      this.shadowRoot.querySelectorAll(".hc-camage").forEach((el) => { el.textContent = this._ago(this._m.camTime); });
      const stale = (Date.now() - this._m.camTime) / 1000 > this._m.camMax;
      if (stale !== this._m.camStale) { this._sig = ""; this._update(true); }
    }
  }
  _refreshCam() {
    const img = this.shadowRoot.querySelector(".cam img[data-src]");
    if (img && this.isConnected) img.src = `${img.dataset.src}${img.dataset.src.includes("?") ? "&" : "?"}_t=${Date.now()}`;
  }

  /* ── Verbrauch je Programm (Zwischenstecker mit Leistungs-/Energiemessung) ───── */
  _energyCfg(m) {
    const c = this._config, h = this._hass;
    if (!h || c.demo || c.power_entity === "none" || m.profile) return null;
    if (this._eCfg && this._eCfg.reg === h.entities && this._eCfg.type === m.type) return this._eCfg;
    const words = { dishwasher: /sp(ü|ue)l|dishwash/i, washer: /wasch(?!trock)|washer|washing/i, dryer: /trockner|dryer/i, washerdryer: /waschtrock|washer.?dryer/i, oven: /backofen|(^|\s)ofen|oven/i, coffee: /kaffee|coffee/i, microwave: /mikrowelle|microwave/i }[m.type];
    const own = new Set((this._group()?.entities || []).map((e) => e.eid));
    const unitOf = (st) => String(st.attributes.unit_of_measurement || "");
    const pick = (re) => {
      let best = null;
      for (const id of Object.keys(h.states)) {
        if (!id.startsWith("sensor.") || own.has(id)) continue;
        const st = h.states[id];
        if (!re(st) || !words || !words.test(st.attributes.friendly_name || id)) continue;
        if (/k(ü|ue)hl|fridge|gefrier|freezer/i.test(st.attributes.friendly_name || "")) continue;
        best = best || id;
      }
      return best;
    };
    const isPow = (st) => st.attributes.device_class === "power" || /^(k?W)$/.test(unitOf(st));
    const isEn = (st) => st.attributes.device_class === "energy" || /^(k?Wh)$/.test(unitOf(st));
    let pid = c.power_entity || pick(isPow);
    let eid = c.energy_entity;
    if (!eid && pid) {
      const dev = h.entities?.[pid]?.device_id;
      eid = dev ? Object.keys(h.states).find((id) => id.startsWith("sensor.") && h.entities?.[id]?.device_id === dev && isEn(h.states[id])) : null;
    }
    if (!eid && !c.power_entity) eid = pick(isEn);
    this._eCfg = { reg: h.entities, type: m.type, pid: pid || null, eid: eid || null };
    return this._eCfg;
  }
  _kwh(st) {
    if (!st) return NaN;
    const v = parseFloat(st.state);
    return /^Wh$/.test(st.attributes.unit_of_measurement || "") ? v / 1000 : v;
  }
  _energyInfo(m, T) {
    if (this._config.demo && ["dishwasher", "washer"].includes(m.type) && m.running) {
      const L = this.lang === "de", w = m.type === "washer" ? 2140 : 1870;
      const kwh = (m.type === "washer" ? 0.61 : 0.48) * (m.progress || 50) / 100;
      return [{ label: `${T.consumption} · ${(w / 1000).toFixed(2).replace(".", L ? "," : ".")} kW`, value: `${kwh.toFixed(2).replace(".", L ? "," : ".")} kWh · ≈ ${(kwh * 0.29).toFixed(2).replace(".", L ? "," : ".")} €` }];
    }
    const ec = this._energyCfg(m);
    if (!ec) return [];
    const h = this._hass, out = [];
    const L = this.lang === "de";
    const num = (v, d) => v.toFixed(d).replace(".", L ? "," : ".");
    const ps = ec.pid && h.states[ec.pid];
    if (ps && (m.running || m.status === "pause")) {
      let w = parseFloat(ps.state);
      if (/^kW$/.test(ps.attributes.unit_of_measurement || "")) w *= 1000;
      if (!isNaN(w) && w >= 1) out.push({ label: T.power_now, value: w >= 1000 ? `${num(w / 1000, 2)} kW` : `${Math.round(w)} W` });
    }
    if (!ec.eid) return out;
    const key = `hc-energy-${this._config.device || this._config.entity || this._config.ha_device}`;
    let rec = null;
    try { rec = JSON.parse(localStorage.getItem(key) || "null"); } catch (e) { rec = null; }
    const active = m.running || m.status === "pause";
    if (active) {
      const op = (this._group()?.entities || []).find((e) => e.domain === "sensor" && /operationstate|operation_state|betriebszustand/.test(e.k));
      const since = op ? Date.parse(op.st.last_changed) : Date.now();
      // Neues Programm: Startzeit merken und Zählerstand zu Beginn aus dem Verlauf holen
      if (!rec || !rec.start || rec.done || Date.now() - rec.start > 12 * 3600000 || (m.progress != null && m.progress < 5 && since - rec.start > 10 * 60000)) {
        rec = { start: m.remaining != null && m.progress != null && m.progress > 0 && m.progress < 100 ? Math.min(since, Date.now() - (m.remaining * m.progress / (100 - m.progress)) * 1000) : since, base: null, done: false };
        try { localStorage.setItem(key, JSON.stringify(rec)); } catch (e) {}
      }
      if (rec.base == null && !this._eFetch) {
        this._eFetch = true;
        h.callWS({ type: "history/history_during_period", start_time: new Date(rec.start - 120000).toISOString(), end_time: new Date(rec.start + 60000).toISOString(), entity_ids: [ec.eid], minimal_response: true, no_attributes: true })
          .then((r) => {
            const arr = r?.[ec.eid] || [];
            const first = arr.map((x) => parseFloat(x.s)).find((v) => !isNaN(v));
            const cur = this._kwh(h.states[ec.eid]);
            const unit = h.states[ec.eid]?.attributes.unit_of_measurement || "";
            const base = first != null ? (/^Wh$/.test(unit) ? first / 1000 : first) : cur;
            rec.base = base;
            try { localStorage.setItem(key, JSON.stringify(rec)); } catch (e) {}
          })
          .catch(() => { rec.base = this._kwh(h.states[ec.eid]); try { localStorage.setItem(key, JSON.stringify(rec)); } catch (e) {} })
          .finally(() => { this._eFetch = false; this._sig = ""; this._update(true); });
      }
    } else if (rec && !rec.done && m.status === "finished") {
      rec.end = this._kwh(h.states[ec.eid]); rec.done = true;
      try { localStorage.setItem(key, JSON.stringify(rec)); } catch (e) {}
    }
    if (rec && rec.base != null && (active || m.status === "finished")) {
      const cur = rec.done && rec.end != null ? rec.end : this._kwh(h.states[ec.eid]);
      const used = Math.max(0, cur - rec.base);
      if (!isNaN(used)) {
        let txt = `${num(used, 2)} kWh`;
        const pe = this._config.price_entity !== "none" && (this._config.price_entity || findPriceEntity(h));
        const pst = pe && h.states[pe];
        let price = pst ? parseFloat(pst.state) : NaN;
        if (/ct|cent/i.test(pst?.attributes.unit_of_measurement || "")) price /= 100;
        if (!isNaN(price) && price > 0 && price < 5) txt += ` · ≈ ${num(used * price, 2)} €`;
        out.push({ label: T.consumption, value: txt });
      }
    }
    // Leistung und Verbrauch in einer Zeile, damit die Anzeige nicht zu hoch wird
    if (out.length === 2) return [{ label: `${out[1].label} · ${out[0].value}`, value: out[1].value }];
    return out;
  }
  _group() {
    if (!this._hass) return null;
    const c = this._config;
    const extra = Array.isArray(c.extra_entities) ? c.extra_entities : [];
    if (c.entity) return groupFromDevice(this._hass, this._hass.entities?.[c.entity]?.device_id, [c.entity, ...extra]);
    if (c.ha_device) return groupFromDevice(this._hass, c.ha_device, extra, Array.isArray(c.extra_devices) ? c.extra_devices : c.extra_devices ? [c.extra_devices] : []);
    const groups = discover(this._hass);
    const want = c.device;
    const g = groups.find((x) => x.key === want || x.name === want || x.devices.some((d) => d.id === want)) || null;
    if (g && extra.length) {
      const g2 = { ...g, entities: [...g.entities] };
      extra.forEach((id) => { if (!g2.entities.some((e) => e.eid === id)) g2.entities.push({ eid: id, platform: this._hass.entities?.[id]?.platform || "extra", rank: 9, reg: this._hass.entities?.[id] || { entity_id: id }, devName: null }); });
      return g2;
    }
    return g;
  }

  // Glas-Stil: aus der Kartenkonfiguration (vom Stil-Umschalter geschrieben) oder vom Dashboard geerbt
  _glass() {
    const g = this._config.glass, own = this._config.design;
    if (own && own !== "auto") return ["frosted", "liquid", "glow"].includes(own) ? { ...HA_DESIGN.now(), style: own } : null;
    if (g && g.style) return g;
    if (!this.isConnected) { this._glassLate = true; return null; }
    const cs = getComputedStyle(this);
    const st = cs.getPropertyValue("--hc-glass-style").trim();
    if (!st || st === "none") return null;
    return { style: st, alpha: parseFloat(cs.getPropertyValue("--hc-glass-alpha")) || 0.4, blur: parseFloat(cs.getPropertyValue("--hc-glass-blur")) || 20 };
  }
  _model() {
    if (this._plan && this._hass && !this._planHassActive) {
      const real = this._hass;
      this._hass = this._planHass(real); this._planHassActive = true;
      try { return this._model(); } finally { this._hass = real; this._planHassActive = false; }
    }
    const cfg = this._config;
    if (cfg.demo === "car" || cfg.demo === "printer3d") return vpDemo(cfg.demo, this.lang, cfg);
    if (cfg.demo) return demoModel(cfg.demo, this.lang, cfg, this._ui);
    const g = this._group();
    if (!g) return null;
    enrich(this._hass, g);
    const vk = vpKind(g, cfg);
    if (vk === "car") return buildVehicleModel(this._hass, g, cfg, this.lang);
    if (vk === "printer3d") return buildPrinterModel(this._hass, g, cfg, this.lang);
    if (g.entities.some((e) => e.child)) g.entities = g.entities.filter((e) => !e.child);
    const main = (cfg.entity && g.entities.find((e) => e.eid === cfg.entity && MAIN_DOMAINS.includes(e.domain))) || MAIN_DOMAINS.map((d) => g.entities.find((e) => e.domain === d)).find(Boolean);
    if (main && (g.generic || cfg.entity)) return buildProfileModel(this._hass, g, cfg, this.lang, main);
    return buildModel(this._hass, g, cfg, this.lang);
  }
  _update(force) {
    if (!this._config || this._probe) return; // Hilfskarten der Übersicht liefern nur Werte und zeichnen nie
    // Nur neu rechnen, wenn sich Zustände dieses Geräts geändert haben
    if (!this._config.demo && this._hass && this._watch && !force && this._sig) {
      const st = this._hass.states;
      let changed = this._hass.devices !== this._watchDev || this._hass.entities !== this._watchEnt;
      if (!changed) for (const id of this._watch) { if (st[id] !== this._watchStates[id]) { changed = true; break; } }
      if (!changed) return;
    }
    let m;
    try { m = this._model(); } catch (e) { console.error("home-connect-card", e); m = null; this._err = e; }
    this._m = m;
    if (!this._config.demo && this._hass) {
      const g = this._group();
      this._watch = g ? [...g.entities.map((e) => e.eid), ...Object.keys(this._config).filter((k) => k.startsWith("charge_") && typeof this._config[k] === "string" && this._config[k].includes(".")).map((k) => this._config[k])] : [];
      this._watchStates = Object.fromEntries(this._watch.map((id) => [id, this._hass.states[id]]));
      this._watchDev = this._hass.devices; this._watchEnt = this._hass.entities;
    }
    const T = I18N[this.lang];
    const live = m ? { state: this._statusText(m, T) } : null;
    const sm = m && { ...m, camTime: null, end: null, remaining: m.remaining != null, progress: m.progress != null, temp: m.temp ? { ...m.temp, current: m.temp.current != null } : null, camTemp: m.camTemp != null, statusText: null, zones: m.zones ? m.zones.map((z) => ({ ...z, remaining: z.remaining != null, progress: null })) : null };
    if (sm && m.profile === "printer") Object.assign(sm, { temps: (m.temps || []).map((t) => ({ k: t.k, label: t.label, act: t.act, tgt: t.tgt })), layer: m.layer != null, elapsed: null, end: null, ringPct: null, filament: (m.filament || []).map((f) => ({ ...f, temp: null, hum: null })) });
    if (sm && m.profile === "vehicle") Object.assign(sm, { chargeLeft: m.chargeLeft != null, chargeEnd: m.chargeEnd != null });
    const sig = JSON.stringify([sm, this._rondoMode(), this._config.glass ? 0 : JSON.stringify(this._glass()), this._plansSig, this._plan && { c: this._plan.calls.length, w: this._plan.when }, this._ui.tab, this._ui.demoSel, this._config, this._hass?.themes?.darkMode, this.lang]);
    if (sig === this._sig) { this._updateLive(m, live); return; }
    this._sig = sig;
    this._render(m);
  }
  _updateLive(m, live) {
    if (!m) return;
    const R = this.shadowRoot;
    const set = (sel, txt) => R.querySelectorAll(sel).forEach((el) => { if (el.textContent !== txt) el.textContent = txt; });
    const f = R.querySelector(".pill .fill");
    if (f && m.progress != null) f.style.width = `${m.progress}%`;
    const pb = R.querySelector(".pill .pbar i");
    if (pb && m.progress != null) { pb.style.width = `${m.progress}%`; pb.parentElement.setAttribute("aria-valuenow", Math.round(m.progress)); }
    if (m.remaining != null) set(".hc-rem", fmtDur(m.remaining, this.lang));
    if (m.startsIn) set(".hc-sin", fmtDur(m.startsIn, this.lang));
    (m.zones || []).forEach((z) => { if (z.remaining) set(`.hc-z${z.id}`, fmtDur(z.remaining, this.lang)); });
    if (m.end) set(".hc-end", fmtClock(m.end));
    if (m.temp?.current != null) set(".hc-temp", `${m.temp.current}`);
    else if (m.camTemp != null) set(".hc-camtemp", `${m.camTemp}`);
    if (live) { set(".hc-state", live.state); if (this.headerInfo && this.headerInfo.state !== live.state) { this.headerInfo = { ...this.headerInfo, state: live.state }; this._tellHost(); } }
    if (m.profile === "printer") {
      (m.temps || []).forEach((t, i) => set(`.hc-t${i}`, `${Math.round(t.cur)}`));
      if (m.layer != null) set(".hc-layer", `${m.layer}`);
      if (m.progress != null) { set(".hc-pct", `${Math.round(m.progress)} %`); R.querySelectorAll(".hc-pb").forEach((el) => { el.style.width = `${m.progress}%`; }); }
    }
    if (m.profile === "vehicle") { if (m.chargeEnd) set(".hc-vend", fmtClock(new Date(m.chargeEnd))); if (m.chargeLeft) set(".hc-rem", fmtDur(m.chargeLeft, this.lang)); }
    const arc = R.querySelector(".hc-arc");
    if (arc) {
      const C = 2 * Math.PI * 78;
      const pct = m.ringPct != null ? m.ringPct : m.status === "finished" ? 100 : m.progress || 0;
      arc.setAttribute("stroke-dasharray", `${(C * pct / 100).toFixed(1)} ${C.toFixed(1)}`);
      arc.setAttribute("opacity", pct > 0 ? "1" : "0");
    }
  }

  /* ---------- Darstellung ---------- */
  _render(m) {
    const T = I18N[this.lang];
    const cfg = this._config;
    const focusSearch = this.shadowRoot.activeElement?.classList?.contains("q");
    const caret = focusSearch ? this.shadowRoot.activeElement.selectionStart : null;
    if (!m) {
      const msg = cfg.device ? T.not_found : T.no_device;
      this.shadowRoot.innerHTML = `<style>${STYLE}</style><div class="box"><div class="row"><div class="ico off">${ic("generic")}</div><div class="txt"><span class="name">Home Connect Card</span><span class="state">${esc(msg)}</span></div></div><div class="lbl">${esc(T.choose_device)}</div></div>`;
      return;
    }
    const cc = cfg.color;
    const rondo = this._rondoMode();
    const color = Array.isArray(cc) ? `rgb(${cc.join(",")})` : (cc || m.color || (rondo && RONDO_COLORS[m.type]) || TYPE_META[m.type]?.color || TYPE_META.generic.color);
    const hide = new Set(cfg.hide || []);
    const glass = this._glass();
    this._glassNow = glass;
    const glowOn = glass?.style === "glow" && (m.running || ["run", "pause", "delayedstart", "actionrequired", "cleaning", "heat", "cool"].includes(m.status) || (["climate", "humidifier", "fan"].includes(m.profile) && m.status === "run")) ? hcRgb(color) : null;
    const vp = m.profile === "vehicle" || m.profile === "printer";
    const rr = rondo ? RONDO_R[globalThis.__rondoSettings?.all?.corners] ?? 28 : null;
    this.toggleAttribute("rondo", rondo);
    let html = `<style>${STYLE}${vp ? VP_STYLE : ""}${rondo ? RONDO_STYLE : ""}:host{--hc-accent:${esc(color)}${rondo ? `;--bubble-border-radius:${rr}px;--bubble-button-border-radius:${rr}px;--hc-radius:${rr}px` : ""}}</style>`;
    if (cfg.layout === "compact") {
      html += vp ? this._vpCompact(m, T) : this._compact(m, T);
    } else if (vp) {
      const parts = [this._embed(this._vpHeader(m, T))];
      for (const mod of m.profile === "vehicle" ? VEH_MODULES : PRN_MODULES) {
        if (hide.has(mod)) continue;
        const out = this[`_vp_${mod}`]?.call(this, m, T, color);
        if (out) parts.push(out);
      }
      html += `<div class="wrap" lang="${this.lang}">${parts.join("")}</div><div class="toast"></div>`;
    } else {
      const parts = [this._embed(this._header(m, T))];
      if (this._plan) parts.push(this._m_plan(m, T));
      else { const pn = this._m_planned(m, T); if (pn) parts.push(pn); }
      for (const mod of MODULES) {
        if (hide.has(mod)) continue;
        const fn = this[`_m_${mod}`];
        const out = fn ? fn.call(this, m, T, color) : "";
        if (out) parts.push(out);
      }
      html += `<div class="wrap" lang="${this.lang}">${parts.join("")}</div><div class="toast"></div>`;
    }
    this.shadowRoot.innerHTML = html;
    this._bind(m);
    if (focusSearch) {
      const q = this.shadowRoot.querySelector("input.q");
      if (q) { q.focus(); try { q.setSelectionRange(caret, caret); } catch (e) { /* */ } }
    }
  }

  _statusText(m, T) {
    const base = this._statusText0(m, T);
    const nx = !m.running && this._plans?.[0];
    return nx ? `${base} · ⏰ ${this._fmtPlan(nx.start, true)}` : base;
  }
  _statusText0(m, T) {
    if (m.statusText) return m.statusText;
    const st = T[m.status] || m.status;
    const parts = [];
    if (m.running) {
      if (m.program) parts.push(m.program.label.split(" · ")[0]);
      parts.push(m.status === "run" ? (m.phase || st) : st);
      if (m.type === "oven" && m.temp?.current != null) parts.push(`${m.temp.current}${m.temp.target ? ` / ${m.temp.target}` : ""} °C`);
    } else {
      parts.push(st);
      if (m.status === "ready" && m.program) parts.push(m.program.label.split(" · ")[0]);
    }
    return parts.filter(Boolean).join(" · ");
  }
  _badge(m, T) {
    if (m.demo) return `<span class="badge b-demo">${T.demo}</span>`;
    const map = { local: [T.local, "b-local", "home"], cloud: [T.cloud, "b-cloud", "cloud"], both: [T.both, "b-both", "home"], offline: [T.offline.toUpperCase(), "b-offline", "cloud"] };
    if (m.source === "ext") return m.platformLabel ? `<span class="badge b-cloud">${esc(m.platformLabel.slice(0, 18))}</span>` : "";
    const [txt, cls] = map[m.source] || map.cloud;
    return `<span class="badge ${cls}">${esc(txt)}</span>`;
  }
  _compact(m, T) {
    const icon = TYPE_META[m.type]?.icon || "generic";
    const off = ["off", "inactive", "offline"].includes(m.status);
    const done = m.status === "finished";
    // Zeit rechts mit Symbol: Fahne = Restzeit bis zum Ende, Uhr mit Pfeil = Zeit bis zum Start
    const right = m.status === "delayedstart" && m.startsIn
      ? `<span class="val vt" title="${esc(T.starts_in)}">${ic("clockstart", 15, 2)}<span class="hc-sin">${esc(fmtDur(m.startsIn, this.lang))}</span></span>`
      : m.running && m.remaining != null
        ? `<span class="val vt" title="${esc(T.remaining || "")}">${ic("flag", 15, 2)}<span class="hc-rem">${esc(fmtDur(m.remaining, this.lang))}</span></span>` : "";
    const cam = m.camera ? `<button class="sub" data-act="cam" aria-label="${esc(T.camera)}">${ic("camera", 18)}</button>` : "";
    // Fortschritt: Balken unten und/oder Hintergrundfüllung (compact_progress: bar | fill | both | none)
    const cpMode = ["bar", "fill", "both", "none"].includes(this._config.compact_progress) ? this._config.compact_progress : "fill";
    const showProg = m.progress != null && (m.running || m.status === "pause");
    const fill = showProg && (cpMode === "fill" || cpMode === "both") ? `<div class="fill" style="width:${m.progress}%"></div>` : "";
    const bar = showProg && (cpMode === "bar" || cpMode === "both") ? `<div class="pbar ${m.status === "pause" ? "paused" : ""}" role="progressbar" aria-valuenow="${Math.round(m.progress)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${m.progress}%"></i></div>` : "";
    const active = done || m.running || ["run", "pause", "delayedstart", "actionrequired"].includes(m.status);
    return `<div class="pill compact" data-act="tap" role="button" tabindex="0" ${done ? 'style="box-shadow:inset 0 0 0 2px var(--hc-accent)"' : ""}>${fill}${bar}
      <div class="ico ${active ? "" : "idle"}" ${done ? 'style="background:var(--hc-accent);color:#141414"' : ""}>${ic(done ? "check" : icon, 22, done ? 2.2 : 1.8)}</div>
      <div class="txt"><span class="name">${esc(m.name)}</span><span class="state hc-state">${esc(this._statusText(m, T))}</span></div>${right}${this._quick(m, T, cam)}</div>`;
  }
  // Schnellwahl-Knöpfe (wie Bubble-Card-Sub-Buttons)
  _quick(m, T, cam) {
    if (this._config.sub_buttons === false || m.status === "offline") return cam;
    const L = this.lang === "de";
    const items = [];
    const btn = (attrs, icon, on, label, sw = 2, low = false) => `<button class="qb ${on ? "on" : ""} ${low ? "qlow" : ""}" ${attrs} aria-label="${esc(label)}" title="${esc(label)}">${ic(icon, 18, sw)}</button>`;
    const sel = (k, ctl, icon, short, low = false) => {
      if (!ctl || !ctl.options?.length || !ctl.avail) return "";
      const i = ctl.options.indexOf(ctl.value);
      const lab = i >= 0 ? (ctl.optionLabels?.[i] || ctl.value) : "–";
      return `<label class="qb qsel ${low ? "qlow" : ""}" title="${esc(ctl.label)}: ${esc(lab)}">${ic(icon, 18, 2)}${short ? `<span class="qt">${esc(lab)}</span>` : ""}<select data-ctl="${k}" aria-label="${esc(ctl.label)}">${ctl.options.map((o, j) => `<option value="${esc(o)}" ${o === ctl.value ? "selected" : ""}>${esc(ctl.optionLabels?.[j] || o)}</option>`).join("")}</select></label>`;
    };
    if (m.profile === "humidifier" || m.profile === "fan") {
      const c = m.controls;
      if (c.setpoint && m.status !== "off") items.push(`<span class="qb qstep"><button data-ctl="setpoint" data-step="-1" aria-label="−">${ic("minus", 14, 2.4)}</button><span class="stepval">${esc(this._fmtNum(c.setpoint, c.setpoint.value))}</span><button data-ctl="setpoint" data-step="1" aria-label="+">${ic("plus", 14, 2.4)}</button></span>`);
      if (!c.setpoint && m.mistKey && c[m.mistKey] && m.status !== "off") items.push(sel(m.mistKey, c[m.mistKey], "humidifier", false, true));
      if (m.status !== "off") items.push(sel("hmode", c.hmode, m.profile === "fan" ? "purifier" : "humidifier", false, true));
      if (m.power) items.push(btn('data-act="power"', "power", m.power.on, T.power));
    } else if (m.profile === "climate") {
      const c = m.controls;
      if (c.setpoint && m.status !== "off") items.push(`<span class="qb qstep"><button data-ctl="setpoint" data-step="-1" aria-label="−">${ic("minus", 14, 2.4)}</button><span class="stepval">${esc(this._fmtNum(c.setpoint, c.setpoint.value))}</span><button data-ctl="setpoint" data-step="1" aria-label="+">${ic("plus", 14, 2.4)}</button></span>`);
      const mode = c.hvac?.value;
      const mIcon = { cool: "snow", heat: "flame", dry: "drop", fan_only: "fan", off: "power", auto: "auto", heat_cool: "auto" }[mode] || "aircon";
      items.push(sel("hvac", c.hvac, mIcon));
      if (m.status !== "off") items.push(sel("fanm", c.fanm, "fan", false, true));
      if (m.display) items.push(btn('data-act="display"', "display", m.display.on, L ? "Display" : "Display", 2, true));
    } else if (m.profile === "vacuum" || m.profile === "lawn_mower") {
      const sa = m.svcActions || [];
      const prim = sa.findIndex((x) => ["start", "pause"].includes(x.id));
      const home = sa.findIndex((x) => ["home", "dock"].includes(x.id));
      if (prim >= 0) items.push(btn(`data-svca="${prim}"`, sa[prim].icon, sa[prim].id === "pause", sa[prim].label, 2.2));
      if (home >= 0) items.push(btn(`data-svca="${home}"`, "home2", false, sa[home].label));
      else if (m.profile === "vacuum" && m.status !== "docked") items.push(btn('data-qsvc="vacuum.return_to_base"', "home2", false, T.go_home));
    } else {
      const a = m.actions || {};
      if (m.status === "run" && (a.pause || a.startPause)) items.push(btn('data-act="pause"', "pause", true, T.pause_btn, 2.4));
      else if (m.status === "pause" && (a.resume || a.startPause)) items.push(btn('data-act="resume"', "play", false, T.resume));
      else if (!["run", "pause", "delayedstart", "off", "inactive"].includes(m.status) && (a.start || a.startPause || m.activeSelect) && m.program && !m.banner && ["dishwasher", "washer", "dryer", "washerdryer", "oven", "microwave", "coffee", "cookprocessor", "warmingdrawer"].includes(m.type)) items.push(btn('data-act="start"', "play", false, T.start));
      const sup = (m.options || []).map((o, i) => [o, i]).filter(([o]) => /super|schnell.?k|schnell.?gefrier|fast.?(cool|freez)/i.test(o.label)).slice(0, 2);
      if (["fridge", "freezer", "winecooler"].includes(m.type)) sup.forEach(([o, i]) => items.push(btn(`data-opt-i="${i}"`, /gefrier|freez/i.test(o.label) ? "snow" : "bolt", o.on, o.label)));
      if (m.light?.control && ["oven", "hood", "fridge", "winecooler", "warmingdrawer"].includes(m.type)) items.push(btn('data-act="light"', "bulb", m.light.on, T.light));
      if (m.type === "hood" && m.controls?.level?.options) items.push(sel("level", m.controls.level, "fan"));
      if (m.power && ["oven", "coffee", "dishwasher", "washer", "dryer", "washerdryer", "hood", "microwave"].includes(m.type)) items.push(btn('data-act="power"', "power", m.power.on, T.power));
    }
    const list = items.filter(Boolean);
    if (!list.length) return cam;
    return `<div class="qs">${list.join("")}</div>`;
  }
  /* Eingebettet (embedded: true): Name, Zustand und Knöpfe übernimmt das Fenster, in dem die Karte steckt.
     So gibt es nur eine Kopfzeile. Die Angaben stehen in headerInfo, Änderungen meldet das Ereignis hc-header. */
  _embed(html) {
    if (!this._config.embedded) { this.headerInfo = undefined; return html; }
    const t = document.createElement("template"); t.innerHTML = html; const q = (x) => t.content.querySelector(x), ico = q(".ico");
    const info = { icon: ico?.innerHTML || "", off: !!ico?.classList.contains("off"), name: q(".name")?.textContent || "", state: q(".state")?.textContent || "",
      actions: [...t.content.querySelectorAll("button[data-act]")].map((b) => ({ act: b.dataset.act, label: b.getAttribute("aria-label") || "", on: b.classList.contains("on"), disabled: b.disabled, icon: b.innerHTML })) };
    if (JSON.stringify(info) !== JSON.stringify(this.headerInfo)) { this.headerInfo = info; this._tellHost(); }
    return "";
  }
  _tellHost() { this.dispatchEvent(new CustomEvent("hc-header", { bubbles: true, composed: true })); }
  headerAction(act) { const b = document.createElement("button"); b.dataset.act = act; b.dataset.sure = "1"; this._action(act, b); }
  static get embeds() { return true; }
  _header(m, T) {
    const icon = TYPE_META[m.type]?.icon || "generic";
    const off = ["off", "inactive", "offline"].includes(m.status);
    const light = m.light && m.light.control ? `<button class="sub ${m.light.on ? "on" : ""}" data-act="light" aria-label="${esc(T.light)}">${ic("bulb", 18)}</button>` : "";
    const power = m.power ? `<button class="sub ${m.power.on ? "on" : ""}" data-act="power" aria-label="${esc(T.power)}">${ic("power", 18, 2)}</button>` : "";
    return `<div class="pill" style="cursor:default"><div class="ico ${off ? "off" : ""}">${ic(icon, 22)}</div>
      <div class="txt"><span class="name">${esc(m.name)}</span><span class="state hc-state">${esc(this._statusText(m, T))}</span></div>
      ${this._badge(m, T)}${light}${power}</div>`;
  }
  _mapView(m, pic, T) {
    const sel = (this._ui.rooms || []).map(String);
    const shapes = m.mapRooms.map((r) => `<polygon data-maproom="${esc(r.id)}" class="${sel.includes(String(r.id)) ? "on" : ""}" points="${r.pts.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ")}"/>`).join("");
    const labels = m.mapRooms.map((r) => `<button class="mlabel ${sel.includes(String(r.id)) ? "on" : ""}" data-maproom="${esc(r.id)}" data-cx="${r.c[0].toFixed(1)}" data-cy="${r.c[1].toFixed(1)}">${ic("check", 12, 3)}${esc(r.name)}</button>`).join("");
    const hint = sel.length ? "" : `<span class="badge tl" style="background:rgba(0,0,0,.55);color:#fff;height:26px;font-size:12px">${ic("room", 13, 2)}${esc(T.map_hint)}</span>`;
    return `<div class="cam map"><div class="mapw"><img src="${esc(pic)}" alt="" onerror="this.style.visibility='hidden'"><svg class="mapsvg" preserveAspectRatio="none">${shapes}</svg><div class="mlabels">${labels}</div></div>${hint}<button class="sub camrf" data-act="cam" aria-label="${esc(T.camera)}">${ic("expand", 18, 2)}</button></div>`;
  }
  _layoutMap() {
    const w = this.shadowRoot?.querySelector(".mapw"); if (!w) return;
    const img = w.querySelector("img"), svg = w.querySelector("svg");
    const apply = () => {
      const W = img.naturalWidth, H = img.naturalHeight; if (!W || !H) return;
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
      w.querySelectorAll(".mlabel").forEach((b) => { b.style.left = `${(b.dataset.cx / W) * 100}%`; b.style.top = `${(b.dataset.cy / H) * 100}%`; b.style.display = ""; });
    };
    if (img.complete) apply(); else img.addEventListener("load", apply, { once: true });
  }
  _camHintDismissed(m) { try { return localStorage.getItem(`hc-camhint-${m.key}`) === "1"; } catch (e) { return false; } }
  _camBar(m, T) {
    const tl = m.timelapse, ce = m.camEnabled;
    const btn = (act, icon, label, on) => `<button class="chip${on ? " on" : ""}" data-act="${act}">${ic(icon, 16, 2)}<span>${esc(label)}</span></button>`;
    const parts = [];
    if (ce?.control && ce.on) parts.push(btn("camtoggle", "camera", T.cam_off_btn));
    if (tl) {
      if (tl.recording) parts.push(btn("tlstop", "stop", tl.frames != null ? T.tl_stop_n.replace("{n}", tl.frames) : T.tl_stop, true));
      else if (tl.start && ce?.on !== false) parts.push(btn("tlstart", "rec", T.tl_start));
      if (!tl.recording && tl.build && tl.frames > 0 && !tl.url) parts.push(btn("tlbuild", "slides", T.tl_build));
      if (tl.url) parts.push(btn("tlplay", "play", T.tl_play));
      if (tl.download && !tl.url) parts.push(btn("tldl", "download", T.tl_download));
    }
    const err = tl?.error ? `<div class="camnote">${ic("alert", 14, 2)}<span>${esc(T.tl_error)}: ${esc(tl.error)}</span></div>`
      : tl?.recording ? `<div class="camnote"><span class="recdot"></span><span>${esc(T.tl_rec_note)}</span></div>` : "";
    return parts.length || err ? `<div class="chips cambar">${parts.join("")}</div>${err}` : "";
  }
  _m_camera(m, T) {
    const out = this._camView(m, T);
    return out && /class="chips cambar"|class="camnote"/.test(out) ? `<div class="camwrap">${out}</div>` : out;
  }
  _camView(m, T) {
    if (!m.camera) {
      if (!m.camHint || this._camHintDismissed(m)) return "";
      const url = "https://my.home-assistant.io/redirect/hacs_repository/?owner=joeblack2k&repository=homeconnect-oven-private&category=integration";
      return `<div class="camhint">${ic("camera", 22, 1.6)}<div class="t"><b>${esc(T.camhint_t)}</b><span>${esc(T.camhint_d)}</span>
        <a class="sub on" href="${url}" target="_blank" rel="noopener">${esc(T.camhint_btn)}</a></div>
        <button class="sub x" data-act="camhintx" aria-label="${esc(T.close || "×")}">${ic("close", 16, 2)}</button></div>`;
    }
    if (m.mapRooms?.length && (m.demo || !m.camStale)) {
      const pic = m.demo ? m.mapPic : this._hass.states[m.camera]?.attributes?.entity_picture;
      if (pic) return this._mapView(m, pic, T);
    }
    if (m.demo) return `<div class="cam" data-act="cam"><div class="ph" style="background:linear-gradient(160deg,#2a1d14,#120c08)">${ic("camera", 34, 1.5)}<span>${esc(T.camera)} (Demo)</span></div><span class="badge tl" style="background:rgba(255,92,92,.9);color:#fff">● ${T.live}</span>${m.temp?.current != null ? `<span class="badge tr" style="background:rgba(0,0,0,.55);color:#fff;height:26px;font-size:12px"><span class="hc-temp">${m.temp.current}</span> °C</span>` : ""}${m.camTime ? `<span class="badge bl" style="background:rgba(0,0,0,.6);color:#fff;height:26px;font-size:12px">${ic("clock", 13, 2)}<span class="hc-camage">${esc(this._ago(m.camTime))}</span></span>` : ""}<button class="sub camrf" data-act="camrefresh" aria-label="${esc(T.refresh)}">${ic("refresh", 18, 2)}</button></div>${this._camBar(m, T)}`;
    const st = this._hass.states[m.camera];
    const pic = st?.attributes?.entity_picture;
    const live = st && ["streaming", "recording"].includes(st.state);
    if (!st || st.state === "unavailable") return "";
    const bar = this._camBar(m, T);
    if (m.camEnabled && !m.camEnabled.on) {
      return `<div class="cam stale"><div class="ph">${ic("camoff", 30, 1.5)}<span>${esc(T.cam_disabled)}</span>
        ${m.camEnabled.control ? `<button class="sub on" data-act="camtoggle" style="margin-top:6px">${ic("camera", 18, 2)}${esc(T.cam_on_btn)}</button>` : ""}</div></div>${bar}`;
    }
    const tempV = m.running ? (m.temp?.current ?? m.camTemp) : null;
    const errB = m.camError ? `<span class="badge tl" style="background:rgba(255,160,0,.92);color:#111">${ic("alert", 13, 2)} ${esc(T.cam_error)}</span>` : "";
    const age = m.camTime != null ? `<span class="badge bl" style="background:rgba(0,0,0,.6);color:#fff;height:26px;font-size:12px">${ic("clock", 13, 2)}<span class="hc-camage">${esc(this._ago(m.camTime))}</span></span>` : "";
    if (m.camStale) {
      return `<div class="cam stale"><div class="ph">${ic("camera", 30, 1.5)}<span>${esc(T.cam_old.replace("{m}", Math.round(m.camMax / 60)))}</span>
        <button class="sub on" data-act="camrefresh" style="margin-top:6px">${ic("refresh", 18, 2)}${esc(T.refresh)}</button></div>${age}</div>${bar}`;
    }
    // Seitenverhältnis wie das echte Kamerabild (Backofen-Kameras liefern z. B. 4:3 statt 16:9)
    const ar = (window.__hcCamAR || {})[m.camera];
    const arJs = `var r=this.naturalWidth+'/'+this.naturalHeight;if(this.naturalWidth){this.parentNode.style.aspectRatio=r;(window.__hcCamAR=window.__hcCamAR||{})['${esc(m.camera)}']=r;}`;
    return `<div class="cam" data-act="cam"${ar ? ` style="aspect-ratio:${ar}"` : ""}>${pic ? `<div class="ph">${ic("camera", 34, 1.5)}<span>${esc(T.camera)}</span></div><img data-src="${esc(pic)}" src="${esc(pic)}" alt="" loading="lazy" style="position:relative" onload="${arJs}" onerror="this.style.display='none'">` : `<div class="ph">${ic("camera", 34, 1.5)}<span>${esc(T.camera)}</span></div>`}
      ${errB || (m.timelapse?.recording ? `<span class="badge tl" style="background:rgba(255,59,48,.92);color:#fff">● REC${m.timelapse.frames != null ? ` · ${m.timelapse.frames}` : ""}</span>` : live ? `<span class="badge tl" style="background:rgba(255,92,92,.9);color:#fff">● ${T.live}</span>` : "")}
      ${tempV != null ? `<span class="badge tr" style="background:rgba(0,0,0,.55);color:#fff;height:26px;font-size:12px"><span class="${m.temp?.current != null ? "hc-temp" : "hc-camtemp"}">${tempV}</span> °C</span>` : ""}
      ${age}<button class="sub camrf" data-act="camrefresh" aria-label="${esc(T.refresh)}">${ic("refresh", 18, 2)}</button></div>${bar}`;
  }
  _ago(t) {
    const T = I18N[this.lang];
    const s = Math.max(0, (Date.now() - t) / 1000);
    let txt;
    if (s < 60) txt = `${Math.round(s)} s`;
    else if (s < 3570) txt = `${Math.round(s / 60)} min`;
    else if (s < 86400) { const tm = Math.round(s / 60), mm = tm % 60; txt = `${Math.floor(tm / 60)} h${mm ? ` ${mm} min` : ""}`; }
    else txt = `${Math.round(s / 86400)} ${T.days}`;
    return T.ago.replace("{t}", txt);
  }
  _m_banner(m, T) {
    const b = m.banner;
    if (!b) return "";
    const icon = b.kind === "turn" ? "turn" : b.kind === "error" ? "bolt" : TYPE_META[m.type]?.icon || "generic";
    const btns = b.kind === "dish" && (m.actions.start || m.actions.startOff || m.activeSelect) ? `<div class="grid2s"><button class="sub" style="background:var(--hc-accent);color:#141414" data-act="start">${esc(T.apply_start)}</button><button class="sub" data-act="tab-dish">${esc(T.other_dish)}</button></div>` : "";
    return `<div class="box banner" ${b.kind === "error" ? 'style="--hc-accent:var(--hc-bad)"' : ""}><div class="row"><div class="ico">${ic(icon, 22)}</div><div class="txt"><span class="btitle">${esc(b.title)}</span><span class="btext">${esc(b.text || "")}</span></div></div>${btns}</div>`;
  }
  _m_hero(m, T, color) {
    if (["hob"].includes(m.type) && !m.demo) {
      // Kochfeld: aktive Kochzonen mit Stufe, Timer (Rest / eingestellt) und Fortschritt
      if (!m.zones?.length) return "";
      return `<div class="box zones">${m.zones.map((z) => `<div class="zrow">
        <div class="zt"><b>${esc(z.label)}</b><span class="lbl">${z.level ? `${esc(T.level || "Stufe")} ${esc(z.level)}` : z.heat ? esc(T.residual || "Restwärme") : ""}</span></div>
        <div class="zv">${z.remaining ? `${ic("flag", 14, 2)}<b class="hc-z${z.id}">${esc(fmtDur(z.remaining, this.lang))}</b>${z.duration ? `<span class="lbl">/ ${esc(fmtDur(z.duration, this.lang))}</span>` : ""}` : `<span class="lbl">${esc(T.zone_on || "an")}</span>`}</div>
        ${z.remaining && z.progress != null ? `<div class="zbar"><i style="width:${Math.max(0, Math.min(100, z.progress))}%"></i></div>` : ""}</div>`).join("")}</div>`;
    }
    const kind = animKind(m);
    const always = (["fridge", "freezer", "winecooler", "hood", "hob"].includes(m.type) && !["off", "offline", "inactive"].includes(m.status))
      || (["climate", "humidifier", "fan"].includes(m.profile) && m.status === "run") || (m.profile && m.program?.canon === "cleaning") || (m.profile && m.program?.canon === "mowing");
    const idle = !m.running && m.status !== "finished" && !always;
    const pct = m.ringPct != null ? m.ringPct : m.status === "finished" ? 100 : m.progress != null ? m.progress : 0;
    const C = 2 * Math.PI * 78;
    const ring = `<svg width="168" height="168" viewBox="0 0 168 168" aria-hidden="true"><circle cx="84" cy="84" r="78" fill="none" stroke="var(--hc-s2)" stroke-width="8"/><circle class="hc-arc" opacity="${pct > 0 ? 1 : 0}" cx="84" cy="84" r="78" fill="none" stroke="${esc(color)}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C * pct / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 84 84)" style="transition:stroke-dasharray 1s"/></svg>`;
    const animCls = idle ? (/espresso|cappu|latte|crema|water|milk/.test(kind) ? "static" : "paused") : m.status === "pause" ? "paused" : "";
    const inner = `<svg class="inner ${animCls}" viewBox="0 0 120 120" aria-hidden="true">${animSvg(idle && kind === "generic" ? "generic" : kind, color, m)}</svg>`;
    const info = [];
    if (m.profile) {
      if (m.ringPct != null && m.ringLabel && !["climate", "humidifier", "fan"].includes(m.profile)) info.push(`<div><div class="lbl">${esc(m.ringLabel)}</div><div class="big">${Math.round(m.ringPct)} %</div></div>`);
      (m.info || []).forEach((x) => info.push(`<div><div class="lbl">${esc(x.label)}</div><div class="${x.big ? "big" : "mid"}">${esc(x.value)}</div></div>`));
      if (!info.length) info.push(`<div><div class="mid">${esc(m.statusText || "")}</div></div>`);
    }
    if (!m.profile && m.running && m.remaining != null) info.push(`<div><div class="lbl">${esc(T.remaining)}</div><div class="big hc-rem">${esc(fmtDur(m.remaining, this.lang))}</div></div>`);
    if (m.running && m.end) info.push(`<div><div class="lbl">${esc(T.ends)}</div><div class="mid hc-end">${fmtClock(m.end)}</div></div>`);
    if (m.type === "hob" && m.zones?.length) m.zones.slice(0, 4).forEach((z) => info.push(`<div><div class="lbl">${esc(z.label)}${z.level ? ` · ${esc(T.level || "Stufe")} ${esc(z.level)}` : ""}</div><div class="mid">${z.remaining ? `${ic("flag", 13, 2)} <span class="hc-z${z.id}">${esc(fmtDur(z.remaining, this.lang))}</span>${z.duration ? ` <span class="lbl">/ ${esc(fmtDur(z.duration, this.lang))}</span>` : ""}` : esc(T.zone_on || "an")}</div></div>`));
    if (m.startsIn) info.push(`<div><div class="lbl">${esc(T.starts_in)}</div><div class="mid">${esc(fmtDur(m.startsIn, this.lang))}</div></div>`);
    if (m.temp?.current != null && ["oven", "warmingdrawer", "cookprocessor"].includes(m.type)) info.push(`<div><div class="lbl">${esc(T.temperature)}</div><div class="mid"><span class="hc-temp">${m.temp.current}</span> °C${m.temp.target && m.running ? ` <span class="lbl">/ ${esc(T.target)} ${m.temp.target} °C</span>` : ""}</div></div>`);
    if (m.browning != null && (m.running || m.banner?.kind === "dish")) info.push(`<div><div class="lbl">${esc(T.browning)}</div><div class="mid row" style="gap:6px">${esc(T.level)} ${m.browning}<span class="brw">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= m.browning ? "on" : ""}"></i>`).join("")}</span></div></div>`);
    if (m.temp?.probe != null) info.push(`<div><div class="lbl">${esc(T.meat_probe)}</div><div class="mid">${m.temp.probe} °C</div></div>`);
    if (["fridge", "freezer", "winecooler"].includes(m.type) && m.temp?.current != null) info.push(`<div><div class="lbl">${esc(T.temperature)}</div><div class="big">${m.temp.current} °C</div></div>`);
    if (m.phase && m.running) info.push(`<div><div class="lbl">${esc(T.phase)}</div><div class="mid">${esc(m.phase)}</div></div>`);
    if (!m.profile && !info.length && m.statusText) info.push(`<div><div class="mid">${esc(m.statusText)}</div></div>`);
    if (!info.length) info.push(`<div><div class="lbl">${esc(T.program)}</div><div class="mid">${esc(m.program?.label || T[m.status] || m.status)}</div></div><div class="lbl">${esc(T[m.status] || m.status)}</div>`);
    for (const x of this._energyInfo(m, T)) info.push(`<div><div class="lbl">${esc(x.label)}</div><div class="mid">${esc(x.value)}</div></div>`);
    if (m.door) info.push(`<div class="row lbl">${ic("door", 14)}${esc(m.door === "open" ? T.door_open : T.door_closed)}</div>`);
    let extra = "";
    if (m.type === "dishwasher" && (m.running || m.demo)) {
      const ph = ["prerinse", "mainwash", "finalrinse", "drying"];
      const cur = ph.indexOf(m.phaseKey);
      if (cur >= 0) extra = `<div class="phases">${ph.map((p, i) => `<div class="${i < cur ? "done" : i === cur ? "cur" : ""}"><span class="d"></span>${esc(T[`ph_${p}`])}</div>`).join("")}<div><span class="d"></span>${esc(T.ph_done)}</div></div>`;
    }
    if (["washer", "washerdryer"].includes(m.type) && m.running) {
      const ph = m.type === "washerdryer" ? ["wash", "rinse", "spin", "dry"] : ["wash", "rinse", "spin"];
      const cur = Math.max(0, ph.indexOf(m.phaseKey || (m.progress < 65 ? "wash" : m.progress < 85 ? "rinse" : "spin")));
      extra = `<div class="phases">${ph.map((p, i) => `<div class="${i < cur ? "done" : i === cur ? "cur" : ""}"><span class="d"></span>${esc(T[`ph_${p}`])}</div>`).join("")}</div>`;
    }
    if (m.forecast) {
      const steps = (v, c) => `<div class="row" style="gap:8px"><div class="steps">${[6, 10, 14, 18].map((h, i) => `<i style="height:${h}px;${v > i * 25 ? `background:${c}` : ""}"></i>`).join("")}</div><span class="mv">${Math.round(v)} %</span></div>`;
      extra += `<div class="grid2s">${m.forecast.energy != null ? `<div class="mini" style="background:var(--hc-s1)"><span class="lbl">${esc(T.energy)}</span>${steps(m.forecast.energy, "var(--hc-accent)")}</div>` : ""}${m.forecast.water != null ? `<div class="mini" style="background:var(--hc-s1)"><span class="lbl">${esc(T.water)}</span>${steps(m.forecast.water, "#5aa9ff")}</div>` : ""}</div>`;
    }
    return `<div class="box"><div class="hero"><div class="ring">${ring}${inner}</div><div class="info">${info.join("")}</div></div>${extra}</div>`;
  }
  _m_programs(m, T) {
    if (m.rooms?.length) {
      const sel = this._ui.rooms || [];
      const chips = m.rooms.map((r) => `<button class="chip ${sel.includes(r.id) ? "on" : ""}" data-room="${esc(r.id)}">${ic("room", 16, 2)}${esc(r.name)}</button>`).join("");
      const go = sel.length && m.roomSvc ? `<div class="row" style="gap:8px;margin-top:4px"><button class="abtn pri" data-act="rooms" style="flex:1">${ic("play", 18)}${esc(sel.length === 1 ? T.clean_room1 : T.clean_rooms.replace("{n}", sel.length))}</button><button class="sub" data-act="roomsclear" aria-label="${esc(T.sel_clear)}" title="${esc(T.sel_clear)}">${ic("stop", 16, 2)}</button></div>` : "";
      return `<div class="box"><span class="lbl">${esc(T.rooms)}</span><div class="chips ${m.rooms.length > 9 ? "scroll" : ""}">${chips}</div>${go}</div>`;
    }
    if (!m.programs.length || m.type === "hob" || m.profile) return "";
    const cats = [...new Set(m.programs.map((p) => p.cat))];
    const order = ["fav", "drink", "world", "dish", "heat", "micro", "steam", "prog", "clean"];
    cats.sort((a, b) => order.indexOf(a) - order.indexOf(b));
    let tab = this._ui.tab && cats.includes(this._ui.tab) ? this._ui.tab : null;
    if (!tab) {
      const cur = m.programs.find((p) => p.canon === m.selectedCanon);
      tab = cur && cur.cat !== "clean" ? cur.cat : cats.find((c) => c !== "clean") || cats[0];
    }
    const tabs = cats.length > 1 ? `<div class="seg">${cats.map((c) => `<button class="${c === tab ? "on" : ""}" data-tab="${c}">${esc(T[`tab_${c}`] || c)}</button>`).join("")}</div>` : "";
    const count = m.programs.filter((p) => p.cat === tab).length;
    const q = this._ui.search || "";
    const search = count > 12 ? `<label class="search">${ic("search", 18)}<input class="q" type="text" value="${esc(q)}" placeholder="${esc(T.search)}" aria-label="${esc(T.search)}"><span class="lbl qc"></span></label>` : "";
    const view = this._progView(tab);
    const pvMode = view === "images" || view === "photos";
    const vsw = `<div class="vsw" role="group" aria-label="${esc(T.e_pview)}">${[["icons", "grid"], ["images", "image"], ["photos", "camera"], ["display", "slides"]].map(([v, i]) => `<button class="${v === view ? "on" : ""}" data-pview="${v}" title="${esc(T[`pv_${v}`])}" aria-label="${esc(T[`pv_${v}`])}" aria-pressed="${v === view}">${ic(i, 16, 2)}</button>`).join("")}</div>`;
    const head = `<div class="row"><span class="lbl sp">${esc(T.program)}</span>${vsw}</div>`;
    const dban = this._dishBanner(tab, T);
    if (view === "display" || view === "photos") return `<div class="box" data-mod="programs">${head}${tabs}${dban}${search}<div class="disp" data-cat="${tab}" data-pv="${view}"></div></div>`;
    const body = `${search}<div class="tiles ${pvMode ? "pvmode" : ""} ${count > (pvMode ? 6 : 9) ? "scroll" : ""}" data-cat="${tab}"></div>`;
    return `<div class="box" data-mod="programs">${head}${tabs}${dban}${body}</div>`;
  }
  // Hinweis/Fortschritt für das optionale Gerichte-Foto-Paket
  _dishBanner(tab, T) {
    if (tab !== "dish" || this._plan || this._config.dish_photos === false) return "";
    DishPack.init(this._hass);
    if (!DishPack.on(this._config)) return "";
    const st = DishPack.state;
    const admin = !!this._hass?.user?.is_admin;
    if (st === "loading") return `<div class="dpk"><div class="dpk-t">${ic("image", 18, 2)}<span>${esc(T.dp_loading)} ${DishPack.done}/${DishPack.total}</span></div><div class="dpk-bar"><i style="width:${Math.round((DishPack.done / Math.max(1, DishPack.total)) * 100)}%"></i></div></div>`;
    if ((st === "error" || st === "partial") && admin) return `<div class="dpk"><div class="dpk-t">${ic("image", 18, 2)}<span>${esc(T.dp_error)}</span></div><div class="dpk-b"><button class="sub on" data-dishpack="load">${esc(T.dp_retry)}</button></div></div>`;
    if (st !== "off" || DishPack.pref() === "no" || this._ui.dpLater) return "";
    if (!admin) return `<div class="dpk"><div class="dpk-t">${ic("image", 18, 2)}<div><b>${esc(T.dp_title)}</b><small>${esc(T.dp_admin)}</small></div></div></div>`;
    return `<div class="dpk"><div class="dpk-t">${ic("image", 18, 2)}<div><b>${esc(T.dp_title)}</b><small>${esc(T.dp_text.replace("{n}", DISH_PHOTO_KEYS.size).replace("{mb}", DISH_PHOTO_MB))}</small></div></div><div class="dpk-b"><button class="sub" data-dishpack="later">${esc(T.dp_later)}</button><button class="sub" data-dishpack="no">${esc(T.dp_no)}</button><button class="sub on" data-dishpack="load">${ic("download", 16, 2)}${esc(T.dp_load)}</button></div></div>`;
  }
  // Ansicht je Unterkategorie (in der Karte umschaltbar, im Browser gemerkt)
  _progView(cat) {
    const key = `hc-card-view-${this._m?.key || "x"}`;
    if (!this._views) { try { this._views = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) { this._views = {}; } }
    const v = this._views[cat] || this._config.program_view || "icons";
    return ["icons", "images", "photos", "display"].includes(v) ? v : "icons";
  }
  _setProgView(cat, v) {
    this._views = { ...(this._views || {}), [cat]: v };
    try { localStorage.setItem(`hc-card-view-${this._m?.key || "x"}`, JSON.stringify(this._views)); } catch (e) { /* */ }
    this._sig = ""; this._update(true);
  }
  // Eigene Fotos: program_images {Schlüssel/Name: URL} oder program_image_path (Datei = Programmschlüssel.png)
  _progImage(p) {
    const c = this._config;
    const keys = [p.tail, p.canon, canon(p.label || ""), canon((p.label || "").split(" · ")[0])].filter(Boolean);
    if (c.program_images && typeof c.program_images === "object") {
      for (const [k, v] of Object.entries(c.program_images)) if (keys.includes(canon(k))) return v;
    }
    const src = this._srcOverride || c.image_source || (c.program_image_path ? "custom" : "drawn");
    if (!this._m) return null;
    if (p.cat === "dish" && DishPack.on(c)) { const u = DishPack.url(p); if (u) return u; }
    if (src === "photo") {
      const mk = motifKey(this._m, p);
      return mk && PHOTO_KEYS.has(mk) ? `${photoBase()}/${mk}.jpg${PHOTO_V}` : null;
    }
    if (src !== "custom" || !c.program_image_path) return null;
    const mk = motifKey(this._m, p);
    return mk ? `${String(c.program_image_path).replace(/\/+$/, "")}/${mk}.${c.program_image_ext || "png"}` : null;
  }
  _progIcon(m, p) {
    const t = p.tail || p.canon;
    if (m.type === "coffee") {
      const k = animKind({ type: "coffee", program: p, status: "run" });
      const map = { espresso: '<path d="M7 12h8v2a4 4 0 0 1-4 4 4 4 0 0 1-4-4z"/><path d="M15 12.5h1a2 2 0 0 1 0 4h-1"/>', latte: '<path d="M8 3h8l-1.5 18h-5z"/><path d="M8.6 10h6.8M9.3 16h5.4"/>', cappu: '<path d="M5 9h11v5a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V9z"/><path d="M16 10h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M5.5 11.5c2 1 8 1 10 0"/>', water: '<path d="M12 4c-3 3.8-5 6.5-5 9a5 5 0 0 0 10 0c0-2.5-2-5.2-5-9z"/>', milk: '<path d="M8 3h8v4l2 3v11H6V10l2-3z"/>' };
      return `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${map[k] || ICON.coffee}</svg>`;
    }
    if (m.type === "oven") {
      const k = animKind({ type: "oven", program: p, status: "run" });
      const map = { fan: '<circle cx="12" cy="12" r="1.5"/><path d="M12 10.5c0-3 1-6 4-6 2 0 2.5 2 1 3.5L13.3 11M13.5 12c3 0 6 1 6 4 0 2-2 2.5-3.5 1L13 13.3M12 13.5c0 3-1 6-4 6-2 0-2.5-2-1-3.5l3.7-2.7M10.5 12c-3 0-6-1-6-4 0-2 2-2.5 3.5-1L11 10.7"/>', heat: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 7.5h12M6 16.5h12"/>', grill: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 7.5l2 1.5 2-1.5 2 1.5 2-1.5 2 1.5 2-1.5"/>', micro: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 10c1.5-1 3 1 4.5 0M7 14c1.5-1 3 1 4.5 0"/><path d="M16 9v6"/>', steam: '<path d="M8 20c0-2 2-2 2-4s-2-2-2-4 2-2 2-4M14 20c0-2 2-2 2-4s-2-2-2-4 2-2 2-4"/>' };
      if (/pizza/.test(t)) return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3L3.5 19.5a20 20 0 0 0 17 0z"/><circle cx="11" cy="12" r="1"/><circle cx="13.5" cy="16" r="1"/></svg>`;
      return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${map[k] || ICON.oven}</svg>`;
    }
    return ic(TYPE_META[m.type]?.icon || "generic", 24, 1.6);
  }
  _fillList() {
    const box = this.shadowRoot.querySelector(".tiles[data-cat]");
    const m = this._m;
    if (!box || !m) return;
    const T = I18N[this.lang];
    const cat = box.dataset.cat;
    const q = norm(this._ui.search || "").trim();
    let list = m.programs.filter((p) => p.cat === cat);
    if (q) list = list.filter((p) => norm(p.label).includes(q) || p.canon.includes(canon(q)));
    const total = list.length;
    if (!q) {
      const sel = list.find((p) => p.canon === m.selectedCanon);
      if (sel) list = [sel, ...list.filter((p) => p !== sel)];
    }
    list = list.slice(0, 150);
    const qc = this.shadowRoot.querySelector(".qc");
    if (qc) qc.textContent = `${total} ${T.results}`;
    const pvV = this._progView(cat);
    const pvMode = pvV === "images" || pvV === "photos";
    this._srcOverride = pvV === "photos" ? "photo" : null;
    const color = this._accent || "var(--hc-accent)";
    box.innerHTML = list.length ? list.map((p) => {
      const parts = p.label.split(" · ");
      if (pvMode) {
        const url = this._progImage(p);
        const art = previewSvg(m, p, color) || this._progIcon(m, p);
        return `<button class="tile ${p.canon === m.selectedCanon ? "on" : ""}" data-prog="${esc(p.canon)}"><div class="pv">${art}${url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.remove()">` : ""}${url && p.cat === "dish" && DishPack.on(this._config) ? dishBadge(p, this.lang) : ""}</div><span>${esc(parts[0])}</span>${parts[1] ? `<small>${esc(parts[1])}</small>` : ""}</button>`;
      }
      return `<button class="tile ${p.canon === m.selectedCanon ? "on" : ""}" data-prog="${esc(p.canon)}">${this._progIcon(m, p)}<span>${esc(parts[0])}</span>${parts[1] ? `<small>${esc(parts[1])}</small>` : ""}</button>`;
    }).join("") : `<div class="empty" style="grid-column:1/-1">${esc(T.no_results)}</div>`;
    this._srcOverride = null;
    box.scrollTop = 0;
  }
  // Karussell wie am Gerätedisplay
  _fillDisp() {
    const box = this.shadowRoot.querySelector(".disp[data-cat]");
    const m = this._m;
    if (!box || !m) return;
    const T = I18N[this.lang];
    const cat = box.dataset.cat;
    const photo = box.dataset.pv === "photos";
    const q = norm(this._ui.search || "").trim();
    let list = m.programs.filter((p) => p.cat === cat);
    if (q) list = list.filter((p) => norm(p.label).includes(q) || p.canon.includes(canon(q)));
    const qc = this.shadowRoot.querySelector(".qc"); if (qc) qc.textContent = `${list.length} ${T.results}`;
    if (!list.length) { box.innerHTML = `<div class="empty">${esc(T.no_results)}</div>`; return; }
    const groups = progGroups(m, list, this.lang);
    const color = this._accent || "var(--hc-accent)";
    this._srcOverride = photo ? "photo" : null;
    const cards = groups.map((g) => g.items.map((p) => {
      const sel = p.canon === m.selectedCanon;
      const parts = p.label.split(" · ");
      let meta = parts[1] || "";
      if (m.type === "coffee") { const o = drinkOrigin(`${p.tail || p.canon} ${p.label}`); if (o) meta = `${flagSvg(o)}${esc(o)}`; else meta = esc(meta); } else meta = esc(meta);
      const url = this._progImage(p);
      const art = photo && url ? `<img src="${esc(url)}" alt="" loading="lazy" onerror="this.parentNode.classList.add('noimg');this.remove()"><span class="sfb">${displayArt(m, p, color)}</span>` : displayArt(m, p, color);
      const bdg = photo && url && p.cat === "dish" && DishPack.on(this._config) ? dishBadge(p, this.lang) : "";
      return `<button class="sc ${sel ? "on" : ""} ${photo && url ? "ph" : ""}" data-prog="${esc(p.canon)}" data-g="${g.id}" aria-pressed="${sel}"><div class="si">${art}</div>${bdg}<div class="st"><b>${esc(parts[0])}</b>${meta ? `<small>${meta}</small>` : ""}</div>${sel ? `<span class="ck">${ic("check", 14, 3)}</span>` : ""}</button>`;
    }).join("")).join("");
    this._srcOverride = null;
    const chips = groups.length > 1 ? `<div class="sgrp" role="tablist">${groups.map((g, i) => `<button data-sg="${g.id}" class="${i === 0 ? "on" : ""}">${esc(g.label)}<small>${g.items.length}</small></button>`).join("")}</div>` : "";
    box.innerHTML = `<div class="sl">${chips}<div class="swrap"><button class="snav" data-sstep="-1" aria-label="‹">${ic("chev", 18, 2.2)}</button><div class="strack" tabindex="0">${cards}</div><button class="snav next" data-sstep="1" aria-label="›">${ic("chev", 18, 2.2)}</button></div></div>`;
    const tr = box.querySelector(".strack");
    this._ui.slx = this._ui.slx || {};
    const sk = `${cat}|${q}|${photo}`;
    if (this._ui.slx[sk] != null) tr.scrollLeft = this._ui.slx[sk];
    else { const on = tr.querySelector(".sc.on"); if (on) tr.scrollLeft = on.offsetLeft - tr.offsetLeft - 4; }
    const syncChips = () => {
      const cs = box.querySelectorAll("[data-sg]"); if (!cs.length) return;
      const x = tr.scrollLeft + 8;
      let g = tr.firstElementChild?.dataset.g;
      for (const c of tr.children) { if (c.offsetLeft - tr.offsetLeft <= x) g = c.dataset.g; else break; }
      if (tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4) g = tr.lastElementChild.dataset.g;
      cs.forEach((c) => { const on = c.dataset.sg === g; c.classList.toggle("on", on); if (on && c.parentNode.scrollWidth > c.parentNode.clientWidth) c.parentNode.scrollTo({ left: c.offsetLeft - c.parentNode.offsetLeft - 40, behavior: "smooth" }); });
    };
    let raf = 0, lastG = null;
    tr.addEventListener("scroll", () => { this._ui.slx[sk] = tr.scrollLeft; if (!raf) raf = requestAnimationFrame(() => { raf = 0; syncChips(); }); }, { passive: true });
    syncChips();
    box.querySelectorAll("[data-sg]").forEach((c) => c.addEventListener("click", () => {
      const f = tr.querySelector(`[data-g="${c.dataset.sg}"]`); if (f) tr.scrollTo({ left: f.offsetLeft - tr.offsetLeft - 4, behavior: "smooth" });
    }));
    const step = (d) => tr.scrollBy({ left: d * Math.max(160, tr.clientWidth * 0.8), behavior: "smooth" });
    box.querySelectorAll("[data-sstep]").forEach((b) => b.addEventListener("click", (ev) => { ev.stopPropagation(); step(+b.dataset.sstep); }));
    tr.addEventListener("keydown", (ev) => { if (ev.key === "ArrowRight") step(1); else if (ev.key === "ArrowLeft") step(-1); });
    // Mausrad horizontal scrollen (Desktop)
    tr.addEventListener("wheel", (ev) => { if (Math.abs(ev.deltaY) > Math.abs(ev.deltaX) && tr.scrollWidth > tr.clientWidth) { const max = tr.scrollWidth - tr.clientWidth; if ((ev.deltaY > 0 && tr.scrollLeft < max) || (ev.deltaY < 0 && tr.scrollLeft > 0)) { ev.preventDefault(); tr.scrollLeft += ev.deltaY; } } }, { passive: false });
    tr.querySelectorAll(".sc").forEach((b) => b.addEventListener("click", () => { if (b.dataset.prog !== m.selectedCanon) this._selectProgram(b.dataset.prog, b); }));
  }
  _m_controls(m, T) {
    const c = m.controls;
    const out = [];
    const steppers = ["setpoint", "duration", "fill", "fridgeSet", "freezerSet"].filter((k) => c[k]);
    const climTiles = [];
    const done = new Set();
    if (["climate", "humidifier", "fan"].includes(m.profile)) {
      // Zwei-Werte-Auswahlen (Lamellen an/aus, Eco/Komfort) als Symbol-Kacheln
      const tog = (k, icon, label, onRe) => {
        const x = c[k];
        if (!x?.options || x.options.length !== 2) return;
        const onIdx = x.options.findIndex((o) => onRe.test(String(o).toLowerCase()));
        if (onIdx < 0) return;
        const isOn = x.value === x.options[onIdx];
        climTiles.push(`<button class="ctile ${isOn ? "on" : ""}" data-ctl="${k}" data-opt="${esc(x.options[isOn ? 1 - onIdx : onIdx])}" title="${esc(label)}" aria-label="${esc(label)}" aria-pressed="${isOn}" ${x.avail ? "" : "disabled"}>${icon}<span>${esc(label)}</span></button>`);
        done.add(k);
      };
      const L = this.lang === "de";
      tog("swing", gl("swingv", 22, 2), L ? "Lamellen ↕" : "Swing ↕", /^(on|ein|vertical|both)$/);
      tog("swingh", gl("swingh", 22, 2), L ? "Lamellen ↔" : "Swing ↔", /^(on|ein|horizontal|both)$/);
      tog("preset", ic("leaf", 22, 2), "Eco", /eco/);
      if (m.display) climTiles.push(`<button class="ctile ${m.display.on ? "on" : ""}" data-act="display" title="Display" aria-pressed="${m.display.on}">${ic("display", 22, 2)}<span>Display</span></button>`);
    }
    if (steppers.length && climTiles.length) {
      out.push(`<div class="climrow">${steppers.map((k) => this._stepper(k, c[k])).join("")}<div class="ctiles">${climTiles.join("")}</div></div>`);
    } else if (climTiles.length) {
      out.push(`<div class="ctiles">${climTiles.join("")}</div>`);
    } else if (steppers.length) {
      out.push(`<div class="grid2">${steppers.map((k) => this._stepper(k, c[k])).join("")}</div>`);
    }
    for (const k of ["beans"]) if (c[k]) out.push(this._beans(k, c[k]));
    for (const k of ["ratio"]) if (c[k]) out.push(this._ratio(k, c[k]));
    for (const k of ["washTemp", "spin", "dry", "level", "rooms", "size", "waterTemp", "aroma"]) if (c[k] && c[k].options) out.push(this._segment(k, c[k]));
    if (c.multi) out.push(`<div class="chips"><button class="chip ${c.multi.value === "on" ? "on" : ""}" data-ctl="multi" data-kind="toggle" aria-pressed="${c.multi.value === "on"}">${ic("cups", 16, 2)}${esc(c.multi.label)}</button></div>`);
    if (c.startIn) out.push(c.startIn.options ? this._segment("startIn", c.startIn) : this._startIn("startIn", c.startIn, T));
    const known = new Set(["setpoint", "duration", "fill", "fridgeSet", "freezerSet", "beans", "ratio", "washTemp", "spin", "dry", "level", "rooms", "size", "waterTemp", "aroma", "multi", "startIn"]);
    const extraSteppers = Object.keys(c).filter((k) => !known.has(k) && c[k] && c[k].kind === "stepper");
    if (extraSteppers.length) out.push(`<div class="grid2">${extraSteppers.map((k) => this._stepper(k, c[k])).join("")}</div>`);
    for (const k of Object.keys(c)) if (!known.has(k) && !done.has(k) && c[k] && c[k].kind === "segment" && c[k].options) out.push(this._segment(k, c[k]));
    if (m.modeButtons?.length) out.push(`<div style="display:flex;flex-direction:column;gap:8px"><span class="lbl">${esc(T.modes)}</span><div class="chips">${m.modeButtons.map((b, i) => `<button class="chip" data-modebtn="${i}">${esc(b.label)}</button>`).join("")}</div></div>`);
    if (!out.length) return "";
    return `<div class="box"><span class="lbl">${esc(T.settings)}</span>${out.join("")}</div>`;
  }
  _fmtNum(ctl, v) {
    const n = parseFloat(v);
    if (isNaN(n)) return "–";
    if (ctl.device_class === "duration" || ctl.unit === "s") {
      const s = ctl.unit === "min" ? n * 60 : ctl.unit === "h" ? n * 3600 : n;
      const tm = Math.round(s / 60), h = Math.floor(tm / 60), mm = tm % 60;
      return `${h}:${String(mm).padStart(2, "0")}`;
    }
    const u = ctl.unit === "°C" || ctl.unit === "°F" ? "°" : ctl.unit ? ` ${ctl.unit}` : "";
    return `${Math.round(n * 10) / 10}${u}`;
  }
  _stepper(k, ctl) {
    const dis = !ctl.avail ? "disabled" : "";
    return `<div class="mini" style="background:var(--hc-s1)"><span class="lbl">${esc(ctl.label)}</span><div class="stepper">
      <button class="stepbtn" data-ctl="${k}" data-step="-1" aria-label="−" ${dis}>${ic("minus", 18, 2.2)}</button>
      <span class="stepval">${esc(ctl.avail ? this._fmtNum(ctl, ctl.value) : "–")}</span>
      <button class="stepbtn" data-ctl="${k}" data-step="1" aria-label="+" ${dis}>${ic("plus", 18, 2.2)}</button></div></div>`;
  }
  _segment(k, ctl) {
    const labels = ctl.optionLabels || ctl.options;
    const icons = segIcons(k, ctl);
    if (icons) {
      const cur = ctl.options.indexOf(ctl.value);
      return `<div class="iseg"><div class="row"><span class="lbl sp">${esc(ctl.label)}</span><span class="ival">${esc(cur >= 0 ? labels[cur] : "–")}</span></div><div class="seg icn">${ctl.options.map((o, i) => `<button class="${o === ctl.value ? "on" : ""}" data-ctl="${k}" data-opt="${esc(o)}" title="${esc(labels[i])}" aria-label="${esc(labels[i])}" ${ctl.avail ? "" : "disabled"}>${icons[i]}</button>`).join("")}</div></div>`;
    }
    if (ctl.options.length > 7 || labels.reduce((n, l) => n + String(l).length, 0) > 38) {
      return `<div class="morerow"><span class="ml lbl">${esc(ctl.label)}</span><select class="dd" data-ctl="${k}" ${ctl.avail ? "" : "disabled"}>${ctl.options.map((o, i) => `<option value="${esc(o)}" ${o === ctl.value ? "selected" : ""}>${esc(labels[i])}</option>`).join("")}</select></div>`;
    }
    return `<div style="display:flex;flex-direction:column;gap:8px"><span class="lbl">${esc(ctl.label)}</span><div class="seg">${ctl.options.map((o, i) => `<button class="${o === ctl.value ? "on" : ""}" data-ctl="${k}" data-opt="${esc(o)}" ${ctl.avail ? "" : "disabled"}>${esc(labels[i])}</button>`).join("")}</div></div>`;
  }
  _beans(k, ctl) {
    const opts = ctl.options || [];
    const n = opts.length;
    const idx = opts.indexOf(ctl.value);
    const labels = opts.map((o, i) => beanLabel(o, (ctl.optionLabels || [])[i], this.lang));
    ctl.beanLabels = labels;
    const pct = n > 1 ? (Math.max(0, idx) / (n - 1)) * 100 : 100;
    const small = n > 7;
    return `<div class="beanctl" style="display:flex;flex-direction:column;gap:8px"><div class="row"><span class="lbl sp">${esc(ctl.label)}</span><span class="bcur">${idx >= 0 ? beanSym(opts[idx], idx, n, 24) : ""}<span class="bname">${esc(idx >= 0 ? labels[idx] : "–")}</span></span></div>
      <div class="beans ${small ? "small" : ""}">${opts.map((o, i) => `<button class="bean ${i <= idx ? "f" : ""} ${i === idx ? "sel" : ""}" data-ctl="${k}" data-opt="${esc(o)}" data-bi="${i}" aria-label="${esc(labels[i])}" title="${esc(labels[i])}" ${ctl.avail ? "" : "disabled"}>${beanSym(o, i, n, small ? 22 : 30)}</button>`).join("")}</div>
      <div class="btrack"><div class="bfill" style="width:${pct}%"></div><div class="bthumb" style="left:${pct}%">${idx >= 0 ? beanSym(opts[idx], idx, n, 22) : ""}</div>
        <input type="range" class="bslider" data-ctl="${k}" min="0" max="${Math.max(0, n - 1)}" step="1" value="${Math.max(0, idx)}" aria-label="${esc(ctl.label)}" ${ctl.avail ? "" : "disabled"}></div></div>`;
  }
  _ratio(k, ctl) {
    const opts = ctl.options || [];
    const v = parseInt(String(ctl.value), 10);
    const coffee = isNaN(v) ? 50 : v;
    const T = I18N[this.lang];
    return `<div style="display:flex;flex-direction:column;gap:8px"><div class="row"><span class="lbl sp">${esc(ctl.label)}</span><span class="mv">${isNaN(v) ? "–" : `${coffee} : ${100 - coffee}`}</span></div>
      <div class="row"><button class="stepbtn" data-ctl="${k}" data-cycle="-1" aria-label="−" ${ctl.avail ? "" : "disabled"}>${ic("minus", 18, 2.2)}</button>
      <div class="ratio sp"><div class="c" style="width:${coffee}%">${esc(T.coffee)}</div><div class="gap"></div><div class="m">${esc(T.milk)}</div>
        <input type="range" class="rslider" data-ctl="${k}" min="0" max="${Math.max(0, opts.length - 1)}" step="1" value="${Math.max(0, opts.indexOf(ctl.value))}" aria-label="${esc(ctl.label)}" ${ctl.avail ? "" : "disabled"}></div>
      <button class="stepbtn" data-ctl="${k}" data-cycle="1" aria-label="+" ${ctl.avail ? "" : "disabled"}>${ic("plus", 18, 2.2)}</button></div></div>`;
  }
  _startIn(k, ctl, T) {
    const max = parseFloat(ctl.max ?? 24);
    const unit = ctl.unit || "h";
    const toUnit = (h) => (unit === "s" ? h * 3600 : unit === "min" ? h * 60 : h);
    const presets = [0, 1, 3, 6, 9].filter((h) => toUnit(h) <= max);
    const cur = parseFloat(ctl.value) || 0;
    const ch = ctl.cheap;
    const pre = this._cheapPre(this._m);
    const chOn = (ch && Math.abs(ch.value - cur) < 1e-6 && ch.h > 0) || !!pre;
    const chBtn = ch ? `<button class="${chOn ? "on" : ""}" data-ctl="${k}" data-num="${ch.value}" ${ctl.avail ? "" : "disabled"} style="display:inline-flex;align-items:center;gap:4px">${ic("euro", 15, 2)}${ch.h > 0 ? `+${String(Math.round(ch.h * 100) / 100).replace(".", ",")} h` : esc(T.now)}</button>` : "";
    const save = ch && ch.now ? Math.round((1 - ch.avg / ch.now) * 100) : 0;
    const info = ch ? `<div class="row lbl" style="gap:6px">${ic("euro", 14, 2)}<span>${esc(T.cheapest)}: ${ch.h > 0 ? `+${String(Math.round(ch.h * 100) / 100).replace(".", ",")} h` : esc(T.now)} · Ø ${esc(fmtPrice(ch.avg, ch.unit))}${save > 0 ? ` · ${esc(T.save.replace("{p}", save))}` : ""}${pre ? ` · ${esc(T.preselected)}` : ""}</span></div>` : "";
    return `<div style="display:flex;flex-direction:column;gap:8px"><span class="lbl">${esc(ctl.label)}</span><div class="seg">${chBtn}${presets.map((h) => `<button class="${!chOn && Math.abs(toUnit(h) - cur) < 1e-6 ? "on" : ""}" data-ctl="${k}" data-num="${toUnit(h)}" ${ctl.avail ? "" : "disabled"}>${h === 0 ? esc(T.now) : `+${h} h`}</button>`).join("")}</div>${info}</div>`;
  }
  _optIcon(label) {
    const k = norm(label);
    const map = [[/vorheiz|preheat|speed|vario|schnell|turbo|boost/, "bolt"], [/dampf|steam/, "steam"], [/kinder|child|lock|verriegel|sperre/, "lock"],
      [/wecker|alarm|timer/, "alarm"], [/eco|spar/, "leaf"], [/leise|silence|stille|nacht|night/, "moon"], [/trocken|dry/, "sun"],
      [/halb|half/, "half"], [/intensiv|intensive/, "flame"], [/hygien/, "shield"], [/super.*k|frost|gefrier|kuhl|cool/, "snow"],
      [/sabbat|feiertag/, "star"], [/licht|light|beleucht/, "bulb"], [/wasser|water|aqua/, "drop"], [/tassen|cups|getranke|beverag|doppel/, "cups"],
      [/vorwasch|prewash/, "drop"], [/knitter|wrinkle|schon|gentle/, "leaf"], [/energ/, "bolt"]];
    for (const [re, icon] of map) if (re.test(k)) return icon;
    return "check";
  }
  _m_options(m, T) {
    if (!m.options.length) return "";
    return `<div class="box"><span class="lbl">${esc(T.options)}</span><div class="chips ${m.options.length > 9 ? "scroll" : ""}">${m.options.map((o, i) => `<button class="chip ${o.on ? "on" : ""}" data-opt-i="${i}" aria-pressed="${o.on ? "true" : "false"}" ${o.avail ? "" : "disabled"}>${ic(this._optIcon(o.label), 16, 2)}${esc(o.label)}</button>`).join("")}</div></div>`;
  }
  _tank(c) {
    const col = { ok: "color-mix(in srgb,var(--hc-accent) 70%,transparent)", warn: "var(--hc-warn)", bad: "var(--hc-bad)" }[c.level || "ok"];
    const tcol = { ok: "var(--hc-text)", warn: "var(--hc-warn)", bad: "var(--hc-bad)" }[c.level || "ok"];
    const pct = c.pct == null ? 80 : Math.max(0, Math.min(100, c.pct));
    return `<div class="tank"><div class="tk ${c.level !== "ok" ? c.level : ""}"><i style="height:${pct}%;background:${col}"></i></div><span class="tv" style="color:${tcol}">${esc(c.text)}</span><span class="tl2">${esc(c.label)}</span></div>`;
  }
  _m_consumables(m, T) {
    if (!m.consumables.length && !m.counters.length) return "";
    const counters = m.counters.map((c) => `<div class="mini" style="background:var(--hc-s1)"><span class="lbl">${esc(c.label)}</span><span class="mv">${esc(c.value)}</span></div>`);
    return `<div class="box"><span class="lbl">${esc(T.consumables)}</span>${m.consumables.length ? `<div class="tanks">${m.consumables.map((c) => this._tank(c)).join("")}</div>` : ""}${counters.length ? `<div class="minis">${counters.join("")}</div>` : ""}</div>`;
  }
  // ---------- Verlaufs-Graph ----------
  _m_graph(m, T) {
    if (!m.graph?.length) return "";
    return `<div class="box hcg" data-graph>${this._graphHtml(m, T)}</div>`;
  }
  _graphSel(m) {
    const sel = m.graph.find((x) => x.k === this._ui.gSel) || m.graph[0];
    return { ser: sel, hours: this._ui.gH || 24 };
  }
  _graphKey(ser, hours) { return `${ser.eid}|${ser.attr || ""}|${ser.target ? ser.target.eid + ser.target.attr : ""}|${hours}`; }
  _graphDemo(ser, hours) {
    const now = Date.now(), n = 96, base = ser.now ?? 20, amp = ser.k === "hum" ? 6 : ser.k === "temp" ? 1.6 : 8;
    const pts = [], tp = [];
    for (let i = 0; i <= n; i++) {
      const t = now - (hours * 3600e3) * (1 - i / n);
      pts.push([t, base + amp * Math.sin(i / 9) * (0.6 + 0.4 * Math.cos(i / 23)) - amp * 0.3 * (1 - i / n)]);
      if (ser.target) tp.push([t, ser.target.now - (i < n * 0.4 ? 5 : 0)]);
    }
    return { t: now, pts, tpts: tp };
  }
  async _graphLoad(ser, hours) {
    this._gCache = this._gCache || {};
    const key = this._graphKey(ser, hours);
    const c = this._gCache[key];
    if ((c && Date.now() - c.t < 300000) || this._gBusy?.[key] || !this._hass?.callWS) return;
    (this._gBusy = this._gBusy || {})[key] = true;
    const start = new Date(Date.now() - hours * 3600e3).toISOString();
    const hist = async (eid, attrs) => {
      const r = await this._hass.callWS({ type: "history/history_during_period", start_time: start, entity_ids: [eid],
        minimal_response: !attrs, no_attributes: !attrs, significant_changes_only: false });
      return r?.[eid] || [];
    };
    const series = (arr, attr) => {
      const out = []; let lastA = null;
      for (const it of arr) {
        const t = (it.lu ?? it.lc ?? 0) * 1000 || Date.parse(it.last_updated || it.last_changed || "");
        if (it.a) lastA = it.a;
        const raw = attr ? lastA?.[attr] : (it.s ?? it.state);
        const v = parseFloat(raw);
        out.push([t, isNaN(v) ? null : v]);
      }
      return out;
    };
    try {
      const sameEnt = ser.target && ser.target.eid === ser.eid;
      const main = await hist(ser.eid, !!ser.attr || sameEnt);
      const pts = series(main, ser.attr);
      let tpts = [];
      if (ser.target) tpts = series(sameEnt ? main : await hist(ser.target.eid, true), ser.target.attr);
      this._gCache[key] = { t: Date.now(), pts, tpts };
    } catch (e) {
      this._gCache[key] = { t: Date.now(), pts: [], tpts: [], err: true };
    } finally {
      this._gBusy[key] = false;
    }
    this._fillGraph();
  }
  _fillGraph() {
    const el = this.shadowRoot?.querySelector("[data-graph]");
    const m = this._m;
    if (!el || !m?.graph?.length) return;
    const T = I18N[this.lang];
    el.innerHTML = this._graphHtml(m, T);
    el.querySelectorAll("[data-gsel]").forEach((b) => b.addEventListener("click", (ev) => { ev.stopPropagation(); this._ui.gSel = b.dataset.gsel; this._fillGraph(); }));
    el.querySelectorAll("[data-gh]").forEach((b) => b.addEventListener("click", (ev) => { ev.stopPropagation(); this._ui.gH = +b.dataset.gh; this._fillGraph(); }));
    const { ser, hours } = this._graphSel(m);
    if (!m.demo) this._graphLoad(ser, hours);
  }
  _graphHtml(m, T) {
    const { ser, hours } = this._graphSel(m);
    const fmt = (v) => v == null || isNaN(v) ? "–" : v.toFixed(Math.abs(v) < 100 && ser.k !== "co2" && ser.k !== "power" ? 1 : 0).replace(/\.0$/, "").replace(".", this.lang === "de" ? "," : ".");
    const u = ser.unit ? (ser.unit === "%" ? " %" : ` ${ser.unit}`) : "";
    const tabs = m.graph.length > 1 ? `<div class="seg gtabs">${m.graph.map((x) => `<button class="${x.k === ser.k ? "on" : ""}" data-gsel="${x.k}" style="${x.k === ser.k ? `background:${x.color}` : ""}">${esc(x.label)}</button>`).join("")}</div>` : `<span class="lbl">${esc(ser.label)}</span>`;
    const ranges = `<div class="seg grange">${[[6, "6 h"], [24, "24 h"], [168, "7 T"]].map(([h, l]) => `<button class="${h === hours ? "on" : ""}" data-gh="${h}">${this.lang === "de" ? l : l.replace("T", "d")}</button>`).join("")}</div>`;
    const data = m.demo ? this._graphDemo(ser, hours) : this._gCache?.[this._graphKey(ser, hours)];
    let body;
    if (!data) body = `<div class="gempty">${esc(T.g_loading)}</div>`;
    else {
      const now = Date.now(), t0 = now - hours * 3600e3;
      // Werte als Treppe bis jetzt fortschreiben, in Zeitfenster bündeln
      const prep = (pts, cur) => {
        const p = pts.filter((x) => x[0] <= now).sort((a, b) => a[0] - b[0]);
        let before = null; const inW = [];
        for (const x of p) { if (x[0] < t0) before = x; else inW.push(x); }
        if (before) inW.unshift([t0, before[1]]);
        if (cur != null && !isNaN(cur)) inW.push([now, cur]); else if (inW.length) inW.push([now, inW[inW.length - 1][1]]);
        return inW;
      };
      const P = prep(data.pts, ser.now);
      const TP = ser.target ? prep(data.tpts, ser.target.now) : [];
      const vals = P.map((x) => x[1]).filter((v) => v != null);
      if (vals.length < 2) body = `<div class="gempty">${esc(T.g_nodata)}</div>`;
      else {
        // zeitgewichtete Buckets (max. 160) für glatte, schnelle Darstellung
        const N = 160, bw = (now - t0) / N, buckets = [];
        for (let i = 0; i < N; i++) {
          const a0 = t0 + i * bw, a1 = a0 + bw; let sum = 0, w = 0;
          for (let j = 0; j < P.length; j++) {
            const s0 = P[j][0], s1 = j + 1 < P.length ? P[j + 1][0] : now, v = P[j][1];
            if (v == null || s1 <= a0 || s0 >= a1) continue;
            const ov = Math.min(s1, a1) - Math.max(s0, a0); sum += v * ov; w += ov;
          }
          buckets.push(w > 0 ? sum / w : null);
        }
        const tv = TP.map((x) => x[1]).filter((v) => v != null);
        const bv = buckets.filter((v) => v != null);
        let lo = Math.min(...bv, ...tv), hi = Math.max(...bv, ...tv);
        if (hi - lo < 1) { lo -= 0.5; hi += 0.5; }
        const pad = (hi - lo) * 0.12; lo -= pad; hi += pad;
        const W = 300, H = 100;
        const X = (t) => ((t - t0) / (now - t0)) * W, Y = (v) => H - ((v - lo) / (hi - lo)) * H;
        let line = "", area = "", started = false, firstX = 0, lastX = 0;
        buckets.forEach((v, i) => {
          if (v == null) { started = false; return; }
          const x = ((i + 0.5) / N) * W, y = Y(v);
          if (!started) { line += `M${x.toFixed(1)} ${y.toFixed(1)}`; if (!area) firstX = x; started = true; } else line += `L${x.toFixed(1)} ${y.toFixed(1)}`;
          lastX = x;
        });
        const pts2 = buckets.map((v, i) => v == null ? null : [((i + 0.5) / N) * W, Y(v)]).filter(Boolean);
        area = `M${pts2[0][0].toFixed(1)} ${H}` + pts2.map((p) => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join("") + `L${pts2[pts2.length - 1][0].toFixed(1)} ${H}Z`;
        let tline = "";
        if (TP.length > 1) {
          let prevY = null;
          TP.forEach((x, i) => {
            if (x[1] == null) { prevY = null; return; }
            const xx = X(x[0]).toFixed(1), yy = Y(x[1]).toFixed(1);
            tline += prevY == null ? `M${xx} ${yy}` : `L${xx} ${prevY}L${xx} ${yy}`;
            prevY = yy;
          });
        }
        // Statistik zeitgewichtet
        let sum = 0, w = 0;
        for (let j = 0; j < P.length; j++) { const s1 = j + 1 < P.length ? P[j + 1][0] : now; if (P[j][1] == null) continue; sum += P[j][1] * (s1 - P[j][0]); w += s1 - P[j][0]; }
        const mn = Math.min(...vals), mx = Math.max(...vals), avg = w ? sum / w : null;
        const gid = `g${Math.random().toString(36).slice(2, 7)}`;
        const tick = (t) => hours > 48 ? new Date(t).toLocaleDateString(this.lang, { weekday: "short" }) : fmtClock(new Date(t));
        const ticks = [0, 0.25, 0.5, 0.75].map((f) => `<span style="left:${f * 100}%">${esc(tick(t0 + f * (now - t0)))}</span>`).join("");
        body = `<div class="gchart"><svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" aria-hidden="true">
          <defs><linearGradient id="${gid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${ser.color}" stop-opacity=".38"/><stop offset="1" stop-color="${ser.color}" stop-opacity="0"/></linearGradient></defs>
          ${[0.25, 0.5, 0.75].map((f) => `<line x1="0" x2="${W}" y1="${H * f}" y2="${H * f}" class="grid"/>`).join("")}
          <path d="${area}" fill="url(#${gid})" stroke="none"/>
          ${tline ? `<path d="${tline}" fill="none" stroke="var(--hc-text)" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="4 4" vector-effect="non-scaling-stroke"/>` : ""}
          <path d="${line}" fill="none" stroke="${ser.color}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke"/>
        </svg><span class="gy top">${fmt(hi - pad)}</span><span class="gy bot">${fmt(lo + pad)}</span><span class="gdot" style="left:${(lastX / W) * 100}%;top:${(Y(bv[bv.length - 1]) / H) * 100}%;background:${ser.color}"></span></div>
          <div class="gx">${ticks}<span style="right:0">${this.lang === "de" ? "jetzt" : "now"}</span></div>
          <div class="gstats"><div><span class="lbl">${esc(T.g_min)}</span><b>${fmt(mn)}${u}</b></div><div><span class="lbl">${esc(T.g_avg)}</span><b>${fmt(avg)}${u}</b></div><div><span class="lbl">${esc(T.g_max)}</span><b>${fmt(mx)}${u}</b></div>${ser.target ? `<div><span class="lbl"><i class="gdash"></i>${esc(T.g_target)}</span><b>${fmt(ser.target.now)}${u}</b></div>` : ""}</div>`;
      }
    }
    return `<div class="ghead">${tabs}${ranges}</div>${body}`;
  }
  _m_idos(m, T) {
    if (!m.idos) return "";
    const chips = m.idos.switches.map((o, i) => `<button class="chip ${o.on ? "on" : ""}" data-idos-i="${i}" aria-pressed="${o.on}" ${o.avail ? "" : "disabled"}>${esc(o.label)}</button>`).join("");
    return `<div class="box"><span class="lbl">${esc(T.idos)}</span><div class="row" style="align-items:center;gap:16px;flex-wrap:wrap"><div class="tanks" style="flex:none">${m.idos.tanks.map((c) => this._tank(c)).join("")}</div>${chips ? `<div class="chips" style="flex:1;flex-direction:column;align-items:flex-end;min-width:140px">${chips}</div>` : ""}</div></div>`;
  }
  _m_actions(m, T) {
    const lock = m.localLock && !m.demo ? `<div class="locknote"><span class="recdot" style="background:var(--hc-accent)"></span><span><b>${esc(T.lock_t)}</b> ${esc(T.lock_d)}</span></div>` : "";
    const out = this._m_actions0(m, T);
    return lock ? `<div class="lockwrap">${lock}${out}</div>` : out;
  }
  _m_actions0(m, T) {
    if (m.svcActions?.length) {
      const b = m.svcActions.map((x, i) => `<button class="abtn ${x.primary ? "pri" : ""}" data-svca="${i}">${ic(x.icon, 18, 2.2)}${esc(x.label)}</button>`);
      return `<div class="actions ${b.length === 1 ? "one" : ""}">${b.join("")}</div>`;
    }
    const a = m.actions;
    const btns = [];
    if (m.status === "run" || m.status === "actionrequired") {
      if (a.pause || a.startPause) btns.push(`<button class="abtn pri" data-act="pause">${ic("pause", 18, 2.4)}${esc(T.pause_btn)}</button>`);
      if (a.stop) btns.push(`<button class="abtn" data-act="stop">${ic("stop", 16)}${esc(T.stop)}</button>`);
    } else if (m.status === "pause") {
      if (a.resume || a.startPause) btns.push(`<button class="abtn pri" data-act="resume">${ic("play", 18)}${esc(T.resume)}</button>`);
      if (a.stop) btns.push(`<button class="abtn" data-act="stop">${ic("stop", 16)}${esc(T.stop)}</button>`);
    } else if (m.status === "delayedstart") {
      if (a.stop) btns.push(`<button class="abtn" data-act="stop">${ic("stop", 16)}${esc(T.stop)}</button>`);
    } else if (m.status !== "offline") {
      // Kein Programm gewählt: Start-Taste trotzdem zeigen (deaktiviert), damit klar ist, wo gestartet wird
      if ((a.start || m.activeSelect || a.startPause || (a.startOff && m.power)) && !m.program && !m.banner && !m.profile) btns.push(`<button class="abtn pri" disabled style="opacity:.45;cursor:default">${ic("play", 18)}${esc(T.start)} · ${esc(T.pick_prog)}</button>`);
      if (this._plan && m.program) btns.push(`<button class="abtn pri" data-plan="save">${ic("clock", 18, 2)}${esc(T.plan_save)} · ${esc(m.program.label.split(" · ")[0])}</button>`);
      else if ((a.start || m.activeSelect || a.startPause || (a.startOff && m.power)) && m.program && !m.banner) { const pre = this._cheapPre(m); btns.push(`<button class="abtn pri" data-act="start">${ic("play", 18)}${esc(T.start)}${m.program ? ` · ${esc(m.program.label.split(" · ")[0])}` : ""}${pre ? ` · ${ic("euro", 14, 2)}+${String(Math.round(pre.h * 100) / 100).replace(".", ",")} h` : ""}</button>`); }
    }
    if (!btns.length) return "";
    return `<div class="actions ${btns.length === 1 ? "one" : ""}">${btns.join("")}</div>`;
  }
  _m_more(m, T) {
    if (!m.more.length || m.demo) return "";
    const rows = m.more.map((e, i) => {
      const st = e.st;
      let ctl = "";
      if (e.domain === "switch") ctl = `<button class="tog ${st.state === "on" ? "on" : ""}" data-more="${i}" style="min-height:40px" ${e.avail ? "" : "disabled"}><span class="sw" style="margin-left:0"><i></i></span></button>`;
      else if (e.domain === "select") ctl = `<select class="dd" data-more="${i}" ${e.avail ? "" : "disabled"}>${(st.attributes.options || []).map((o, j) => `<option value="${esc(o)}" ${o === st.state ? "selected" : ""}>${esc(e.optionLabels[j])}</option>`).join("")}</select>`;
      else if (e.domain === "button") ctl = `<button class="sub small" data-more="${i}" ${e.avail ? "" : "disabled"}>${ic("play", 14)}</button>`;
      else if (e.domain === "number") ctl = `<div class="row"><button class="stepbtn" data-more="${i}" data-step="-1" ${e.avail ? "" : "disabled"}>${ic("minus", 16, 2.2)}</button><span class="mv" style="min-width:56px;text-align:center">${esc(e.avail ? this._fmtNum({ unit: st.attributes.unit_of_measurement, device_class: st.attributes.device_class }, st.state) : "–")}</span><button class="stepbtn" data-more="${i}" data-step="1" ${e.avail ? "" : "disabled"}>${ic("plus", 16, 2.2)}</button></div>`;
      return `<div class="morerow"><span class="ml">${esc(e.label)}${e.avail ? "" : ` <span class="lbl">(${esc(T.unavailable)})</span>`}</span>${ctl}</div>`;
    });
    return `<details ${this._ui.moreOpen ? "open" : ""}><summary>${ic("chev", 16)}${esc(T.more)} <span class="lbl">(${m.more.length})</span></summary><div class="morelist">${rows.join("")}</div></details>`;
  }

  /* ---------- Bedienung ---------- */
  // Eigenes Auswahlmenü statt der nativen Dropdown-Liste (sieht in jedem Browser gleich aus)
  _openDD(sel) {
    this._closeDD();
    if (sel.disabled) return;
    const host = this.getBoundingClientRect();
    const anchor = sel.closest(".qb") || sel;
    const r = anchor.getBoundingClientRect();
    const menu = document.createElement("div");
    menu.className = "ddm";
    menu.setAttribute("role", "listbox");
    menu.innerHTML = [...sel.options].map((o, i) => `<button type="button" role="option" class="ddi ${o.selected ? "on" : ""}" data-i="${i}" aria-selected="${o.selected}"><span>${esc(o.textContent)}</span>${o.selected ? ic("check", 16, 2.4) : ""}</button>`).join("");
    this.shadowRoot.appendChild(menu);
    const mw = Math.max(r.width, Math.min(260, menu.scrollWidth + 4));
    menu.style.minWidth = `${mw}px`;
    const mh = Math.min(menu.scrollHeight, 300);
    const below = window.innerHeight - r.bottom, above = r.top;
    const up = below < mh + 12 && above > below;
    menu.style.top = `${(up ? r.top - mh - 6 : r.bottom + 6) - host.top}px`;
    let left = r.right - mw - host.left;
    if (r.left - host.left + mw <= host.width) left = r.left - host.left;
    menu.style.left = `${Math.max(4, left)}px`;
    menu.style.maxHeight = "300px";
    const cur = menu.querySelector(".ddi.on"); if (cur) cur.scrollIntoView({ block: "nearest" });
    menu.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const b = ev.target.closest(".ddi"); if (!b) return;
      sel.selectedIndex = +b.dataset.i;
      this._closeDD();
      sel.dispatchEvent(new Event("change", { bubbles: true }));
    });
    menu.addEventListener("keydown", (ev) => {
      const items = [...menu.querySelectorAll(".ddi")]; const i = items.indexOf(this.shadowRoot.activeElement);
      if (ev.key === "Escape") { this._closeDD(); sel.focus(); }
      else if (ev.key === "ArrowDown") { ev.preventDefault(); items[Math.min(items.length - 1, i + 1)]?.focus(); }
      else if (ev.key === "ArrowUp") { ev.preventDefault(); items[Math.max(0, i - 1)]?.focus(); }
    });
    (cur || menu.querySelector(".ddi"))?.focus({ preventScroll: true });
    this._ddOut = (ev) => { if (!ev.composedPath().includes(menu) && !ev.composedPath().includes(sel)) this._closeDD(); };
    setTimeout(() => { document.addEventListener("pointerdown", this._ddOut, true); window.addEventListener("scroll", this._ddOut, true); }, 0);
    this._dd = menu;
    this.style.zIndex = "10";
  }
  _closeDD() {
    if (this._dd) { this._dd.remove(); this._dd = null; this.style.zIndex = ""; }
    if (this._ddOut) { document.removeEventListener("pointerdown", this._ddOut, true); window.removeEventListener("scroll", this._ddOut, true); this._ddOut = null; }
  }
  _bind(m) {
    const R = this.shadowRoot;
    this._closeDD();
    R.querySelectorAll("select").forEach((sel) => {
      const open = (ev) => { ev.preventDefault(); ev.stopPropagation(); this._dd ? this._closeDD() : this._openDD(sel); };
      sel.addEventListener("mousedown", open);
      sel.addEventListener("touchstart", open, { passive: false });
      sel.addEventListener("click", (ev) => { ev.preventDefault(); ev.stopPropagation(); });
      sel.addEventListener("keydown", (ev) => { if (["Enter", " ", "ArrowDown"].includes(ev.key)) open(ev); });
    });
    R.querySelectorAll("[data-act]").forEach((el) => el.addEventListener("click", (ev) => { ev.stopPropagation(); this._action(el.dataset.act, el); }));
    // Große Karte: mit dem Finger verschieben, mit dem Mausrad zoomen
    R.querySelectorAll(".vmapwrap.big .vmapbox").forEach((box) => {
      box.addEventListener("wheel", (ev) => { ev.preventDefault(); this._action("vmz", { dataset: { d: ev.deltaY < 0 ? "0.5" : "-0.5" } }); }, { passive: false });
      box.addEventListener("pointerdown", (ev) => {
        if (ev.button > 0 || ev.target.closest("button,a")) return;
        const m = this._m, loc = m?.loc; if (!loc) return;
        if (!this._ui.mapNav) { const [x, y] = vpPx(loc.lat, loc.lon, 15); this._ui.mapNav = { z: 15, s: this._mapVs || 1.22, x, y }; this._sig = ""; this._update(true); }
        const x0 = ev.clientX, y0 = ev.clientY; let dx = 0, dy = 0;
        const R2 = this.shadowRoot || this, tl = R2.querySelector(".vmapwrap.nav .vtl"), ol = R2.querySelector(".vmapwrap.nav .vol"), N = this._ui.mapNav;
        const mv = (e) => { dx = e.clientX - x0; dy = e.clientY - y0; if (tl) tl.style.transform = `translate(${dx}px,${dy}px) scale(${N.s})`; if (ol) ol.style.transform = `translate(${dx}px,${dy}px)`; };
        const up = () => { window.removeEventListener("pointermove", mv); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); if (Math.abs(dx) + Math.abs(dy) < 3) return; this._ui.mapNav = { ...N, x: N.x - dx / N.s, y: N.y - dy / N.s }; this._sig = ""; this._update(true); };
        window.addEventListener("pointermove", mv); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
      });
    });
    R.querySelectorAll(".wbset").forEach((el) => { const C = wbConf(this._config); if (!C || !customElements.get("rondo-charge")) return; const rc = document.createElement("rondo-charge"); rc.config = C; rc.hass = this._hass; el.appendChild(rc); this._wbRc = rc; });
    R.querySelectorAll("[data-expand]").forEach((el) => el.addEventListener("click", () => {
      const t = el.dataset.expand; this._ui.expanded = { ...(this._ui.expanded || {}), [t]: !this._ui.expanded?.[t] };
      if (el.previousElementSibling?.classList.contains("list")) { this._fillList(); this._bindList(); } else { this._sig = ""; this._update(true); }
    }));
    R.querySelectorAll("[data-dishpack]").forEach((el) => el.addEventListener("click", () => {
      const a = el.dataset.dishpack;
      if (a === "load") DishPack.load(); else if (a === "no") { DishPack.setPref("no"); } else this._ui.dpLater = true;
      this._sig = ""; this._update(true);
    }));
    R.querySelectorAll("[data-tab]").forEach((el) => el.addEventListener("click", () => { this._ui.tab = el.dataset.tab; this._ui.search = ""; this._sig = ""; this._update(true); }));
    const q = R.querySelector("input.q");
    if (q) q.addEventListener("input", () => { this._ui.search = q.value; if (R.querySelector(".disp[data-cat]")) { this._ui.dispIdx = {}; this._fillDisp(); } else { this._fillList(); this._bindList(); } });
    if (R.querySelector(".tiles[data-cat]")) { this._fillList(); this._bindList(); }
    if (R.querySelector(".disp[data-cat]")) this._fillDisp();
    R.querySelectorAll("[data-pview]").forEach((b) => b.addEventListener("click", () => { const box = R.querySelector("[data-cat]"); if (box) this._setProgView(box.dataset.cat, b.dataset.pview); }));
    R.querySelectorAll("[data-pdel]").forEach((el) => el.addEventListener("click", (ev) => { ev.stopPropagation(); this._planDelete(+el.dataset.pdel); }));
    R.querySelectorAll("[data-plan]").forEach((el) => el.addEventListener("click", (ev) => {
      ev.stopPropagation();
      if (el.dataset.plan === "cancel") { this._plan = null; this._sig = ""; this._update(true); }
      else this._planSave();
    }));
    R.querySelector(".planin")?.addEventListener("change", (ev) => { if (this._plan) this._plan.when = ev.target.value; });
    R.querySelectorAll("[data-ctl]").forEach((el) => {
      if (el.classList.contains("bslider")) {
        const ctl = m.controls[el.dataset.ctl];
        const box = el.closest(".beanctl");
        const upd = () => {
          const i = +el.value, n = ctl.options.length, pct = n > 1 ? (i / (n - 1)) * 100 : 100;
          const sym = beanSym(ctl.options[i], i, n, 22);
          box.querySelector(".bfill").style.width = `${pct}%`;
          const th = box.querySelector(".bthumb"); th.style.left = `${pct}%`; th.innerHTML = sym;
          box.querySelector(".bcur").innerHTML = `${beanSym(ctl.options[i], i, n, 24)}<span class="bname">${esc((ctl.beanLabels || ctl.optionLabels || ctl.options)[i])}</span>`;
          box.querySelectorAll(".bean").forEach((b) => { const bi = +b.dataset.bi; b.classList.toggle("f", bi <= i); b.classList.toggle("sel", bi === i); });
        };
        el.addEventListener("input", upd);
        el.addEventListener("change", () => this._control(el));
        return;
      }
      if (el.classList.contains("rslider")) {
        const ctl = m.controls[el.dataset.ctl];
        const upd = () => {
          const o = ctl.options[+el.value]; const v = parseInt(o, 10);
          const box = el.parentElement; box.querySelector(".c").style.width = `${v}%`;
          const mv = box.parentElement.parentElement.querySelector(".mv"); if (mv) mv.textContent = `${v} : ${100 - v}`;
        };
        el.addEventListener("input", upd);
        el.addEventListener("change", () => this._control(el));
        return;
      }
      const ev = el.tagName === "SELECT" ? "change" : "click";
      el.addEventListener(ev, () => this._control(el));
    });
    R.querySelectorAll("[data-opt-i]").forEach((el) => el.addEventListener("click", () => {
      const o = m.options[+el.dataset.optI];
      if (m.demo) { o.on = !o.on; el.classList.toggle("on"); return; }
      this._call("homeassistant", o.on ? "turn_off" : "turn_on", { entity_id: o.entity });
    }));
    R.querySelectorAll("[data-svca]").forEach((el) => el.addEventListener("click", () => {
      const x = m.svcActions[+el.dataset.svca];
      const ent = this._config.entity || this._group()?.entities.find((e) => MAIN_DOMAINS.includes(e.eid.split(".")[0]))?.eid;
      this._call(x.svc[0], x.svc[1], { entity_id: ent, ...(x.data || {}) });
    }));
    R.querySelectorAll("[data-modebtn]").forEach((el) => el.addEventListener("click", () => {
      const b = m.modeButtons[+el.dataset.modebtn]; this._call("button", "press", { entity_id: b.entity });
    }));
    const toggleRoom = (raw) => {
      const id = isNaN(+raw) ? raw : +raw;
      const cur = new Set(this._ui.rooms || []); cur.has(id) ? cur.delete(id) : cur.add(id);
      this._ui.rooms = [...cur]; this._sig = ""; this._update(true);
    };
    R.querySelectorAll("[data-room]").forEach((el) => el.addEventListener("click", () => toggleRoom(el.dataset.room)));
    R.querySelectorAll("[data-maproom]").forEach((el) => el.addEventListener("click", (ev) => { ev.stopPropagation(); toggleRoom(el.dataset.maproom); }));
    R.querySelectorAll('[data-act="roomsclear"]').forEach((el) => el.addEventListener("click", () => { this._ui.rooms = []; this._sig = ""; this._update(true); }));
    this._layoutMap();
    this._fillGraph();
    R.querySelectorAll(".qs").forEach((q) => { q.addEventListener("click", (ev) => ev.stopPropagation()); q.addEventListener("keydown", (ev) => ev.stopPropagation()); });
    R.querySelectorAll("[data-qsvc]").forEach((el) => el.addEventListener("click", () => {
      const [d, sv] = el.dataset.qsvc.split(".");
      const ent = this._config.entity || this._group()?.entities.find((e) => MAIN_DOMAINS.includes(e.eid.split(".")[0]))?.eid;
      this._call(d, sv, { entity_id: ent });
    }));
    R.querySelectorAll("[data-idos-i]").forEach((el) => el.addEventListener("click", () => {
      const o = m.idos.switches[+el.dataset.idosI];
      if (m.demo) { o.on = !o.on; el.classList.toggle("on"); return; }
      this._call("homeassistant", o.on ? "turn_off" : "turn_on", { entity_id: o.entity });
    }));
    R.querySelectorAll("[data-more]").forEach((el) => {
      const ev = el.tagName === "SELECT" ? "change" : "click";
      el.addEventListener(ev, () => this._moreControl(el));
    });
    const det = R.querySelector("details");
    if (det) det.addEventListener("toggle", () => { this._ui.moreOpen = det.open; });
    const pill = R.querySelector('.pill[data-act="tap"]');
    if (pill) pill.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") this._action("tap"); });
  }
  _bindList() {
    this.shadowRoot.querySelectorAll(".tiles[data-cat] [data-prog]").forEach((el) => el.addEventListener("click", () => this._selectProgram(el.dataset.prog, el)));
  }
  _toast(msg) {
    const t = this.shadowRoot.querySelector(".toast");
    if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(this._tt); this._tt = setTimeout(() => t.classList.remove("show"), 1800);
  }
  _call(domain, service, data) {
    if (this._plan) { this._planRecord(domain, service, data); return Promise.resolve(); }
    if (this._m?.demo) { this._toast(I18N[this.lang].demo_note); return Promise.resolve(); }
    return this._hass.callService(domain, service, data).catch((e) => this._toast(e.message || String(e)));
  }
  _moreInfo(entityId) {
    this.dispatchEvent(new CustomEvent("hass-more-info", { detail: { entityId }, bubbles: true, composed: true }));
  }
  _navigate(path) {
    if (path.startsWith("#")) { window.location.hash = path; return; }
    history.pushState(null, "", path);
    window.dispatchEvent(new CustomEvent("location-changed", { detail: { replace: false } }));
  }
  async _playVideo(url) {
    let src = url;
    if (/^\/api\//.test(url) && this._hass?.callWS) {
      try { src = (await this._hass.callWS({ type: "auth/sign_path", path: url, expires: 3600 })).path; } catch (e) { /* ungesigned versuchen */ }
    }
    // Overlay direkt im Dokument, damit es Neuzeichnen der Karte übersteht
    const ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.85);display:flex;align-items:center;justify-content:center;padding:16px";
    ov.innerHTML = `<video src="${esc(src)}" controls autoplay playsinline loop style="max-width:100%;max-height:100%;border-radius:12px;background:#000"></video>
      <button aria-label="×" style="position:absolute;top:14px;right:14px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.15);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center">${ic("close", 18, 2)}</button>`;
    const close = () => { ov.remove(); document.removeEventListener("keydown", onKey); };
    const onKey = (ev) => { if (ev.key === "Escape") close(); };
    ov.addEventListener("click", (ev) => { if (ev.target === ov || ev.target.closest("button")) close(); });
    document.addEventListener("keydown", onKey);
    document.body.appendChild(ov);
  }
  /** Rondo-Stil? „look“: auto (Standard), rondo oder bubble. */
  _rondoMode() {
    const l = this._config?.look;
    if (l === "rondo") return true;
    if (l === "bubble") return false;
    if (!this.isConnected) return this._rondoLast ?? false;
    const v = hcRondoAround(this);
    if (v != null) this._rondoLast = v;
    return this._rondoLast ?? false;
  }
  _action(act, el) {
    const m = this._m; if (!m) return;
    if ((m.profile === "vehicle" || m.profile === "printer") && this._vpAction(act, el)) return;
    const a = m.actions;
    switch (act) {
      case "tap":
        if (this._config.navigation_path) this._navigate(this._config.navigation_path);
        else if (!m.demo) { const g = this._group(); const e = g?.entities.find((x) => isOpState(x)) || g?.entities[0]; if (e) this._moreInfo(e.eid); }
        break;
      case "cam": if (m.camera && !m.demo) this._moreInfo(m.camera); else this._toast(I18N[this.lang].demo_note); break;
      case "camrefresh":
        if (m.demo) { this._toast(I18N[this.lang].demo_note); break; }
        if (m.camRefresh) this._call("button", "press", { entity_id: m.camRefresh });
        else this._call("homeassistant", "update_entity", { entity_id: m.camera });
        this._toast("↻"); break;
      case "camhintx":
        try { localStorage.setItem(`hc-camhint-${m.key}`, "1"); } catch (e) { /* */ }
        this._sig = ""; this._update(true); break;
      case "camtoggle":
        if (m.demo) { this._toast(I18N[this.lang].demo_note); break; }
        if (m.camEnabled?.control) this._call("switch", m.camEnabled.on ? "turn_off" : "turn_on", { entity_id: m.camEnabled.entity }); break;
      case "tlstart": case "tlstop": case "tlbuild": case "tldl": {
        if (m.demo) { this._toast(I18N[this.lang].demo_note); break; }
        const tl = m.timelapse || {};
        const eid = { tlstart: tl.start, tlstop: tl.stop, tlbuild: tl.build, tldl: tl.download }[act];
        if (eid) { this._call("button", "press", { entity_id: eid }); this._toast("✓"); }
        // nach dem Stoppen das Video erstellen lassen, sobald die Aufnahme wirklich beendet ist
        if (act === "tlstop" && tl.build && tl.frames > 1) {
          (async () => {
            const end = Date.now() + 20000;
            while (Date.now() < end && tl.rec && this._hass?.states?.[tl.rec]?.state === "on") await new Promise((r) => setTimeout(r, 500));
            await this._call("button", "press", { entity_id: tl.build });
            this._toast(I18N[this.lang].tl_building);
          })();
        }
        break;
      }
      case "tlplay":
        if (m.demo || !m.timelapse?.url) { this._toast(I18N[this.lang].demo_note); break; }
        this._playVideo(m.timelapse.url); break;
      case "light":
        if (!m.light?.control) break;
        if (m.demo) { this._ui.demoLight = !this._ui.demoLight; this._toast(I18N[this.lang].demo_note); break; }
        this._call(m.light.domain === "light" ? "light" : "switch", "toggle", { entity_id: m.light.entity }); break;
      case "display": if (m.display) { if (m.demo) { this._toast(I18N[this.lang].demo_note); break; } this._call("homeassistant", "toggle", { entity_id: m.display.entity }); } break;
      case "power": {
        if (!m.power) break;
        const doIt = () => this._call(m.power.svcDomain || "switch", m.power.on ? "turn_off" : "turn_on", { entity_id: m.power.entity });
        // Läuft ein Programm, vor dem Ausschalten nachfragen (Klima/Luftbefeuchter/Lüfter: normales Ein/Aus, ohne Rückfrage)
        const busy = m.power.on && (m.running || ["run", "pause", "delayedstart"].includes(m.status)) && !["aircon", "humidifier", "purifier", "fan"].includes(m.type);
        if (!busy) { doIt(); break; }
        const T = I18N[this.lang];
        this._confirm(el, { icon: "power", title: T.offrun_title, text: T.offrun_text.replace("{p}", m.program?.label || T.program_generic), ok: T.offrun_ok, no: T.keep_running, danger: true })
          .then((yes) => { if (yes) doIt(); });
        break;
      }
      case "pause": if (a.pause) this._call("button", "press", { entity_id: a.pause }); else if (a.startPause) this._call("button", "press", { entity_id: a.startPause }); else this._toast(I18N[this.lang].demo_note); break;
      case "resume": if (a.resume) this._call("button", "press", { entity_id: a.resume }); else if (a.startPause) this._call("button", "press", { entity_id: a.startPause }); break;
      case "stop": {
        if (!a.stop) break;
        const doStop = () => this._call("button", "press", { entity_id: a.stop });
        const busy = m.running || ["run", "pause", "delayedstart"].includes(m.status);
        if (!busy) { doStop(); break; }
        const T = I18N[this.lang];
        this._confirm(el, { icon: "stop", title: T.stop_title, text: T.stop_text.replace("{p}", m.program?.label || T.program_generic), ok: T.stop_ok, no: T.keep_running, danger: true })
          .then((yes) => { if (yes) doStop(); });
        break;
      }
      case "start": this._start(); break;
      case "tab-dish": this._ui.tab = "dish"; this._sig = ""; this._update(true); break;
      case "rooms": {
        if (!m.roomSvc || !this._ui.rooms?.length) break;
        const ent = this._config.entity || this._group()?.entities.find((e) => e.eid.startsWith("vacuum."))?.eid;
        const [d, sv, key] = m.roomSvc;
        if (d === "mqtt") this._call("mqtt", "publish", { topic: key, payload: JSON.stringify({ segment_ids: this._ui.rooms.map(String), iterations: 1, customOrder: true }) });
        else if (d === "vacuum" && sv === "send_command") this._call("vacuum", "send_command", { entity_id: ent, command: "app_segment_clean", params: this._ui.rooms });
        else this._call(d, sv, { entity_id: ent, [key]: this._ui.rooms });
        this._ui.rooms = []; this._sig = ""; this._update(true); break;
      }
      default: break;
    }
  }
  // Allgemeine Rückfrage im Kartenstil (Ja/Nein); bleibt in der Karte, funktioniert in der großen und der kompakten Ansicht
  _confirm(anchor, o) {
    const T = I18N[this.lang];
    this._closeDD?.();
    this.shadowRoot.querySelector(".confirm")?.remove();
    return new Promise((resolve) => {
      const box = document.createElement("div");
      box.className = "confirm"; box.setAttribute("role", "alertdialog");
      box.innerHTML = `<div class="row" style="gap:10px;align-items:flex-start">${ic(o.icon || "power", 20, 2)}<div><div class="ct">${esc(o.title)}</div><div class="lbl">${esc(o.text || "")}</div></div></div>
        <div class="grid2s"><button class="sub" data-c="0">${esc(o.no || T.cancel)}</button><button class="sub ${o.danger ? "danger" : "on"}" data-c="1">${ic(o.icon || "power", 16, 2)}${esc(o.ok)}</button></div>`;
      this.shadowRoot.appendChild(box);
      const host = this.getBoundingClientRect();
      const r = (anchor && anchor.isConnected ? anchor : this).getBoundingClientRect();
      const w = Math.min(host.width - 16, 340);
      box.style.width = `${w}px`;
      box.style.left = `${Math.max(8, Math.min(host.width - w - 8, r.left - host.left + r.width / 2 - w / 2))}px`;
      const h = box.offsetHeight;
      const below = r.bottom - host.top + 8;
      box.style.top = `${r.bottom + h + 12 > window.innerHeight && r.top - h - 8 > 0 ? r.top - host.top - h - 8 : below}px`;
      this.style.zIndex = "10";
      const done = (v) => { box.remove(); this.style.zIndex = ""; document.removeEventListener("pointerdown", out, true); resolve(v); };
      const out = (ev) => { if (!ev.composedPath().includes(box)) done(false); };
      box.addEventListener("click", (ev) => { ev.stopPropagation(); const b = ev.target.closest("[data-c]"); if (b) done(b.dataset.c === "1"); });
      box.querySelector('[data-c="0"]').focus({ preventScroll: true });
      box.addEventListener("keydown", (ev) => { if (ev.key === "Escape") done(false); });
      setTimeout(() => document.addEventListener("pointerdown", out, true), 0);
    });
  }
  // Gerät einschalten und warten, bis es bereit ist (Home Connect lehnt sonst Programmwahl/Start ab)
  // Rückfrage im Kartenstil: "Gerät ist aus – einschalten?"
  _confirmOn(anchor) {
    const T = I18N[this.lang];
    this._closeDD();
    this.shadowRoot.querySelector(".confirm")?.remove();
    const canPlan = this._config.layout !== "compact" && this._config.schedule !== false;
    return new Promise((resolve) => {
      const box = document.createElement("div");
      box.className = "confirm"; box.setAttribute("role", "alertdialog");
      box.innerHTML = `<div class="row" style="gap:10px;align-items:flex-start">${ic("power", 20, 2)}<div><div class="ct">${esc(T.off_title)}</div><div class="lbl">${esc(T.off_text)}</div></div></div>
        <div class="${canPlan ? "grid3s" : "grid2s"}"><button class="sub" data-c="0">${esc(T.cancel)}</button>${canPlan ? `<button class="sub" data-c="2">${ic("clock", 16, 2)}${esc(T.plan)}</button>` : ""}<button class="sub on" data-c="1">${ic("power", 16, 2)}${esc(T.switch_on)}</button></div>`;
      this.shadowRoot.appendChild(box);
      const host = this.getBoundingClientRect();
      const r = (anchor && anchor.isConnected ? anchor : this).getBoundingClientRect();
      const w = Math.min(host.width - 16, 340);
      box.style.width = `${w}px`;
      box.style.left = `${Math.max(8, Math.min(host.width - w - 8, r.left - host.left + r.width / 2 - w / 2))}px`;
      const h = box.offsetHeight;
      const below = r.bottom - host.top + 8;
      box.style.top = `${r.bottom + h + 12 > window.innerHeight && r.top - h - 8 > 0 ? r.top - host.top - h - 8 : below}px`;
      this.style.zIndex = "10";
      const done = (v) => { box.remove(); this.style.zIndex = ""; document.removeEventListener("pointerdown", out, true); resolve(v); };
      const out = (ev) => { if (!ev.composedPath().includes(box)) done(false); };
      box.addEventListener("click", (ev) => { ev.stopPropagation(); const b = ev.target.closest("[data-c]"); if (b) done(b.dataset.c === "1" ? true : b.dataset.c === "2" ? "plan" : false); });
      box.querySelector('[data-c="1"]').focus({ preventScroll: true });
      box.addEventListener("keydown", (ev) => { if (ev.key === "Escape") done(false); });
      setTimeout(() => document.addEventListener("pointerdown", out, true), 0);
    });
  }

  // ---------- Planen: Auswahl aufzeichnen und als Kalendertermin speichern ----------
  _planHass(real) {
    const g = this._group();
    const states = { ...real.states };
    if (g) for (const e of g.entities) {
      const st = real.states[e.eid]; if (!st) continue;
      const ov = this._plan.over[e.eid];
      let v = ov;
      if (v == null && ["unavailable", "unknown"].includes(st.state)) {
        if (e.domain === "number") v = String(st.attributes.min ?? 0);
        else if (e.domain === "switch") v = "off";
        else if (e.domain === "select" && !/program|programm/.test(e.eid)) v = (st.attributes.options || [])[0];
      }
      if (this._plan.power && e.eid === this._plan.power) v = "on";
      if (v != null) states[e.eid] = { ...st, state: String(v) };
    }
    const h = Object.create(real); h.states = states; return h;
  }
  _planCal() {
    const c = this._config.schedule_calendar;
    if (c && this._hass.states[c]) return c;
    const ids = registryIds(this._hass, "calendar.");
    return ids.find((id) => /haushalt/.test(id)) || ids.find((id) => /home_connect|planung|schedul/.test(id)) || null;
  }
  _enterPlan() {
    const m = this._m;
    const d = new Date(Date.now() + 60 * 60000); d.setMinutes(0, 0, 0);
    const pad = (n) => String(n).padStart(2, "0");
    const when = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:00`;
    this._plan = { calls: [], over: {}, when, power: m?.power?.entity || null, steps: [] };
    if (m?.power) this._plan.calls.push({ domain: m.power.svcDomain || "switch", service: "turn_on", data: { entity_id: m.power.entity }, wait: 20 });
    this._sig = ""; this._update(true);
  }
  _planRecord(domain, service, data) {
    const P = this._plan;
    if (["update_entity"].includes(service) || domain === "camera") return;
    const eid = data?.entity_id;
    P.calls.push({ domain, service, data });
    if (service === "select_option") P.over[eid] = data.option;
    else if (service === "set_value") P.over[eid] = String(data.value);
    else if (service === "turn_on" || service === "turn_off") P.over[eid] = service === "turn_on" ? "on" : "off";
    else if (service === "toggle") { const cur = P.over[eid] ?? this._hass.states[eid]?.state; P.over[eid] = cur === "on" ? "off" : "on"; }
    if (service === "press") P.started = true;
    this._sig = ""; setTimeout(() => this._update(true), 0);
  }
  _planSteps() {
    const P = this._plan, T = I18N[this.lang];
    const seen = new Map();
    for (const c of P.calls.slice(P.power ? 1 : 0)) {
      const eid = c.data?.entity_id; if (!eid) continue;
      const st = this._hass.states[eid];
      const name = (st?.attributes?.friendly_name || eid).replace(/^(Bosch|Siemens|Neff|Gaggenau)\s+\S+\s*/i, "");
      let val = c.data.option ?? c.data.value ?? (c.service === "press" ? "▶" : c.service.replace("turn_", ""));
      if (c.data.option) val = programLabel({}, c.data.option, this.lang, { favNames: {} }) || c.data.option;
      seen.set(eid, `${name}: ${val}`);
    }
    return [...seen.values()];
  }

  _planKey() { const c = this._config; return String(c.device || c.ha_device || c.entity || c.name || ""); }
  _fmtPlan(iso, short) {
    const d = new Date(iso); if (isNaN(d)) return "";
    const T = I18N[this.lang], pad = (n) => String(n).padStart(2, "0");
    const today = new Date(); const tom = new Date(Date.now() + 86400000);
    const same = (a, b) => a.toDateString() === b.toDateString();
    const day = same(d, today) ? (this.lang === "de" ? "heute" : "today") : same(d, tom) ? (this.lang === "de" ? "morgen" : "tomorrow") : `${T.days_short[d.getDay()]}${short ? "" : ` ${pad(d.getDate())}.${pad(d.getMonth() + 1)}.`}`;
    return `${day} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
  }
  async _loadPlans(force) {
    if (!this._hass || (!force && this._plansBusy)) return;
    this._plansAt = Date.now(); this._plansBusy = true;
    try {
      const cals = registryIds(this._hass, "calendar.").filter((id) => /haushalt|home_connect|planung|schedul/.test(id));
      const c = this._config.schedule_calendar; if (c && !cals.includes(c)) cals.unshift(c);
      const start = new Date().toISOString(), end = new Date(Date.now() + 30 * 86400000).toISOString();
      const key = this._planKey(), name = this._config.name || this._m?.name;
      const out = [];
      for (const cal of cals) {
        let evs = [];
        try { evs = await this._hass.callApi("GET", `calendars/${cal}?start=${encodeURIComponent(start)}&end=${encodeURIComponent(end)}`); } catch (e) { continue; }
        for (const ev of evs || []) {
          const desc = ev.description || ""; const i = desc.indexOf("HC-PLAN:"); if (i < 0) continue;
          let pl = null; try { pl = JSON.parse(desc.slice(i + 8)); } catch (e) { continue; }
          if (pl.key ? pl.key !== key : pl.device !== name) continue;
          out.push({ cal, uid: ev.uid, rid: ev.recurrence_id, start: ev.start?.dateTime || ev.start?.date, summary: ev.summary, steps: desc.slice(0, i).trim().split("\n").filter((l) => l && !/^Start/.test(l)) });
        }
      }
      out.sort((a, b) => new Date(a.start) - new Date(b.start));
      const sig = JSON.stringify(out);
      if (sig !== this._plansSig) { this._plansSig = sig; this._plans = out; this._sig = ""; this._update(true); }
    } finally { this._plansBusy = false; }
  }
  async _planDelete(i) {
    const p = this._plans?.[i]; if (!p) return;
    try {
      await this._hass.callWS({ type: "calendar/event/delete", entity_id: p.cal, uid: p.uid, ...(p.rid ? { recurrence_id: p.rid } : {}) });
      this._toast(I18N[this.lang].plan_deleted);
    } catch (e) { this._toast(e.message || String(e)); }
    this._loadPlans(true);
  }
  _m_planned(m, T) {
    const ps = this._plans || [];
    if (!ps.length) return "";
    return `<div class="box plannext">${ps.slice(0, 3).map((p, i) => `<div class="row" style="gap:10px">${ic("clock", 20, 2)}<div class="sp"><div class="lbl">${esc(T.planned)}</div><div class="mid">${esc(this._fmtPlan(p.start))}</div><div class="lbl">${esc((p.steps.length ? p.steps : [p.summary]).join(" · "))}</div></div><button class="sub" data-pdel="${i}" aria-label="${esc(T.plan_del)}" title="${esc(T.plan_del)}">${gl("trash", 18, 2)}</button></div>`).join("")}</div>`;
  }
  _m_plan(m, T) {
    if (!this._plan) return "";
    const steps = this._planSteps();
    return `<div class="box planbox"><div class="row" style="gap:10px">${ic("clock", 20, 2)}<div class="sp"><div class="ct">${esc(T.plan_title)}</div><div class="lbl">${esc(T.plan_text)}</div></div></div>
      <label class="planwhen"><span class="lbl">${esc(T.plan_when)}</span><input type="datetime-local" class="planin" value="${esc(this._plan.when)}"></label>
      <div class="lbl">${esc(T.plan_steps)}: ${steps.length ? steps.map(esc).join(" · ") : esc(T.plan_none)}</div>
      <div class="grid2s"><button class="sub" data-plan="cancel">${esc(T.cancel)}</button><button class="sub on" data-plan="save" ${steps.length || m.program ? "" : "disabled"}>${ic("clock", 16, 2)}${esc(T.plan_save)}</button></div></div>`;
  }
  async _planSave() {
    const P = this._plan, T = I18N[this.lang], m = this._m;
    const cal = this._planCal();
    if (!cal) { this._toast(T.plan_nocal); return; }
    if (!P.started && m) {
      const a = m.actions || {};
      const btn = a.start || a.startPause || a.startOff;
      if (btn) P.calls.push({ domain: "button", service: "press", data: { entity_id: btn } });
      else if (m.activeSelect && m.program) {
        const opt = (this._hass.states[m.activeSelect]?.attributes?.options || []).find((o) => canon(o) === m.program.canon);
        if (opt) P.calls.push({ domain: "select", service: "select_option", data: { entity_id: m.activeSelect, option: opt } });
      }
    }
    const start = new Date(P.when);
    if (isNaN(start)) return;
    const durS = (m?.controls?.duration && parseFloat(m.controls.duration.value)) || 0;
    const unit = m?.controls?.duration?.unit;
    const durMin = Math.max(15, Math.round(unit === "min" ? durS : unit === "h" ? durS * 60 : durS / 60) || 30);
    const end = new Date(start.getTime() + durMin * 60000);
    const pad = (n) => String(n).padStart(2, "0");
    const fmt = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:00`;
    const name = this._config.name || m?.name || "Gerät";
    const prog = m?.program?.label ? m.program.label.split(" · ")[0] : "";
    const payload = { v: 1, key: this._planKey(), device: name, calls: P.calls };
    const desc = `${this._planSteps().join("\n")}\n\nHC-PLAN:${JSON.stringify(payload)}`;
    try {
      await this._hass.callService("calendar", "create_event", { entity_id: cal, summary: `${name}${prog ? ": " + prog : ""}`, description: desc, start_date_time: fmt(start), end_date_time: fmt(end) });
      this._toast(T.plan_saved.replace("{t}", `${pad(start.getDate())}.${pad(start.getMonth() + 1)}. ${pad(start.getHours())}:${pad(start.getMinutes())}`));
      this._plan = null; this._sig = ""; this._update(true);
      setTimeout(() => this._loadPlans(true), 1500);
    } catch (e) { this._toast(e.message || String(e)); }
  }
  async _ensureOn(anchor) {
    const m = this._m;
    const offish = (x) => ["off", "inactive", "standby"].includes(x?.status) || (x?.power && !x.power.on);
    if (this._plan) return true;
    if (!m || m.demo || !m.power || !offish(m)) return true;
    const T = I18N[this.lang];
    const ans = await this._confirmOn(anchor);
    if (ans === "plan") { this._enterPlan(); return true; }
    if (!ans) return false;
    this._toast(T.switching_on);
    await this._call(m.power.svcDomain || "switch", "turn_on", { entity_id: m.power.entity });
    for (let i = 0; i < 50; i++) {
      await new Promise((r) => setTimeout(r, 500));
      let nm = null; try { nm = this._model(); } catch (e) { /* */ }
      if (nm && !offish(nm) && nm.status !== "offline") { this._m = nm; await new Promise((r) => setTimeout(r, 1200)); this._m = this._model() || nm; return true; }
    }
    this._toast(T.not_ready);
    return false;
  }
  async _start() {
    if (this._m?.demo) { this._toast(I18N[this.lang].demo_note); return; }
    if (!(await this._ensureOn(this.shadowRoot.querySelector('[data-act="start"]')))) return;
    const m = this._m;
    const pre = this._cheapPre(m);
    if (pre) {
      const c = m.controls.startIn;
      return Promise.resolve(this._call("number", "set_value", { entity_id: c.entity, value: pre.value }))
        .then(() => new Promise((r) => setTimeout(r, 800))).then(() => { this._ui.startPicked = false; return this._startNow(); });
    }
    return this._startNow();
  }
  async _startNow() {
    const m = this._m;
    if (!m.actions.start && !m.actions.startPause && m.actions.startOff) {
      // lokale Integration: Auswahl ggf. erneut setzen und Start drücken, sobald beides verfügbar ist
      const sel = m.program && m.programSelects.find((s) => s.options.some((o) => canon(o) === m.program.canon) && (s.flaky || this._hass.entities?.[s.entity]?.platform === this._hass.entities?.[m.actions.startOff]?.platform));
      if (sel) {
        const opt = sel.options.find((o) => canon(o) === m.program.canon);
        if (await this._waitAvail(sel.entity, 20000)) {
          const cur = this._hass.states[sel.entity]?.state;
          if (cur !== opt) { await this._call("select", "select_option", { entity_id: sel.entity, option: opt }); await new Promise((r) => setTimeout(r, 400)); }
        }
      }
      if (await this._waitAvail(m.actions.startOff, 20000)) return this._call("button", "press", { entity_id: m.actions.startOff });
      if (!m.activeSelect) { this._toast(I18N[this.lang].unavailable); return null; }
    }
    if (m.actions.start) return this._call("button", "press", { entity_id: m.actions.start });
    if (m.actions.startPause) return this._call("button", "press", { entity_id: m.actions.startPause });
    if (m.activeSelect && m.program) {
      const st = this._hass.states[m.activeSelect];
      const opt = (st?.attributes?.options || []).find((o) => canon(o) === m.program.canon);
      if (opt) return this._call("select", "select_option", { entity_id: m.activeSelect, option: opt });
    }
    return null;
  }
  async _selectProgram(c, el) {
    if (this._m.demo) { this._ui.demoSel = { ...this._ui.demoSel, prog: c }; this._sig = ""; this._update(true); return; }
    if (!(await this._ensureOn(el))) return;
    const m = this._m;
    const T = I18N[this.lang];
    // erst verfügbare Listen, dann kurzzeitig nicht verfügbare (warten, bis sie wieder da sind)
    const order = [...m.programSelects].sort((a, b) => (a.flaky ? 1 : 0) - (b.flaky ? 1 : 0));
    for (const s of order) {
      const opt = s.options.find((o) => canon(o) === c);
      if (!opt) continue;
      if (!(await this._waitAvail(s.entity, 20000))) continue;
      _selMem.set(this._m.key, { raw: opt, t: Date.now(), byCard: true });
      await this._call("select", "select_option", { entity_id: s.entity, option: opt });
      this._sig = ""; this._update(true); this._toast("✓"); return;
    }
    this._toast(T.unavailable);
  }
  // wartet, bis eine Entität verfügbar ist (lokale Integrationen schwanken oft im Sekundentakt)
  async _waitAvail(eid, ms) {
    const ok = () => { const st = this._hass?.states?.[eid]; return st && st.state !== "unavailable"; };
    if (ok()) return true;
    this._toast(I18N[this.lang].waiting_dev);
    const end = Date.now() + ms;
    while (Date.now() < end) { await new Promise((r) => setTimeout(r, 300)); if (ok()) return true; }
    return false;
  }
  _cheapPre(m) {
    const c = m?.controls?.startIn; const ch = c?.cheap;
    if (!ch || !(ch.h > 0) || m.running || this._ui.startPicked || this._config.cheapest_default === false) return null;
    if ((parseFloat(c.value) || 0) !== 0) return null;
    return ch;
  }
  _control(el) {
    const m = this._m;
    const k = el.dataset.ctl;
    if (k === "startIn" && !this._ui.startPicked) { this._ui.startPicked = true; this._sig = ""; setTimeout(() => this._update(true), 0); }
    const ctl = m.controls[k];
    if (!ctl) return;
    let value;
    if (el.dataset.kind === "toggle") {
      if (m.demo) { ctl.value = ctl.value === "on" ? "off" : "on"; el.classList.toggle("on"); return; }
      return this._call("homeassistant", ctl.value === "on" ? "turn_off" : "turn_on", { entity_id: ctl.entity });
    }
    if (el.tagName === "SELECT") value = el.value;
    else if (el.classList.contains("rslider") || el.classList.contains("bslider")) value = ctl.options[+el.value];
    else if (el.dataset.opt != null) value = el.dataset.opt;
    else if (el.dataset.cycle != null) {
      const i = ctl.options.indexOf(ctl.value);
      const ni = Math.max(0, Math.min(ctl.options.length - 1, (i < 0 ? 0 : i) + parseInt(el.dataset.cycle, 10)));
      value = ctl.options[ni];
    } else if (el.dataset.num != null) value = parseFloat(el.dataset.num);
    else if (el.dataset.step != null) {
      const step = parseFloat(ctl.step) || 1;
      let big = step;
      if (ctl.device_class === "duration" && step < 60) big = ctl.unit === "s" ? 300 : step;
      if ((ctl.unit === "°C" || ctl.unit === "°F") && step < 5 && k === "setpoint" && !ctl.fine) big = 5;
      const cur = parseFloat(this._pending?.[k] ?? ctl.value) || 0;
      value = Math.max(ctl.min ?? -Infinity, Math.min(ctl.max ?? Infinity, cur + big * parseInt(el.dataset.step, 10)));
      this._pending = { ...(this._pending || {}), [k]: value };
      const sv = el.parentElement.querySelector(".stepval");
      if (sv) sv.textContent = this._fmtNum(ctl, value);
      clearTimeout(this._stepT);
      this._stepT = setTimeout(() => {
        const v = this._pending[k]; this._pending = {};
        if (m.demo) { this._ui.demoSel = { ...this._ui.demoSel, [k]: v }; this._sig = ""; this._update(true); return; }
        if (ctl.svc) this._call(ctl.svc[0], ctl.svc[1], { entity_id: ctl.entity, [ctl.svcKey]: v });
        else this._call("number", "set_value", { entity_id: ctl.entity, value: v });
      }, 700);
      return;
    }
    if (m.demo) { this._ui.demoSel = { ...this._ui.demoSel, [k]: value }; this._sig = ""; this._update(true); return; }
    if (ctl.svc) this._call(ctl.svc[0], ctl.svc[1], { entity_id: ctl.entity, [ctl.svcKey]: ctl.map && value in ctl.map ? ctl.map[value] : value });
    else if (ctl.domain === "number" || el.dataset.num != null) this._call("number", "set_value", { entity_id: ctl.entity, value });
    else this._call("select", "select_option", { entity_id: ctl.entity, option: value });
  }
  _moreControl(el) {
    const e = this._m.more[+el.dataset.more];
    if (!e) return;
    if (e.domain === "switch") return this._call("switch", e.st.state === "on" ? "turn_off" : "turn_on", { entity_id: e.entity });
    if (e.domain === "button") return this._call("button", "press", { entity_id: e.entity });
    if (e.domain === "select") return this._call("select", "select_option", { entity_id: e.entity, option: el.value });
    if (e.domain === "number") {
      const a = e.st.attributes;
      const step = parseFloat(a.step) || 1;
      const v = Math.max(a.min ?? -Infinity, Math.min(a.max ?? Infinity, (parseFloat(e.st.state) || 0) + step * parseInt(el.dataset.step, 10)));
      return this._call("number", "set_value", { entity_id: e.entity, value: v });
    }
    return null;
  }
}

/* ------------------------------------------------------------------ */
/* Editor                                                              */
/* ------------------------------------------------------------------ */
class HomeConnectCardEditor extends HTMLElement {
  setConfig(config) { this._config = { ...config }; this._render(); }
  set hass(hass) { const first = !this._hass; this._hass = hass; if (first) this._render(); else if (this._form) this._form.hass = hass; }
  get lang() { return (this._hass?.language || "de").startsWith("de") ? "de" : "en"; }
  _render() {
    if (!this._hass || !this._config) return;
    const T = I18N[this.lang];
    const groups = discover(this._hass);
    const devOpts = [{ value: "", label: T.none }, ...groups.map((g) => ({ value: g.key, label: `${g.name} (${T[`t_${g.type}`] || g.type}) · ${g.platforms.length} ${this.lang === "de" ? "Quelle(n)" : "source(s)"}` }))];
    const demoOpts = [{ value: "", label: T.none }, ...DEMO_TYPES.map((t) => ({ value: t, label: T[`t_${t}`] }))];
    const schema = [
      { name: "device", selector: { select: { mode: "dropdown", options: devOpts } } },
      { name: "entity", selector: { entity: { domain: ["vacuum", "lawn_mower", "climate", "humidifier", "fan"] } } },
      { name: "ha_device", selector: { device: {} } },
      { name: "demo", selector: { select: { mode: "dropdown", options: demoOpts } } },
      { name: "layout", selector: { select: { mode: "dropdown", options: [{ value: "full", label: T.l_full }, { value: "compact", label: T.l_compact }] } } },
      { name: "compact_progress", selector: { select: { mode: "dropdown", options: [{ value: "fill", label: T.cp_fill }, { value: "bar", label: T.cp_bar }, { value: "both", label: T.cp_both }, { value: "none", label: T.cp_none }] } } },
      { name: "name", selector: { text: {} } },
      { name: "navigation_path", selector: { text: {} } },
      { name: "color", selector: { color_rgb: {} } },
      HA_DESIGN.field(this.lang),
      { name: "device_type", selector: { select: { mode: "dropdown", options: [{ value: "", label: T.auto }, ...Object.keys(TYPE_META).filter((t) => t !== "generic").map((t) => ({ value: t, label: T[`t_${t}`] || t }))] } } },
      { name: "price_entity", selector: { entity: { domain: "sensor" } } },
      { name: "power_entity", selector: { entity: { domain: "sensor", device_class: "power" } } },
      { name: "energy_entity", selector: { entity: { domain: "sensor", device_class: "energy" } } },
      { name: "program_view", selector: { select: { mode: "dropdown", options: [{ value: "icons", label: T.pv_icons }, { value: "images", label: T.pv_images }, { value: "photos", label: T.pv_photos }, { value: "display", label: T.pv_display }] } } },
      { name: "image_source", selector: { select: { mode: "dropdown", options: [{ value: "drawn", label: T.src_drawn }, { value: "photo", label: T.src_photo }, { value: "custom", label: T.src_custom }] } } },
      { name: "program_image_path", selector: { text: {} } },
      { name: "dish_photos", selector: { boolean: {} } },
      { name: "sub_buttons", selector: { boolean: {} } },
      { name: "cheapest_default", selector: { boolean: {} } },
      { name: "valetudo_topic", selector: { text: {} } },
      { name: "schedule_calendar", selector: { entity: { domain: "calendar" } } },
      { name: "camera_max_age", selector: { number: { min: 1, max: 1440, mode: "box", unit_of_measurement: "min" } } },
      { name: "camera_hint", selector: { select: { mode: "dropdown", options: [{ value: "auto", label: T.ch_auto }, { value: "show", label: T.ch_show }, { value: "hide", label: T.ch_hide }] } } },
      { name: "hide", selector: { select: { multiple: true, mode: "list", options: MODULES.map((m) => ({ value: m, label: T[`m_${m}`] || m })) } } },
      { name: "extra_entities", selector: { entity: { multiple: true } } },
      { name: "extra_devices", selector: { device: { multiple: true } } },
      { name: "look", selector: { select: { mode: "dropdown", options: ["auto", "rondo", "bubble"].map((v) => ({ value: v, label: T[`lk_${v}`] })) } } },
      { name: "hybrid_fill", selector: { select: { mode: "dropdown", options: ["icons", "split", "stack", "sides", "bar", "range"].map((v) => ({ value: v, label: T[`hf_${v}`] })) } } },
      { name: "tank_size", selector: { number: { min: 0, max: 200, step: 1, mode: "box", unit_of_measurement: "l" } } },
      { name: "picture", selector: { text: {} } },
      { name: "map_style", selector: { select: { mode: "dropdown", options: [1, 2, 3, 4, 5, 6].map((v) => ({ value: String(v), label: T[`mst_${v}`] })) } } },
      { name: "wallbox", type: "expandable", flatten: true, title: T.e_wb, schema: [
        ["charge_start", ["script", "button", "input_button", "switch"]], ["charge_stop", ["script", "button", "input_button", "switch"]],
        ["charge_plug", ["binary_sensor", "sensor"]], ["charge_running", ["binary_sensor", "sensor", "switch"]],
        ["charge_cheap", ["script", "button", "input_button", "switch", "input_boolean"]], ["charge_planned", ["binary_sensor", "input_boolean", "switch"]], ["charge_plan", ["input_datetime", "sensor", "datetime"]],
      ].map(([n, d]) => ({ name: n, selector: { entity: { domain: d } } })) },
      { name: "entities", type: "expandable", title: T.e_roles, schema: [
        ["camera", "camera"], ["battery", "sensor"], ["error", "sensor"], ["op", "sensor"], ["remaining", "sensor"], ["progress", "sensor"],
        ["selectedProg", "select"], ["power", "switch"], ["light", "light"], ["cavity", "sensor"], ["setpoint", "number"], ["duration", "number"],
        ["startIn", "number"], ["start", "button"], ["pause", "button"], ["stop", "button"], ["waterTank", "sensor"], ["display", ["light", "switch"]],
      ].map(([n, d]) => ({ name: n, selector: { entity: { domain: d } } })) },
    ];
    const roleL = this.lang === "de"
      ? { camera: "Kamera / Karte", battery: "Akku", error: "Fehler", op: "Betriebszustand", remaining: "Restzeit", progress: "Fortschritt", selectedProg: "Programmauswahl", power: "Ein/Aus", light: "Licht", cavity: "Ist-Temperatur", setpoint: "Soll-Temperatur", duration: "Dauer", startIn: "Startverzögerung", start: "Start-Taste", pause: "Pause-Taste", stop: "Stopp-Taste", waterTank: "Wassertank", display: "Display / Anzeige (Klima)" }
      : { camera: "Camera / map", battery: "Battery", error: "Error", op: "Operation state", remaining: "Remaining time", progress: "Progress", selectedProg: "Program select", power: "Power", light: "Light", cavity: "Current temperature", setpoint: "Target temperature", duration: "Duration", startIn: "Start delay", start: "Start button", pause: "Pause button", stop: "Stop button", waterTank: "Water tank", display: "Display (air conditioner)" };
    const labels = { ...roleL, design: HA_DESIGN.NAMES[this.lang].label, entity: T.e_entity, ha_device: T.e_hadevice, extra_entities: T.e_extra, extra_devices: T.e_xdev, look: T.e_look, hybrid_fill: T.e_hfill, tank_size: T.e_tank, map_style: T.e_mapstyle, charge_start: T.e_wb_start, charge_stop: T.e_wb_stop, charge_plug: T.e_wb_plug, charge_running: T.e_wb_run, charge_cheap: T.e_wb_cheap, charge_planned: T.e_wb_planned, charge_plan: T.e_wb_plan, picture: T.e_picture, entities: T.e_roles, device: T.e_device, demo: T.e_demo, layout: T.e_layout, compact_progress: T.e_cprog, name: T.e_name, navigation_path: T.e_nav, color: T.e_color, hide: T.e_hide, device_type: T.e_type, price_entity: T.e_price, power_entity: T.e_power, energy_entity: T.e_energy, program_view: T.e_pview, image_source: T.e_isrc, program_image_path: T.e_pimg, dish_photos: T.e_dishph, sub_buttons: T.e_subbtn, cheapest_default: T.e_cheapdef, valetudo_topic: T.e_valtopic, camera_max_age: T.e_camage, camera_hint: T.e_camhint, schedule_calendar: T.e_schedcal };
    if (!this._form) {
      this._form = document.createElement("ha-form");
      this._form.computeLabel = (s) => labels[s.name] || s.name;
      this._form.addEventListener("value-changed", (ev) => {
        const v = { ...ev.detail.value };
        Object.keys(v).forEach((k) => { if (v[k] === "" || v[k] == null || (Array.isArray(v[k]) && !v[k].length)) delete v[k]; });
        // Nur eine Quelle gleichzeitig: die zuletzt geänderte gewinnt
        const srcKeys = ["device", "entity", "ha_device", "demo"];
        const changed = srcKeys.find((k) => v[k] && v[k] !== this._config[k]);
        if (changed) srcKeys.forEach((k) => { if (k !== changed) delete v[k]; });
        if (v.entities) { Object.keys(v.entities).forEach((k) => { if (!v.entities[k]) delete v.entities[k]; }); if (!Object.keys(v.entities).length) delete v.entities; }
        this._config = { type: this._config.type, ...v };
        this.dispatchEvent(new CustomEvent("config-changed", { detail: { config: this._config }, bubbles: true, composed: true }));
      });
      this.appendChild(this._form);
    }
    this._form.hass = this._hass;
    this._form.schema = schema;
    this._form.data = { layout: "full", design: "auto", cheapest_default: true, sub_buttons: true, ...this._config };
  }
}


// =====================================================================
//  hc-style-card: Stil-Umschalter für das ganze Dashboard
//  (Bubble-Module Frosted Glass / Liquid Glass 2 / Window Glow, Transparenz, Blur, Hintergrund)
// =====================================================================

// ---------- Glas-Stile wie die Bubble-Card-Module (Frosted Glass / Liquid Glass 2) ----------
// Liquid Glass: gleiche SVG-Verschiebungskarte wie das Bubble-Modul "liquid_glass_2" (ken-hacs-2025)
function hcLiquidFilter({ height, width, radius, depth, strength, chromaticAberration }) {
  window.bubbleCardFilterCache = window.bubbleCardFilterCache || {};
  const cache = window.bubbleCardFilterCache;
  const key = `${width}-${height}-${radius}-${depth}-${strength}-${chromaticAberration}`;
  if (cache[key]) return cache[key];
  const map = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg height="${height}" width="${width}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg"><style>.mix { mix-blend-mode: screen; }</style><defs><linearGradient id="Y" x1="0" x2="0" y1="${Math.ceil((radius / height) * 15)}%" y2="${Math.floor(100 - (radius / height) * 15)}%"><stop offset="0%" stop-color="#0F0" /><stop offset="100%" stop-color="#000" /></linearGradient><linearGradient id="X" x1="${Math.ceil((radius / width) * 15)}%" x2="${Math.floor(100 - (radius / width) * 15)}%" y1="0" y2="0"><stop offset="0%" stop-color="#F00" /><stop offset="100%" stop-color="#000" /></linearGradient></defs><rect x="0" y="0" height="${height}" width="${width}" fill="#808080" /><g filter="blur(2px)"><rect x="0" y="0" height="${height}" width="${width}" fill="#000080" /><rect x="0" y="0" height="${height}" width="${width}" fill="url(#Y)" class="mix" /><rect x="0" y="0" height="${height}" width="${width}" fill="url(#X)" class="mix" /><rect x="${depth}" y="${depth}" height="${height - 2 * depth}" width="${width - 2 * depth}" fill="#808080" rx="${radius}" ry="${radius}" filter="blur(${depth}px)" /></g></svg>`);
  const uri = "data:image/svg+xml;utf8," + encodeURIComponent(`<svg height="${height}" width="${width}" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg"><defs><filter id="displace" color-interpolation-filters="sRGB"><feImage x="0" y="0" height="${height}" width="${width}" href="${map}" result="displacementMap" /><feDisplacementMap transform-origin="center" in="SourceGraphic" in2="displacementMap" scale="${strength + chromaticAberration * 2}" xChannelSelector="R" yChannelSelector="G" /><feColorMatrix type="matrix" values="1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0" result="displacedR" /><feDisplacementMap in="SourceGraphic" in2="displacementMap" scale="${strength + chromaticAberration}" xChannelSelector="R" yChannelSelector="G" /><feColorMatrix type="matrix" values="0 0 0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 1 0" result="displacedG" /><feDisplacementMap in="SourceGraphic" in2="displacementMap" scale="${strength}" xChannelSelector="R" yChannelSelector="G" /><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 1 0 0 0 0 0 1 0" result="displacedB" /><feBlend in="displacedR" in2="displacedG" mode="screen"/><feBlend in2="displacedB" mode="screen"/></filter></defs></svg>`) + "#displace";
  cache[key] = uri;
  return uri;
}
function hcRgb(col) {
  const s = String(col || "").trim();
  let m = /^#([0-9a-f]{6})$/i.exec(s);
  if (m) { const n = parseInt(m[1], 16); return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`; }
  m = /^#([0-9a-f]{3})$/i.exec(s);
  if (m) return m[1].split("").map((h) => parseInt(h + h, 16)).join(",");
  m = /rgba?\(([^)]+)\)/i.exec(s);
  if (m) return m[1].split(",").slice(0, 3).map((x) => parseInt(x, 10)).join(",");
  return "255,138,61";
}
function hcGlassVars(g) {
  if (!g || !["frosted", "liquid", "glow"].includes(g.style)) return null;
  const a = g.alpha ?? 0.4, b = g.blur ?? 20;
  // wie das Bubble-Modul "Frosted Glass": nur Blur, kein extra Rand
  const v = { "--hc-glass-bg": `rgba(22,24,28,${a})`, "--hc-glass-filter": HA_DESIGN.FROST.filter(b), "--hc-glass-border": "0px solid transparent", "--hc-glass-shadow": "none" };
  if (g.style === "liquid") {
    v["--hc-glass-bg"] = `linear-gradient(135deg,rgba(255,255,255,${Math.min(0.3, a * 0.5 + 0.06)}),rgba(255,255,255,.02) 55%,rgba(0,0,0,${Math.min(0.6, a)}))`;
    v["--hc-glass-filter"] = `blur(${Math.max(2, Math.round(b / 5))}px) saturate(140%)`;
    v["--hc-glass-border"] = "0.8px solid rgba(255,255,255,.28)";
    v["--hc-glass-shadow"] = "inset 1px 1px 1px rgba(255,255,255,.35),inset -1px -1px 1px rgba(255,255,255,.1)";
  }
  return v;
}
const HC_GRADIENTS = [
  { id: "g-night", name: "Nacht", css: "linear-gradient(160deg,#0f1424 0%,#1b1033 55%,#06070b 100%)" },
  { id: "g-aurora", name: "Polarlicht", css: "radial-gradient(120% 80% at 10% 0%,#1d6b62 0%,transparent 55%),radial-gradient(90% 70% at 100% 30%,#4a2a7a 0%,transparent 60%),linear-gradient(180deg,#071214,#05060a)" },
  { id: "g-sunset", name: "Abendrot", css: "radial-gradient(100% 70% at 80% 0%,#c2542d 0%,transparent 55%),radial-gradient(90% 80% at 0% 60%,#5b1e4d 0%,transparent 60%),linear-gradient(180deg,#1a0d14,#07060a)" },
  { id: "g-ocean", name: "Ozean", css: "radial-gradient(110% 80% at 0% 0%,#1565a8 0%,transparent 55%),radial-gradient(90% 70% at 100% 100%,#0b7a8a 0%,transparent 60%),linear-gradient(180deg,#06121e,#04070c)" },
  { id: "g-forest", name: "Wald", css: "radial-gradient(100% 80% at 20% 10%,#2f6b3a 0%,transparent 55%),radial-gradient(80% 70% at 100% 90%,#6b5a22 0%,transparent 60%),linear-gradient(180deg,#0a120b,#050705)" },
  { id: "g-graphite", name: "Graphit", css: "linear-gradient(160deg,#2a2d33 0%,#15171b 60%,#0b0c0e 100%)" },
];
// Eingebaute KI-Hintergründe (Google Gemini), liegen neben der Karte in backgrounds/
const HC_BG_BUILTIN = [
  { id: "b:bg-house-night", name: "Haus" }, { id: "b:bg-forest-night", name: "Nachtwald" },
  { id: "b:bg-aurora", name: "Polarlicht" }, { id: "b:bg-silk", name: "Seide" },
];
function hcBgUrl(id) { return `${photoBase().replace(/\/images$/, "")}/backgrounds/${id.slice(2)}.jpg${PHOTO_V}`; }
// Bilder und Verläufe des Umschalters gelten auch dort, wo nur Rondo auf dem Dashboard liegt
HA_DESIGN.picture = (b) => { const g = HC_GRADIENTS.find((x) => x.id === b); return g ? `${g.css} fixed` : String(b).startsWith("b:") ? `center / cover no-repeat fixed url('${hcBgUrl(b)}')` : undefined; };
const HC_BLACK = (style) => style === "oled" || style === "mirror";
const HC_STY = {
  de: { title: "Darstellung", style: "Design", ...HA_DESIGN.NAMES.de, transp: "Transparenz", blur: "Unschärfe", bg: "Hintergrund", nobg: "Keiner", black: "Der Hintergrund ist bei OLED und Smart Mirror immer schwarz. Dein Foto kommt bei den anderen Designs wieder.", upload: "Foto hochladen", url: "Bild-Adresse (URL)", apply: "Übernehmen", cancel: "Abbrechen", saving: "Speichere …", saved: "Darstellung gespeichert", nomod: "{n} Bubble Cards auf diesem Dashboard haben das Modul „hc_glass“ noch nicht und behalten ihren bisherigen Stil.", howto: "So aktivierst du es", err: "Fehler: ", hint: "Gilt nur für dich und nur für dieses Dashboard – auf allen deinen Geräten." },
  en: { title: "Appearance", style: "Design", ...HA_DESIGN.NAMES.en, transp: "Transparency", blur: "Blur", bg: "Background", nobg: "None", black: "OLED and Smart mirror always use a black background. Your picture returns with the other designs.", upload: "Upload photo", url: "Image URL", apply: "Apply", cancel: "Cancel", saving: "Saving …", saved: "Appearance saved", nomod: "{n} Bubble Cards on this dashboard do not use the \"hc_glass\" module yet and keep their current style.", howto: "How to enable it", err: "Error: ", hint: "Applies only to you and only to this dashboard – on all your devices." },
};
const HC_GLASS_MODS = ["frosted_glass", "liquid_glass_2", "light_window_glow", "hc_glow_separator"];
const HC_LIQUID_OK = ["button", "calendar", "climate", "cover", "media-player", "select", "separator"];

class HcStyleCard extends HTMLElement {
  static getStubConfig() { return { style: "frosted", transparency: 60, blur: 20 }; }
  setConfig(c) {
    this._base = { style: "none", transparency: 60, blur: 20, background: null, images: [], ...c };
    this._config = { ...this._base, ...(this._mine || {}) };
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._render(); this._activate(this._config);
  }
  set hass(h) {
    const first = !this._hass; this._hass = h;
    if (first) { HA_DESIGN.pane(this.shadowRoot, ".btn"); this._loadUser(); }
  }
  get lang() { return (this._hass?.language || "de").startsWith("de") ? "de" : "en"; }
  getCardSize() { return 1; }
  getGridOptions() { return { columns: 2, rows: 1, min_columns: 1, min_rows: 1 }; }
  connectedCallback() {
    this._sync ??= () => { if (this._draft) return; if (this._config) this._loadUser(); };
    window.addEventListener("ha-design-store", this._sync); setTimeout(() => { if (this._config && this.isConnected) { this._sync(); this._activate(this._config); } }, 0);
  }
  disconnectedCallback() { window.removeEventListener("ha-design-store", this._sync); this._clearVars(); HA_DESIGN.set(this._dash(), null); this._kioskOff(true); if (this._skinT) { clearInterval(this._skinT); this._skinT = null; } }
  // ---------- pro Nutzer + pro Dashboard (HA-Benutzerdaten) ----------
  _dash() { return location.pathname.split("/")[1] || "lovelace"; }
  _loadUser() {
    // Die Wahl kommt aus dem gemeinsamen Speicher. Ändert Rondo oder ein anderes Gerät sie, zieht der Umschalter sofort nach.
    const mine = HA_DESIGN.stored(this._dash()); if (mine === undefined) return;
    this._mine = mine;
    this._config = { ...this._base, ...(this._mine || {}) };
    this._activate(this._config);
  }
  async _storeUser(vals) { this._mine = await HA_DESIGN.save(this._hass, vals); }
  // Die eigenen Knöpfe sehen aus wie die Bubble Cards im gewählten Stil
  _btnLook(c) {
    const a = this._alpha(c), b = c.blur ?? 20, h = this.style;
    const set = (bg, border, shadow, filter) => { h.setProperty("--hcs-bg", bg); h.setProperty("--hcs-border", border); h.setProperty("--hcs-shadow", shadow); h.setProperty("--hcs-filter", filter); };
    if (c.style === "frosted") set(`rgba(22,24,28,${a})`, "0", "none", `blur(${b}px)`);
    else if (c.style === "liquid") set("rgba(0,0,0,.4)", "0", "inset 0px 1px 2px rgba(255,255,255,0.4),inset 0px 2px 4px rgba(0,0,0,0.1),0 2px 4px rgba(0,0,0,0.6)", `blur(${Math.max(1, Math.round(b / 5))}px) saturate(120%)`);
    else if (c.style === "glow") set(`radial-gradient(60px 40px at 0% 0%,rgba(255,255,255,0.15),transparent 65%),linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.06)),rgba(22,24,28,${a})`, "1px solid rgba(120,120,120,0.18)", "none", `blur(${b}px)`);
    else ["--hcs-bg", "--hcs-border", "--hcs-shadow", "--hcs-filter"].forEach((k) => h.removeProperty(k));
  }
  _activate(c) {
    if (!c) return;
    this._btnLook(c);
    window.__hcGlass = window.__hcGlass || {};
    // Das Bubble-Modul kennt nur die Glas-Stile. Die übrigen Designs kommen dort über Variablen an.
    window.__hcGlass[this._dash()] = { style: ["frosted", "liquid", "glow"].includes(c.style) ? c.style : "none", alpha: this._alpha(c), blur: c.blur ?? 20 };
    HA_DESIGN.set(this._dash(), { style: c.style, alpha: this._alpha(c), blur: c.blur ?? 20 });
    this._applyVars(c);
    this._applyBg(c.background);
    this._refreshBubble();
    if (c.kiosk) this._kioskOn(); else this._kioskOff();
    if (!this._skinT && this.isConnected) this._skinT = setInterval(() => {
      if (!this.isConnected) return;
      const cc = this._draft && this.shadowRoot.querySelector(".hcsov") ? this._draft : this._config;
      this._skin(cc); this._applyBg(cc.background); this._fixCams(); if (cc.kiosk) this._kioskOn();
    }, 2000);
  }
  _deep(sel, root, out = [], depth = 0) {
    if (!root || depth > 14) return out;
    root.querySelectorAll("*").forEach((el) => { if (el.matches(sel)) out.push(el); if (el.shadowRoot) this._deep(sel, el.shadowRoot, out, depth + 1); });
    return out;
  }
  _refreshBubble() {
    clearTimeout(this._rbT);
    // Bubble Card wertet alle Modul-Stile neu aus, wenn dieses Ereignis kommt (wie nach einer Modul-Änderung)
    this._rbT = setTimeout(() => window.dispatchEvent(new CustomEvent("bubble-card-module-updated", { detail: { id: "hc_glass" } })), 30);
  }
  _applyBg(bg) {
    // OLED und Smart Mirror sind immer schwarz. Das gewählte Foto bleibt gespeichert und kommt bei den anderen Designs wieder.
    const st = (this._draft && this.shadowRoot.querySelector(".hcsov") ? this._draft : this._config)?.style, css = HC_BLACK(st) ? "#000000" : this._bgCss(bg) || HA_DESIGN.bg(st);
    for (const el of this._deep("hui-view-background", document.querySelector("home-assistant")?.shadowRoot)) {
      if (css) el.style.setProperty("--view-background", css, "important");
      else if (bg === "") el.style.setProperty("--view-background", "none", "important");
      else if (el.style.getPropertyPriority("--view-background") === "important") el.style.removeProperty("--view-background");
    }
  }
  // ---------- Kopfzeile + Seitenleiste ein/aus ----------
  _huiRoot() { return this._deep("hui-root", document.querySelector("home-assistant")?.shadowRoot)[0]; }
  _kioskOn() {
    const r = this._huiRoot(); if (!r?.shadowRoot) return;
    if (!r.shadowRoot.getElementById("hc-kiosk")) { const st = document.createElement("style"); st.id = "hc-kiosk"; st.textContent = ".header{display:none !important}:host{--header-height:0px !important}#view{padding-top:0 !important;min-height:100vh !important}hui-view-container{padding-top:0 !important}"; r.shadowRoot.appendChild(st); }
    if (!this._kioskSide) { this._kioskSide = true; document.querySelector("home-assistant")?.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "always_hidden" }, bubbles: true, composed: true })); }
    this._renderKioskBtn(true);
  }
  _kioskOff(leaving) {
    const r = this._huiRoot();
    r?.shadowRoot?.getElementById("hc-kiosk")?.remove();
    if (this._kioskSide) { this._kioskSide = false; document.querySelector("home-assistant")?.dispatchEvent(new CustomEvent("hass-dock-sidebar", { detail: { dock: "docked" }, bubbles: true, composed: true })); }
    if (!leaving) this._renderKioskBtn(false);
  }
  async _toggleKiosk() {
    const on = !this._config.kiosk;
    this._config = { ...this._config, kiosk: on };
    if (on) this._kioskOn(); else this._kioskOff();
    try { await this._storeUser({ ...(this._mine || {}), style: this._config.style, transparency: this._config.transparency, blur: this._config.blur, background: this._config.background, images: this._config.images, kiosk: on }); } catch (e) { /* */ }
  }
  _renderKioskBtn(on) { const b = this.shadowRoot?.querySelector(".kbtn"); if (b) b.classList.toggle("on", !!on); }
  _alpha(c) { return Math.round(Math.max(0.04, Math.min(0.95, (100 - (c.transparency ?? 60)) / 100)) * 100) / 100; }
  _applyVars(c) {
    if (!c) return;
    // Variablen am View-Element setzen (überschreibt das Theme nur für dieses Dashboard; gilt auch für Badges und andere Karten)
    const el = this._findView(true);
    if (!el) { if (!this._retry) { this._retry = setTimeout(() => { this._retry = null; this._applyVars(this._config); }, 800); } return; }
    this._clearVars();
    const v = hcGlassVars({ style: c.style, alpha: this._alpha(c), blur: c.blur });
    if (!v) {
      // Dunkel, Hell, OLED, Smart Mirror, Frosted Hell: gelten über Variablen für alle Karten der Ansicht
      const V = HA_DESIGN.vars({ style: c.style, alpha: this._alpha(c), blur: c.blur ?? 20 });
      for (const [k, val] of Object.entries(V)) el.style.setProperty(k, val);
      this._varEl = el; this._varKeys = Object.keys(V); this._skin(c); return;
    }
    const a = this._alpha(c), b = c.blur ?? 20;
    const all = { ...v, "--hc-glass-style": c.style, "--hc-glass-alpha": String(a), "--hc-glass-blur": String(b),
      "--ha-card-background": c.style === "glow" ? `rgba(22,24,28,${a})` : v["--hc-glass-bg"],
      "--ha-card-backdrop-filter": v["--hc-glass-filter"],
      "--ha-card-border-color": "rgba(255,255,255,.08)",
      "--ha-card-box-shadow": v["--hc-glass-shadow"],
      "--card-background-color": `rgba(22,24,28,${Math.min(0.9, a + 0.15)})`,
      "--ha-badge-background-color": `rgba(22,24,28,${a})`,
    };
    for (const [k, val] of Object.entries(all)) el.style.setProperty(k, val);
    this._varEl = el; this._varKeys = Object.keys(all);
    this._skin(c);
  }
  // Fremde Karten mit eigenem Design (z. B. podolan-desktop-card) mit anpassen
  _skinCss(c) {
    if (!c || c.style === "none") return "";
    if (!["frosted", "liquid", "glow"].includes(c.style)) {
      const V = HA_DESIGN.vars({ style: c.style, alpha: this._alpha(c), blur: c.blur ?? 20 }), line = V["--ha-card-border-color"], m = c.style === "mirror" || c.style === "oled", sub = V["--secondary-background-color"];
      return `:host{${Object.entries(V).map(([k, x]) => `${k}:${x}`).join(";")}}
.app{background:transparent !important;color:var(--primary-text-color) !important}
.p,.chip,.person{background:${m ? "none" : "var(--ha-card-background)"} !important;border:1px solid ${line} !important;box-shadow:none !important;color:var(--primary-text-color) !important;-webkit-backdrop-filter:var(--ha-card-backdrop-filter) !important;backdrop-filter:var(--ha-card-backdrop-filter) !important}
.room,.clim,.efl,.tile,.ev,.day,.trash{background-color:${m ? "transparent" : sub} !important;border-color:${line} !important}`;
    }
    const a = this._alpha(c), b = c.blur ?? 20;
    const tiles = ".room,.clim,.efl,.tile,.cam,.ev,.day,.trash";
    if (c.style === "liquid") return `.app{background:transparent !important}
.p,.chip,.person{background:none !important;border:0 !important;box-shadow:inset 0px 1px 2px rgba(255,255,255,0.4),inset 0px 2px 4px rgba(0,0,0,0.1),0 2px 4px rgba(0,0,0,0.6) !important;transform:translateZ(0)}
${tiles}{background-color:rgba(0,0,0,.4) !important;border-color:transparent !important}`;
    if (c.style === "glow") return `.app{background:transparent !important}
.p,.chip,.person{background:radial-gradient(600px 220px at 0% 0%,rgba(255,255,255,0.15),transparent 65%),linear-gradient(135deg,rgba(255,255,255,0.09),rgba(255,255,255,0.06)),rgba(22,24,28,${a}) !important;border:1px solid rgba(120,120,120,0.18) !important;box-shadow:none !important;-webkit-backdrop-filter:blur(${b}px) !important;backdrop-filter:blur(${b}px) !important}
${tiles}{background-color:rgba(0,0,0,.18) !important;border-color:rgba(120,120,120,0.18) !important}`;
    return `.app{background:transparent !important}
.p,.chip,.person{background:rgba(22,24,28,${a}) !important;border:0 !important;box-shadow:none !important;-webkit-backdrop-filter:${HA_DESIGN.FROST.filter(b)} !important;backdrop-filter:${HA_DESIGN.FROST.filter(b)} !important}
${tiles}{background-color:rgba(15,15,15,.2) !important;border-color:transparent !important}`;
  }
  // Kameras in der Desktop-Karte: Seitenverhältnis wie das echte Bild (z. B. 4:3 statt fest 16:9)
  _fixCams() {
    const view = this._findView(true); if (!view) return;
    const deep = (root, sel, out = [], d = 0) => { if (!root || d > 10) return out; root.querySelectorAll("*").forEach((e) => { if (e.matches(sel)) out.push(e); if (e.shadowRoot) deep(e.shadowRoot, sel, out, d + 1); }); return out; };
    for (const pc of this._deep("podolan-desktop-card", view.shadowRoot || view)) {
      pc.shadowRoot?.querySelectorAll(".cam").forEach((cam) => {
        const m = deep(cam, "video,img").find((x) => (x.videoWidth || x.naturalWidth) > 0);
        if (!m) return;
        const ar = `${m.videoWidth || m.naturalWidth} / ${m.videoHeight || m.naturalHeight}`;
        if (cam.style.aspectRatio !== ar) { cam.style.aspectRatio = ar; cam.style.height = "auto"; cam.style.maxHeight = "70vh"; cam.style.margin = "0 auto"; cam.style.width = "100%"; }
        const g = cam.closest(".camgrid"); if (g && g.style.gridTemplateRows !== "none") { g.style.gridTemplateRows = "none"; g.style.height = "auto"; }
      });
    }
  }
  _skin(c) {
    const view = this._findView(true); if (!view) return;
    const css = this._skinCss(c);
    const found = [];
    const walk = (root, depth) => {
      if (!root || depth > 12) return;
      root.querySelectorAll("*").forEach((el) => {
        if (el.tagName === "PODOLAN-DESKTOP-CARD") found.push(el);
        if (el.shadowRoot && el.tagName !== "HOME-CONNECT-CARD" && !el.tagName.startsWith("BUBBLE")) walk(el.shadowRoot, depth + 1);
      });
    };
    walk(view.shadowRoot || view, 0); walk(view, 0);
    for (const el of found) {
      const sr = el.shadowRoot; if (!sr) continue;
      let st = sr.getElementById("hc-glass-skin");
      if (!css) { st?.remove(); sr.querySelectorAll(".p,.chip,.person").forEach((p) => { p.style.backdropFilter = ""; p._lqW = 0; }); continue; }
      if (!st) { st = document.createElement("style"); st.id = "hc-glass-skin"; }
      if (st.textContent !== css) st.textContent = css;
      if (st.parentNode !== sr || sr.lastChild !== st) sr.appendChild(st);
      HA_DESIGN.pane(sr, ".p,.chip,.person");
      if (c.style === "liquid") sr.querySelectorAll(".p,.chip,.person").forEach((p) => {
        const w = p.clientWidth, h = p.clientHeight; if (!w || !h) return;
        if (p._lqW === w && p._lqH === h) return; p._lqW = w; p._lqH = h;
        const r = Math.min(parseFloat(getComputedStyle(p).borderTopLeftRadius) || 28, h / 2);
        p.style.backdropFilter = `blur(${Math.max(1, Math.round((c.blur ?? 10) / 5))}px) saturate(120%) url("${hcLiquidFilter({ height: h, width: w, radius: r, depth: 4, strength: 100, chromaticAberration: 3 })}")`;
      });
      else sr.querySelectorAll(".p,.chip,.person").forEach((p) => { p.style.backdropFilter = ""; p._lqW = 0; });
    }
  }
  _clearVars() {
    if (!this._varEl) return;
    for (const k of this._varKeys || []) this._varEl.style.removeProperty(k);
    this._varEl = null;
  }
  _render() {
    this.shadowRoot.innerHTML = `<style>
      :host{display:flex;justify-content:flex-end;align-items:center;height:100%}
      .btn{width:38px;height:38px;border-radius:50%;border:var(--hcs-border,0);background:var(--hcs-bg,var(--bubble-button-main-background-color,var(--bubble-main-background-color,var(--background-color-2,var(--secondary-background-color,#1c1e22)))));box-shadow:var(--hcs-shadow,none);color:var(--primary-text-color,#f2f3f5);display:flex;align-items:center;justify-content:center;cursor:pointer;-webkit-backdrop-filter:var(--hcs-filter,none);backdrop-filter:var(--hcs-filter,none);transition:background .3s,box-shadow .3s}
      .btn:active{transform:scale(.94)}
      :host{gap:8px}.kbtn.on{background:rgba(240,163,94,.25);border-color:rgba(240,163,94,.6)}
    </style>${this._base?.kiosk_button ? `<button class="btn kbtn" aria-label="Menü ein/aus" title="Kopfzeile und Seitenleiste ein/aus"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3"/></svg></button>` : ""}<button class="btn pal" aria-label="Darstellung" title="Darstellung"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.6-.8 1.6-1.6 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.7-1.6 1.6-1.6H16a5 5 0 0 0 5-5c0-4.1-4-7.4-9-7.4z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg></button>`;
    this.shadowRoot.querySelector(".pal").addEventListener("click", (e) => { e.stopPropagation(); this._open(); });
    this.shadowRoot.querySelector(".kbtn")?.addEventListener("click", (e) => { e.stopPropagation(); this._toggleKiosk(); });
  }
  _open() {
    const L = HC_STY[this.lang];
    const c = { ...this._config };
    this._draft = c;
    const ov = document.createElement("div");
    ov.className = "hcsov";
    const imgs = [...(c.images || []), ...(c.background && !/^(g-|b:)/.test(String(c.background)) && !(c.images || []).includes(c.background) ? [c.background] : [])];
    const styles = HA_DESIGN.LIST;
    const prev = { none: "background:linear-gradient(90deg,var(--card-background-color,#1c1e22) 50%,var(--primary-color,#03a9f4) 50%)", dark: "background:#303137", light: "background:#fff", oled: "background:#000;box-shadow:inset 0 0 0 1px #3a3c42,inset 14px 0 0 #ff7a1f", mirror: "background:#000;box-shadow:inset 0 0 0 1.5px #f6f7f9", frosted_light: "background:rgba(255,255,255,.62);backdrop-filter:blur(6px)", frosted: "background:rgba(255,255,255,.12);backdrop-filter:blur(6px)", liquid: "background:linear-gradient(135deg,rgba(255,255,255,.25),rgba(255,255,255,.04));box-shadow:inset 0 0 0 1px rgba(255,255,255,.35)", glow: "background:rgba(255,255,255,.1);box-shadow:0 0 18px rgba(255,190,90,.75),inset 0 0 0 1px rgba(255,210,150,.4)" };
    ov.innerHTML = `<style>
      .hcsov{position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,.45);display:flex;align-items:flex-end;justify-content:center;font-family:var(--paper-font-body1_-_font-family,Inter,system-ui,sans-serif);color:#f2f3f5}
      .sheet{width:min(520px,100%);max-height:88vh;overflow:auto;background:rgba(24,26,30,.92);-webkit-backdrop-filter:blur(24px);backdrop-filter:blur(24px);border:0.8px solid rgba(255,255,255,.1);border-radius:28px 28px 0 0;padding:18px 18px 24px;display:flex;flex-direction:column;gap:16px;box-sizing:border-box;animation:up .2s ease-out}
      @media (min-width:600px){.hcsov{align-items:center}.sheet{border-radius:28px}}
      @keyframes up{from{transform:translateY(30px);opacity:0}}
      h3{margin:0;font-size:18px;font-weight:700}.lbl{font-size:12px;color:#a0a6af}
      .row{display:flex;align-items:center;justify-content:space-between;gap:8px}
      .styles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.gl.no,.blk.no,.bgw.no{display:none}
      .st{border:0;border-radius:18px;background:rgba(255,255,255,.06);color:#f2f3f5;padding:10px 4px 8px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;font-size:11.5px;font-weight:600;outline:2px solid transparent}
      .st.on{outline-color:#f0a35e;background:rgba(240,163,94,.14)}
      .sw{width:42px;height:26px;border-radius:13px}
      input[type=range]{width:100%;accent-color:#f0a35e}
      .bgs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
      .bg{aspect-ratio:1;border-radius:16px;border:0;cursor:pointer;background-size:cover;background-position:center;outline:2px solid transparent;color:#f2f3f5;font-size:11px;font-weight:600;display:flex;align-items:flex-end;justify-content:center;padding:6px;box-sizing:border-box;text-shadow:0 1px 3px rgba(0,0,0,.8)}
      .bg.on{outline-color:#f0a35e}.bg.none{background:#111;border:1px dashed rgba(255,255,255,.25);align-items:center}
      .bg.up{background:rgba(255,255,255,.06);align-items:center;flex-direction:column;justify-content:center;gap:4px}
      .urlrow{display:flex;gap:8px}.urlrow input{flex:1;min-width:0;background:rgba(255,255,255,.06);border:0;border-radius:14px;padding:10px 12px;color:#f2f3f5;font:inherit;font-size:13px}
      .act{display:grid;grid-template-columns:1fr 1fr;gap:10px}
      .act button,.urlrow button{height:46px;border-radius:23px;border:0;font:inherit;font-weight:600;font-size:14px;cursor:pointer;background:rgba(255,255,255,.08);color:#f2f3f5}
      .urlrow button{height:40px;padding:0 14px}
      .act .pri{background:#f0a35e;color:#141414}
      .val{font-size:13px;font-weight:600}
      .hdr{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:4px;border-radius:24px;background:rgba(255,255,255,.06)}.hdr button{height:40px;border:0;border-radius:20px;background:none;color:#f2f3f5;font:inherit;font-size:13px;font-weight:600;cursor:pointer}.hdr button[aria-pressed=true]{background:#f0a35e;color:#141414}
      .rset{width:100%;height:46px;margin-top:10px;border-radius:23px;border:0;background:rgba(255,255,255,.08);color:#f2f3f5;font:inherit;font-weight:600;font-size:14px;cursor:pointer}
    </style>
    <div class="sheet" role="dialog" aria-label="${L.title}">
      <div class="row"><h3>${L.title}</h3><span class="lbl">v${HC_VERSION}</span></div>
      <div><div class="lbl" style="margin-bottom:8px">${L.style}</div><div class="styles">${styles.map((k) => `<button class="st ${c.style === k ? "on" : ""}" data-st="${k}"><span class="sw" style="${prev[k]}"></span>${L[k]}</button>`).join("")}</div></div>
      ${this._rondoPart()}
      <div class="gl ${HA_DESIGN.glass(c.style) ? "" : "no"}"><div class="row"><span class="lbl">${L.transp}</span><span class="val" data-v="transparency">${c.transparency}%</span></div><input type="range" min="0" max="95" step="5" value="${c.transparency}" data-r="transparency"></div>
      <div class="gl ${HA_DESIGN.glass(c.style) ? "" : "no"}"><div class="row"><span class="lbl">${L.blur}</span><span class="val" data-v="blur">${c.blur}px</span></div><input type="range" min="0" max="40" step="1" value="${c.blur}" data-r="blur"></div>
      <div class="lbl blk ${HC_BLACK(c.style) ? "" : "no"}">${L.black}</div>
      <div class="bgw ${HC_BLACK(c.style) ? "no" : ""}"><div class="lbl" style="margin-bottom:8px">${L.bg}</div><div class="bgs">
        <button class="bg none ${!c.background ? "on" : ""}" data-bg="">${L.nobg}</button>
        ${HC_BG_BUILTIN.map((g) => `<button class="bg ${c.background === g.id ? "on" : ""}" data-bg="${g.id}" style="background-image:url('${hcBgUrl(g.id)}')">${g.name}</button>`).join("")}
        ${HC_GRADIENTS.map((g) => `<button class="bg ${c.background === g.id ? "on" : ""}" data-bg="${g.id}" style="background:${g.css}">${g.name}</button>`).join("")}
        ${imgs.map((u) => `<button class="bg ${c.background === u ? "on" : ""}" data-bg="${u}" style="background-image:url('${u}')"></button>`).join("")}
        <button class="bg up" data-upload="1"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"/></svg>${L.upload}</button>
      </div>
      <input type="file" accept="image/*" hidden>
      <div class="urlrow" style="margin-top:8px"><input type="text" placeholder="${L.url}" class="url"><button data-url="1">OK</button></div></div>
      <div class="lbl">${L.hint}</div>
      ${(() => { const n = this._bubbleWithoutModule(); return n ? `<div class="lbl" style="color:#f0a35e">${L.nomod.replace("{n}", n)} <a href="https://github.com/IngoPodolak/home-connect-card#appearance-switcher" target="_blank" rel="noopener" style="color:#f0a35e">${L.howto}</a></div>` : ""; })()}
      <div class="act"><button data-x="cancel">${L.cancel}</button><button class="pri" data-x="apply">${L.apply}</button></div>
    </div>`;
    this.shadowRoot.appendChild(ov);
    const q = (s) => ov.querySelector(s);
    const preview = () => this._activate({ ...this._draft, kiosk: this._config.kiosk });
    ov.addEventListener("click", (e) => {
      if (e.target === ov) return this._close(ov, false);
      const hd = e.target.closest("[data-hd]"); if (hd) { window.__rondoSettings.set(this._hass, "user", "header", hd.dataset.hd)?.catch?.((err) => this._toast(HC_STY[this.lang].err + (err.message || err))); ov.querySelectorAll("[data-hd]").forEach((b) => b.setAttribute("aria-pressed", b === hd)); return; }
      if (e.target.closest(".rset")) { this._close(ov, false); return this._rondoOpen(); }
      const st = e.target.closest("[data-st]"); if (st) { this._draft.style = st.dataset.st; ov.querySelectorAll(".st").forEach((b) => b.classList.toggle("on", b === st)); ov.querySelectorAll(".gl").forEach((b) => b.classList.toggle("no", !HA_DESIGN.glass(st.dataset.st))); q(".blk").classList.toggle("no", !HC_BLACK(st.dataset.st)); q(".bgw").classList.toggle("no", HC_BLACK(st.dataset.st)); preview(); }
      const bg = e.target.closest("[data-bg]"); if (bg) { this._draft.background = bg.dataset.bg || ""; ov.querySelectorAll(".bg").forEach((b) => b.classList.toggle("on", b === bg)); preview(); }
      if (e.target.closest("[data-upload]")) q("input[type=file]").click();
      if (e.target.closest("[data-url]")) { const u = q(".url").value.trim(); if (u) this._addImage(ov, u); }
      const x = e.target.closest("[data-x]"); if (x) { if (x.dataset.x === "apply") this._save(ov); else this._close(ov, false); }
    });
    ov.querySelectorAll("[data-r]").forEach((r) => r.addEventListener("input", () => {
      this._draft[r.dataset.r] = +r.value;
      ov.querySelector(`[data-v="${r.dataset.r}"]`).textContent = r.dataset.r === "blur" ? `${r.value}px` : `${r.value}%`;
      preview();
    }));
    q("input[type=file]").addEventListener("change", async (e) => {
      const f = e.target.files?.[0]; if (!f || !this._hass) return;
      try {
        const fd = new FormData(); fd.append("file", f);
        const res = await this._hass.fetchWithAuth("/api/image/upload", { method: "POST", body: fd });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const j = await res.json();
        this._addImage(ov, `/api/image/serve/${j.id}/original`);
      } catch (err) { this._toast(HC_STY[this.lang].err + (err.message || err)); }
    });
  }
  /** Auf Dashboards mit Rondo: Kopfzeile von Home Assistant ausblenden (wirkt sofort) und Zugang zu den Rondo-Einstellungen. */
  _rondoPart() {
    const v = window.__rondoSettings?.all?.header, de = this.lang === "de"; if (!v || !window.__rondoBoard?.has || !customElements.get("rondo-settings-card")) return "";
    const o = de ? [["show", "Zeigen"], ["phone", "Am Handy aus"], ["hide", "Immer aus"]] : [["show", "Show"], ["phone", "Hide on phone"], ["hide", "Always hide"]];
    return `<div><div class="lbl" style="margin-bottom:8px">${de ? "Kopfzeile von Home Assistant" : "Home Assistant header"}</div><div class="hdr" role="group">${o.map(([k, n]) => `<button data-hd="${k}" aria-pressed="${v === k}">${n}</button>`).join("")}</div><div class="lbl" style="margin-top:8px">${de ? "Wirkt sofort. Der kleine Griff ganz oben holt Menü, Ansichten und Bearbeiten zurück." : "Applies at once. The small handle at the very top brings back menu, views and editing."}</div><button class="rset">${de ? "Alle Rondo-Einstellungen" : "All Rondo settings"}</button></div>`;
  }
  _rondoOpen() {
    const e = document.createElement("rondo-settings-card"); e.style.display = "none"; e.setConfig({}); this.shadowRoot.appendChild(e); e.hass = this._hass; e.shadowRoot.querySelector("button").click(); e.remove();
  }
  _addImage(ov, url) {
    this._draft.images = [...new Set([...(this._draft.images || []), url])];
    this._draft.background = url;
    const grid = ov.querySelector(".bgs"), up = ov.querySelector("[data-upload]");
    const b = document.createElement("button"); b.className = "bg"; b.dataset.bg = url; b.style.backgroundImage = `url('${url}')`;
    grid.insertBefore(b, up);
    ov.querySelectorAll(".bg").forEach((x) => x.classList.toggle("on", x === b));
    this._activate({ ...this._draft, kiosk: this._config.kiosk });
  }
  _bgCss(bg) {
    if (!bg) return null;
    const g = HC_GRADIENTS.find((x) => x.id === bg);
    if (g) return `${g.css} fixed`;
    if (String(bg).startsWith("b:")) return `center / cover no-repeat fixed url('${hcBgUrl(bg)}')`;
    return `center / cover no-repeat fixed url('${bg}')`;
  }
  _previewBg(bg) {
    const view = this._findView();
    if (!view) return;
    if (this._origBg === undefined) this._origBg = view.style.getPropertyValue("--view-background") || "";
    const css = this._bgCss(bg);
    if (css) view.style.setProperty("--view-background", css); else view.style.removeProperty("--view-background");
  }
  _findView(strict) {
    let n = this;
    for (let i = 0; i < 60 && n; i++) {
      n = n.parentNode || n.host;
      if (n && n.tagName && /^HUI-(SECTIONS|MASONRY|PANEL|SIDEBAR)-VIEW$/.test(n.tagName)) return n;
    }
    if (strict) return null;
    return document.querySelector("home-assistant")?.shadowRoot?.querySelector("home-assistant-main")?.shadowRoot?.querySelector("ha-panel-lovelace")?.shadowRoot?.querySelector("hui-root")?.shadowRoot?.querySelector("hui-view-container") || null;
  }
  // Bubble Cards auf diesem Dashboard, in denen das Modul "hc_glass" noch nicht aktiviert ist (nur lesen, nichts ändern)
  _bubbleWithoutModule() {
    const view = this._findView(); if (!view) return 0;
    return this._deep("bubble-card", view.shadowRoot || view).concat(this._deep("bubble-card", view))
      .filter((el, i, arr) => arr.indexOf(el) === i && el.config && !(el.config.modules || []).includes("hc_glass")).length;
  }
  _close(ov, keep) {
    ov.remove();
    this._draft = null; if (!keep) this._activate(this._config);
  }
  _toast(msg) {
    this.dispatchEvent(new CustomEvent("hass-notification", { detail: { message: msg }, bubbles: true, composed: true }));
  }
  async _save(ov) {
    const L = HC_STY[this.lang], d = this._draft;
    if (!this._hass) return;
    this._toast(L.saving);
    try {
      // Nur die eigene Einstellung speichern (pro Nutzer und Dashboard). Die Dashboard-Konfiguration wird nie verändert:
      // Bubble Cards übernehmen den Stil über das Modul "hc_glass", das man selbst in den Karten aktiviert (siehe README).
      const vals = { style: d.style, transparency: d.transparency, blur: d.blur, background: d.background ?? null, images: d.images || [], kiosk: !!this._config.kiosk };
      await this._storeUser(vals);
      this._config = { ...this._base, ...vals };
      this._close(ov, true);
      this._activate(this._config);
      this._toast(L.saved);
    } catch (e) { this._toast(L.err + (e.message || e)); }
  }
}
/* ── Übersichtskarte: zeigt nur Geräte, die gerade laufen (oder alle) ─────────────── */
const HC_ACTIVE = ["run", "pause", "delayedstart", "actionrequired", "finished"];
class HomeConnectOverview extends HTMLElement {
  constructor() { super(); this.attachShadow({ mode: "open" }); this._probes = {}; this._cards = {}; this._sig = null; }
  static getStubConfig() { return { show: "active" }; }
  static getConfigForm() {
    return {
      schema: [
        { name: "title", selector: { text: {} } },
        { name: "show", selector: { select: { mode: "dropdown", options: [{ value: "active", label: "Nur laufende Geräte / Only running" }, { value: "all", label: "Alle Geräte / All devices" }] } } },
        { name: "hide_when_empty", selector: { boolean: {} } },
        HA_DESIGN.field(),
        { name: "devices", selector: { object: {} } },
      ],
      computeLabel: (s) => ({ design: "Design", title: "Titel / Title", show: "Anzeigen / Show", hide_when_empty: "Ausblenden, wenn nichts läuft / Hide when nothing runs", devices: "Geräte (leer = alle Home-Connect-Geräte) / Devices (empty = all Home Connect)" }[s.name]),
    };
  }
  setConfig(c) { this._config = { show: "active", hide_when_empty: true, ...(c || {}) }; this._sig = null; this._probes = {}; if (this._hass) this._update(); }
  set hass(h) { this._hass = h; this._update(); }
  getCardSize() { return Math.max(1, Object.keys(this._cards).length); }
  _items() {
    const c = this._config, h = this._hass;
    let list = Array.isArray(c.devices) && c.devices.length ? c.devices : discover(h).map((g) => ({ device: g.key }));
    return list.map((it) => (typeof it === "string" ? (/^[a-z_]+\./.test(it) ? { entity: it } : { device: it }) : it)).filter(Boolean);
  }
  /** Werte eines Geräts. Neu gerechnet wird nur, wenn sich an ihm etwas geändert hat, sonst höchstens alle 30 Sekunden wegen der Restzeit. */
  _look(p) {
    const h = this._hass, w = p._seen, now = Date.now();
    if (w && now - w.at < 30000 && w.d === h.devices && w.e === h.entities && w.l === h.language && w.ids.every((id, i) => h.states[id] === w.st[i])) return w.m;
    p._hass = h;
    let m = null, ids = [];
    try { m = p._model(); ids = (p._group()?.entities || []).map((e) => e.eid); } catch (e) { m = null; }
    p._seen = { at: now, d: h.devices, e: h.entities, l: h.language, ids, st: ids.map((id) => h.states[id]), m };
    return m;
  }
  _update() {
    if (!this._config || !this._hass) return;
    const items = this._items();
    const shown = [];
    for (const it of items) {
      const key = JSON.stringify(it);
      const cfg = { ...(this._config.design ? { design: this._config.design } : {}), ...it, layout: "compact", compact_progress: this._config.compact_progress || it.compact_progress };
      let p = this._probes[key];
      if (!p) { p = document.createElement("home-connect-card"); p._probe = true; p.setConfig(cfg); this._probes[key] = p; }
      const m = this._look(p);
      if (!m) continue;
      // Kühlgeräte laufen immer – nur bei Hinweis (z. B. Tür offen) zeigen
      const always = ["fridge", "freezer", "winecooler", "fridgefreezer"].includes(m.type);
      const active = always ? !!m.banner : (HC_ACTIVE.includes(m.status) || m.running);
      if (this._config.show === "all" || active) shown.push([key, cfg, active, m.remaining == null ? 1e9 : Math.round(m.remaining / 60)]); // auf Minuten, sonst tauschen gleich lange Geräte ständig die Plätze
    }
    // Laufende zuerst, nach Restzeit sortiert
    shown.sort((a, b) => (b[2] - a[2]) || (a[3] - b[3]));
    const sig = shown.map((x) => x[0]).join("|");
    if (sig !== this._sig) {
      this._sig = sig;
      const T = (this._hass.language || "de").startsWith("de");
      const empty = !shown.length;
      this.style.display = empty && this._config.hide_when_empty !== false ? "none" : "";
      this.shadowRoot.innerHTML = `<style>:host{display:block}.t{font-size:13px;font-weight:600;color:var(--secondary-text-color);margin:0 4px 8px}.l{display:flex;flex-direction:column;gap:8px}.e{font-size:13px;color:var(--secondary-text-color);padding:14px 16px;border-radius:24px;background:var(--ha-card-background,var(--card-background-color))}</style>${this._config.title ? `<div class="t">${this._config.title.replace(/[<>&]/g, "")}</div>` : ""}<div class="l"></div>${empty ? `<div class="e">${T ? "Gerade läuft kein Gerät." : "No appliance is running."}</div>` : ""}`;
      const l = this.shadowRoot.querySelector(".l");
      for (const [key, cfg] of shown) {
        let el = this._cards[key];
        if (!el) { el = document.createElement("home-connect-card"); el.setConfig(cfg); this._cards[key] = el; }
        l.appendChild(el);
      }
      for (const k of Object.keys(this._cards)) if (!shown.some((x) => x[0] === k)) delete this._cards[k];
    }
    for (const el of Object.values(this._cards)) el.hass = this._hass;
  }
}
/* Darstellung Fahrzeuge & 3D-Drucker */
Object.assign(HomeConnectCard.prototype, {
  _vpRing(pct, color, { p2 = null, col2 = null, target = null } = {}) {
    const C = 2 * Math.PI * 78, C2 = 2 * Math.PI * 66, p = pct ?? 0;
    let s = `<svg width="168" height="168" viewBox="0 0 168 168" aria-hidden="true"><circle cx="84" cy="84" r="78" fill="none" stroke="color-mix(in srgb,${esc(color)} 20%,transparent)" stroke-width="8"/><circle class="hc-arc" opacity="${p > 0 ? 1 : 0}" cx="84" cy="84" r="78" fill="none" stroke="${esc(color)}" stroke-width="8" stroke-linecap="round" stroke-dasharray="${(C * p / 100).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 84 84)"/>`;
    if (target != null) { const a = (target / 100) * 2 * Math.PI - Math.PI / 2; s += `<line x1="${(84 + 71 * Math.cos(a)).toFixed(1)}" y1="${(84 + 71 * Math.sin(a)).toFixed(1)}" x2="${(84 + 85 * Math.cos(a)).toFixed(1)}" y2="${(84 + 85 * Math.sin(a)).toFixed(1)}" stroke="var(--hc-text)" stroke-width="3" stroke-linecap="round"/>`; }
    if (p2 != null) s += `<circle cx="84" cy="84" r="66" fill="none" stroke="color-mix(in srgb,${col2} 20%,transparent)" stroke-width="7"/><circle cx="84" cy="84" r="66" fill="none" stroke="${col2}" stroke-width="7" stroke-linecap="round" stroke-dasharray="${(C2 * p2 / 100).toFixed(1)} ${C2.toFixed(1)}" transform="rotate(-90 84 84)" opacity="${p2 > 0 ? 1 : 0}"/>`;
    return `${s}</svg>`;
  },
  // Füllstand als Hintergrund: E-Auto = Akku, Verbrenner = Tank, Hybrid geteilt (hybrid_fill)
  // Füllstand als Hintergrund: volle Farbe, Rest leicht eingefärbt. E-Auto = Akku, Verbrenner = Tank, Hybrid geteilt (hybrid_fill)
  _vpCarFill(m) {
    const rd = this._rondoMode(), G = "var(--hc-accent)", A = rd ? RONDO_COLORS.fuel : VP_FUEL, R = rd ? RONDO_COLORS.low : VP_LOW;
    const cl = (v) => Math.max(0, Math.min(100, v || 0));
    const fc = (v) => (v != null && v < 15 ? R : A);
    const rest = (c) => `color-mix(in srgb,${c} 18%,transparent)`;
    const box = (st, extra = "") => `<div class="vf ${extra}" style="${st}"></div>`;
    const soc = m.soc, fuel = m.fuel;
    const charge = m.charging ? "vstripe" : "";
    if (m.drive === "ev" || (m.drive === "phev" && fuel == null)) return soc == null ? "" : box(`width:100%;background:${rest(G)}`) + box(`width:${cl(soc)}%;background:${G}`, charge);
    if (m.drive === "ice" || soc == null) return fuel == null ? "" : box(`width:100%;background:${rest(fc(fuel))}`) + box(`width:${cl(fuel)}%;background:${fc(fuel)}`);
    const mode = ["stack", "sides", "bar", "range", "icons", "split"].includes(this._config.hybrid_fill) ? this._config.hybrid_fill : "icons";
    if (mode === "stack") return box(`bottom:50%;width:100%;background:${rest(G)}`) + box(`top:50%;width:100%;background:${rest(A)}`) + box(`bottom:50%;width:${cl(soc)}%;background:${G}`, charge) + box(`top:50%;width:${cl(fuel)}%;background:${fc(fuel)}`);
    if (mode === "sides") return box(`width:50%;background:${rest(G)}`) + box(`left:50%;right:0;background:${rest(A)}`) + box(`width:${cl(soc) / 2}%;background:${G}`, charge) + box(`left:auto;right:0;width:${cl(fuel) / 2}%;background:${fc(fuel)}`);
    if (mode === "bar") return `<div class="vfb" style="right:calc(50% + 3px)"><i style="width:${cl(soc)}%;background:${G}"></i></div><div class="vfb" style="left:calc(50% + 3px)"><i style="width:${cl(fuel)}%;background:${fc(fuel)}"></i></div>`;
    if (mode === "range" && m.rangeE != null && m.rangeF != null && soc > 0 && fuel > 0) {
      const maxE = m.rangeE / (soc / 100), maxF = m.rangeF / (fuel / 100), tot = maxE + maxF;
      const wE = (m.rangeE / tot) * 100, wF = (m.rangeF / tot) * 100;
      return box(`width:100%;background:${rest(A)}`) + box(`width:${wE}%;background:${G}`, charge) + box(`left:${wE}%;width:${wF}%;background:${fc(fuel)}`);
    }
    const icons = mode === "icons";
    const out = [box(`width:calc(50% - 1px);background:${rest(G)}`), box(`left:calc(50% + 1px);right:0;background:${rest(A)}`),
      box(`width:calc(${cl(soc) / 2}% - 1px);background:${G}`, charge), box(`left:calc(50% + 1px);width:${cl(fuel) / 2}%;background:${fc(fuel)}`)];
    if (!icons) out.push(box("left:50%;width:2px;margin-left:-1px;background:var(--hc-deep)"));
    else out.push(`<span class="vfl" style="right:calc(50% + 8px)">${ic(m.charging ? "bolt" : "battery", 13, 2)}${Math.round(soc)} %</span><span class="vfl" style="left:calc(50% + 8px)">${ic("fuel", 13, 2)}${Math.round(fuel)} %</span>`);
    return out.join("");
  },
  // Druckfortschritt als Hintergrund in derselben Art
  _vpPrintFill(m) {
    const c = m.pstatus === "pause" ? (this._rondoMode() ? RONDO_COLORS.fuel : VP_FUEL) : "var(--hc-accent)";
    return `<div class="vf" style="width:100%;background:color-mix(in srgb,${c} 18%,transparent)"></div><div class="vf hc-pb" style="width:${Math.max(0, Math.min(100, m.progress))}%;background:${c}"></div>`;
  },
  _vpCompactRight(m, T) {
    const n = (v, u) => `${esc(vpFmt(v, 0, this.lang))}<span class="u">&nbsp;${u}</span>`;
    const sep = '<span class="u">&nbsp;·&nbsp;</span>';
    if (m.profile === "vehicle") {
      if (m.opens?.some((o) => o.open)) return `<span class="val vt" style="color:var(--hc-warn)">${ic("alert", 16, 2)}</span>`;
      const out = [];
      const iconsMode = m.drive === "phev" && m.soc != null && m.fuel != null && this._config.compact_progress !== "none" && (!this._config.hybrid_fill || this._config.hybrid_fill === "icons");
      if (iconsMode) return m.range != null ? `<span class="val vt vpv">${n(m.range, "km")}</span>` : "";
      if (m.drive !== "ice" && m.soc != null) out.push(`${ic(m.charging ? "bolt" : "battery", 15, 2)}${n(m.soc, "%")}`);
      if (m.drive !== "ev" && (m.fuel != null || m.fuelL != null)) out.push(`${ic("fuel", 15, 2)}${m.fuel != null ? n(m.fuel, "%") : n(m.fuelL, "l")}`);
      const s = out.join("&nbsp;");
      return s || m.range != null ? `<span class="val vt vpv">${s}${m.range != null ? `${s ? sep : ""}${n(m.range, "km")}` : ""}</span>` : "";
    }
    const ps = m.pstatus;
    if (ps === "finished") return "";
    if (ps === "error") return `<span class="val vt" style="color:var(--hc-bad)">${ic("alert", 16, 2)}</span>`;
    if (ps === "pause") return `<span class="val vt">${ic("pause", 15, 2.4)}${m.progress != null ? `<span class="hc-pct">${Math.round(m.progress)} %</span>` : ""}</span>`;
    if (m.running && m.remaining != null) return `<span class="val vt vpv">${ic("flag", 15, 2)}<span class="hc-rem">${esc(fmtDur(m.remaining, this.lang))}</span>${m.progress != null ? `${sep}<span class="hc-pct">${Math.round(m.progress)} %</span>` : ""}</span>`;
    if (m.running && m.progress != null) return `<span class="val vt"><span class="hc-pct">${Math.round(m.progress)} %</span></span>`;
    return "";
  },
  _vpCompact(m, T) {
    const icon = TYPE_META[m.type]?.icon || "generic";
    const active = m.profile === "vehicle" ? (m.charging || m.climateOn || m.opens?.some((o) => o.open)) : (m.running || ["finished", "error"].includes(m.pstatus));
    const done = m.pstatus === "finished";
    const cp = ["bar", "fill", "both", "none"].includes(this._config.compact_progress) ? this._config.compact_progress : "fill";
    const prog = m.profile === "printer" && m.running && m.progress != null;
    const fill = prog && (cp === "fill" || cp === "both") ? this._vpPrintFill(m) : "";
    const bar = prog && (cp === "bar" || cp === "both") ? `<div class="pbar ${m.pstatus === "pause" ? "paused" : ""}"><i style="width:${m.progress}%"></i></div>` : "";
    const vfill = m.profile === "vehicle" && cp !== "none" ? this._vpCarFill(m) : "";
    const filled = (vfill && !(m.drive === "phev" && this._config.hybrid_fill === "bar")) || fill;
    const cam = m.camera ? `<div class="qs"><button class="qb" data-act="cam" aria-label="${esc(T.camera)}">${ic("camera", 18)}</button></div>` : "";
    return `<div class="pill compact vpc ${filled ? "vfill" : ""}" data-act="tap" role="button" tabindex="0" ${done ? 'style="box-shadow:inset 0 0 0 2px var(--hc-accent)"' : ""}>${fill}${bar}${vfill}
      <div class="ico ${active ? "" : "idle"}" ${done ? 'style="background:var(--hc-accent);color:#141414"' : ""}>${ic(done ? "check" : icon, 22, done ? 2.2 : 1.8)}</div>
      <div class="txt"><span class="name">${esc(m.name)}</span><span class="state hc-state">${esc(m.statusText || "")}</span></div>${this._vpCompactRight(m, T)}${m.profile === "printer" && this._config.sub_buttons !== false ? cam : ""}</div>`;
  },
  _vpHeader(m, T) {
    const icon = TYPE_META[m.type]?.icon || "generic";
    const off = m.pstatus === "offline";
    let btn = "";
    if (m.profile === "vehicle" && m.lock?.entity && m.lock.ctl) btn = `<button class="sub ${m.lock.state === "locked" ? "on" : ""}" data-act="vlock" aria-label="${esc(m.lock.state === "locked" ? T.v_unlock : T.v_lock)}" title="${esc(m.lock.state === "locked" ? T.v_unlock : T.v_lock)}">${ic(m.lock.state === "locked" ? "lock" : "unlock", 18, 2)}</button>`;
    if (m.profile === "printer" && m.light) btn = `<button class="sub ${m.light.on ? "on" : ""}" data-act="light" aria-label="${esc(T.light)}" ${m.light.control ? "" : "disabled"}>${ic("bulb", 18)}</button>`;
    return `<div class="pill" style="cursor:default"><div class="ico ${off ? "off" : ""}">${ic(icon, 22)}</div>
      <div class="txt"><span class="name">${esc(m.name)}</span><span class="state hc-state">${esc(m.statusText || "")}</span></div>${this._badge(m, T)}${btn}</div>`;
  },
  _vp_banner(m, T) { return this._m_banner(m, T); },
  _vp_hero(m, T, color) {
    const L = this.lang;
    const tile = (label, v, unit, cls = "", icon = "") => `<div class="vtile ${cls}"><span class="lbl">${icon ? ic(icon, 13, 2) : ""}${esc(label)}</span><span class="v">${v}${unit ? ` <small>${esc(unit)}</small>` : ""}</span></div>`;
    if (m.profile === "printer") {
      const info = [];
      const ps = m.pstatus;
      if (m.running) {
        if (m.remaining != null) info.push(`<div><div class="lbl">${esc(T.remaining)}</div><div class="big hc-rem">${esc(fmtDur(m.remaining, L))}</div></div>`);
        if (m.end) info.push(`<div><div class="lbl">${esc(T.ends)}</div><div class="mid hc-end">${fmtClock(m.end)}</div></div>`);
        if (m.layer != null) info.push(`<div><div class="lbl">${esc(T.p_layer)}</div><div class="mid"><span class="hc-layer">${m.layer}</span>${m.layers ? ` <span class="lbl">/ ${m.layers}</span>` : ""}</div></div>`);
        if (m.progress != null) info.push(`<div><div class="lbl">${esc(T.p_progress)}</div><div class="mid hc-pct">${Math.round(m.progress)} %</div></div>`);
        if (m.phase) info.push(`<div><div class="lbl">${esc(T.phase)}</div><div class="mid">${esc(m.phase)}</div></div>`);
      } else {
        if (m.job) info.push(`<div><div class="lbl">${esc(T.p_last)}</div><div class="mid">${esc(m.job)}</div></div>`);
        if (ps === "finished" && m.elapsed) info.push(`<div><div class="lbl">${esc(T.p_duration)}</div><div class="mid">${esc(fmtDur(m.elapsed, L))}</div></div>`);
        if (m.weight || m.length) info.push(`<div><div class="lbl">${esc(T.p_material)}</div><div class="mid">${[m.weight ? `${vpFmt(m.weight, 0, L)} g` : "", m.length ? `${vpFmt(m.length, 1, L)} m` : ""].filter(Boolean).join(" · ")}</div></div>`);
        if (!info.length) info.push(`<div><div class="mid">${esc(m.statusText)}</div></div>`);
        if (m.hours) info.push(`<div><div class="lbl">${esc(T.p_hours)}</div><div class="mid">${vpFmt(m.hours / 3600, 0, L)} h</div></div>`);
      }
      const col = ps === "finished" ? "var(--hc-ok)" : ps === "error" ? "var(--hc-bad)" : ps === "pause" ? "var(--hc-warn)" : color;
      const inner = m.cover ? `<img class="vcover" src="${esc(m.cover)}" alt="" onerror="this.style.display='none'">` : vpPrinterArt(col, ps === "finished" ? 100 : m.progress);
      const temps = (m.temps || []).map((t, i) => tile(t.label, `<span class="hc-t${i}">${Math.round(t.cur)}</span>`, t.tgt ? `/ ${Math.round(t.tgt)} °C` : "°C", t.act ? "act" : "", t.k === "bed" ? "bed" : t.k === "chamber" ? "chamber" : "nozzle")).join("");
      return `<div class="box"><div class="hero"><div class="ring">${this._vpRing(m.ringPct, col)}<div class="inner ${m.running && ps !== "pause" ? "" : "paused"}" style="display:grid;place-items:center">${inner}</div></div><div class="info">${info.join("")}</div></div>${temps ? `<div class="vgrid">${temps}</div>` : ""}</div>`;
    }
    // Fahrzeug
    const G = "var(--hc-ok)", A = this._rondoMode() ? RONDO_COLORS.fuel : VP_FUEL;
    const ice = m.drive === "ice", phev = m.drive === "phev";
    const outer = ice ? m.fuel : m.soc;
    const ring = this._vpRing(outer, ice ? A : color, { p2: phev && m.fuel != null ? m.fuel : null, col2: A, target: !ice && m.target != null && m.target < 100 ? m.target : null });
    const inner = m.picture ? `<img class="vpic" src="${esc(m.picture)}" alt="" onerror="this.style.display='none';this.nextElementSibling.style.display=''"><span style="display:none">${vpCarArt(ice ? A : color, m)}</span>` : vpCarArt(ice ? A : color, m);
    const info = [];
    const km = (v) => `${vpFmt(v, 0, L)} km`;
    if (m.charging) {
      info.push(`<div><div class="lbl">${esc(T.v_battery)}</div><div class="big">${m.soc != null ? `${Math.round(m.soc)} %` : "–"}</div>${m.target != null ? `<div class="lbl">${esc(T.v_target)} ${Math.round(m.target)} %</div>` : ""}</div>`);
      if (m.rangeE != null || m.range != null) info.push(`<div><div class="lbl">${esc(T.v_range)}</div><div class="mid">${km(m.rangeE ?? m.range)}</div></div>`);
      if (m.chargeEnd) info.push(`<div><div class="lbl">${esc(T.v_charge_done)}</div><div class="mid"><span class="hc-vend">${fmtClock(new Date(m.chargeEnd))}</span>${m.chargeLeft ? ` <span class="lbl">· <span class="hc-rem">${esc(fmtDur(m.chargeLeft, L))}</span></span>` : ""}</div></div>`);
    } else {
      if (m.range != null) info.push(`<div><div class="lbl">${esc(phev ? T.v_range_total : T.v_range)}</div><div class="big">${km(m.range)}</div></div>`);
      if (phev) info.push(`<div class="vsplit"><div><div class="lbl"><span class="dot" style="background:${color}"></span>${esc(T.v_battery)}</div><div class="mid">${m.soc != null ? `${Math.round(m.soc)} %` : "–"}</div>${m.rangeE != null ? `<div class="lbl">${km(m.rangeE)}</div>` : ""}</div><div><div class="lbl"><span class="dot" style="background:${A}"></span>${esc(T.v_tank)}</div><div class="mid">${m.fuel != null ? `${Math.round(m.fuel)} %` : m.fuelL != null ? `${vpFmt(m.fuelL, 0, L)} l` : "–"}</div>${m.rangeF != null ? `<div class="lbl">${km(m.rangeF)}</div>` : ""}</div></div>`);
      else if (ice) info.push(`<div><div class="lbl">${esc(T.v_tank)}</div><div class="${m.range == null ? "big" : "mid"}">${m.fuel != null ? `${Math.round(m.fuel)} %` : m.fuelL != null ? `${vpFmt(m.fuelL, 0, L)} l` : "–"}</div></div>`);
      else info.push(`<div><div class="lbl">${esc(T.v_battery)}</div><div class="${m.range == null ? "big" : "mid"}">${m.soc != null ? `${Math.round(m.soc)} %` : "–"}</div></div>`);
      if (m.odo != null) info.push(`<div><div class="lbl">${esc(T.v_odo)}</div><div class="mid">${km(m.odo)}</div></div>`);
    }
    const tiles = (m.tiles || []).map((t) => tile(t.label, esc(t.value), t.unit)).join("");
    const heroHtml = `<div class="hero"><div class="ring">${ring}<div class="inner" style="display:grid;place-items:center">${inner}</div></div><div class="info">${info.join("")}</div></div>`;
    const rest = `${tiles ? `<div class="vgrid vg2">${tiles}</div>` : ""}`;
    const loc = m.loc;
    if (!loc || loc.lat == null || this._config.map === false) return `<div class="box">${heroHtml}${rest}</div>`;
    const body = heroHtml;
    // Karte hinter dem Ring, oben und unten weich auslaufend; das Kartensymbol vergrößert sie und blendet die Navigation ein
    const big = !!this._ui.mapBig;
    const gs = this._glassNow?.style, bright = ["light", "frosted_light"].includes(gs) || (!gs && this._hass?.themes?.darkMode === false);
    const black = ["oled", "mirror"].includes(gs);
    const ms = Math.min(6, Math.max(1, parseInt(this._config.map_style, 10) || 2));
    vpTileToken(this._hass, () => { this._sig = ""; this._update(true); });
    const addr = loc.addr || (this._config.map_address !== false ? vpAddress(loc.lat, loc.lon, L, () => { this._sig = ""; this._update(true); }) : null);
    const dkm = loc.homeKm != null && loc.homeKm >= 0.2 ? `${vpFmt(loc.homeKm, loc.homeKm < 10 ? 1 : 0, L)} km ${L === "de" ? "von Zuhause" : "from home"}` : "";
    const nav = `<a class="vnav" href="https://www.google.com/maps/dir/?api=1&destination=${loc.lat},${loc.lon}" target="_blank" rel="noopener" tabindex="${big ? 0 : -1}">${ic("navigate", 16, 2.2)}${esc(T.v_navigate)}</a>`;
    // Gestrichelter Weg von Zuhause zum Auto (nur in der großen Karte)
    let route = "", vs = 1.22;
    if (loc.home && loc.homeKm >= 0.2) {
      const [ax, ay] = vpPx(loc.lat, loc.lon, 15), [hx, hy] = vpPx(loc.home.lat, loc.home.lon, 15);
      // so weit herauszoomen, dass Zuhause noch in die große Karte passt (bis zur Hälfte)
      const fx = Math.abs(hx - ax) > 1 ? 150 / Math.abs(hx - ax) : 9, fy = Math.abs(hy - ay) > 1 ? 82 / Math.abs(hy - ay) : 9;
      vs = Math.max(0.5, Math.min(1.22, fx, fy));
      const dx = (hx - ax) * vs, dy = (hy - ay) * vs, len = Math.hypot(dx, dy), ang = (Math.atan2(dy, dx) * 180) / Math.PI;
      const cl = Math.min(len, 900);
      route = `<span class="vroute" style="width:${Math.round(cl)}px;transform:rotate(${ang.toFixed(1)}deg)"></span>${len < 900 ? `<span class="vhome" style="left:calc(50% + ${Math.round(dx)}px);top:calc(50% + ${Math.round(dy)}px)">${ic("home", 14, 2.2)}</span>` : ""}`;
    }
    const acc = m.drive === "ice" ? `--hc-accent:${this._rondoMode() ? RONDO_COLORS.fuel : VP_FUEL}` : "";
    this._mapVs = vs;
    const de = L === "de";
    // Große Karte frei bedienen: zoomen und verschieben (eigene Mitte, Kacheln in passender Stufe)
    const N = big ? this._ui.mapNav : null;
    let mapIn = vpMapTiles(loc.lat, loc.lon, 15, this._hass, 76), over = "";
    if (N) {
      const [ax, ay] = vpPx(loc.lat, loc.lon, N.z), P = (wx, wy) => [Math.round((wx - N.x) * N.s), Math.round((wy - N.y) * N.s)], [cx2, cy2] = P(ax, ay);
      mapIn = `<div class="vtl" style="transform:scale(${N.s.toFixed(4)})">${vpMapTilesAt(N.x, N.y, N.z, this._hass)}</div>`;
      let r = "";
      if (loc.home && loc.homeKm >= 0.2) { const [hx, hy] = vpPx(loc.home.lat, loc.home.lon, N.z), [h2, v2] = P(hx, hy); r = `<svg class="vrn" width="2" height="2" aria-hidden="true"><line x1="${h2}" y1="${v2}" x2="${cx2}" y2="${cy2}"/></svg><span class="vhome vhn" style="left:calc(50% + ${h2}px);top:calc(50% + ${v2}px)">${ic("home", 14, 2.2)}</span>`; }
      over = `<div class="vol">${r}<span class="vmk vmkn" style="left:calc(50% + ${cx2}px);top:calc(50% + ${cy2}px)" aria-hidden="true"><i></i><b>${vpCarGlyph(26)}</b></span></div>`;
    }
    const zoom = `<div class="vzoom"><button data-act="vmz" data-d="1" aria-label="${de ? "Vergrößern" : "Zoom in"}">${ic("plus", 18, 2.2)}</button><button data-act="vmz" data-d="-1" aria-label="${de ? "Verkleinern" : "Zoom out"}">${ic("minus", 18, 2.2)}</button><button data-act="vmc" aria-label="${de ? "Auto in die Mitte" : "Centre on car"}">${ic("pin", 17, 2.2)}</button></div>`;
    return `<div class="vmapwrap ms${ms} ${big ? "big" : ""} ${N ? "nav" : ""}" style="--vs:${vs.toFixed(3)};${acc}"><div class="box vmapbox ${black ? "black" : ""} ${bright ? "bright" : ""}">
      <div class="vmapw" aria-hidden="true"><div class="vmaph"><div class="vmap">${mapIn}</div><div class="vtint"></div></div></div>
      ${over}${route}<span class="vmk vmko" aria-hidden="true"><i></i><b>${vpCarGlyph(26)}</b></span>${zoom}
      <div class="vaddr"><b>${esc(loc.name || T.v_location)}</b>${addr || dkm ? `<span class="lbl">${esc(addr || "")}${dkm ? `<span class="vbigonly">${addr ? " · " : ""}${esc(dkm)}</span>` : ""}</span>` : ""}</div>
      <div class="vmbody">${body}</div>
      <div class="vmapbar">${nav}<span class="vosm">© OpenStreetMap</span><button class="sub small vmapbtn ${big ? "on" : ""}" data-act="vmapx" aria-label="${esc(T.v_map)}"><span class="im">${ic("map", 18, 2)}</span><span class="ix">${ic("close", 18, 2)}</span></button></div>
    </div>${rest ? `<div class="vrestc"><div><div class="box">${rest}</div></div></div>` : ""}</div>`;
  },
  _vp_charge(m, T) {
    if (m.profile !== "vehicle" || m.demo || m.drive === "ice") return "";
    const C = wbConf(this._config); if (!C) return "";
    const h = this._hass, L = this.lang, de = L === "de", now = Date.now(), E = wbState(h, C, m, now, L); if (!E) return "";
    const clock = (x) => fmtClock(new Date(x)), day = (x) => `${new Date(x).toDateString() === new Date(now).toDateString() ? "" : `${new Date(x).toLocaleDateString(de ? "de-DE" : "en-US", { weekday: "short" })} `}${clock(x)}`;
    const went = this._ui.wbWent && now - this._ui.wbWent.at < 45000 && (this._ui.wbWent.k === "go" ? !E.run : E.run) ? this._ui.wbWent : null;
    const act = E.run ? (E.stop ? "end" : null) : E.go ? "go" : null, ask = this._ui.wbAsk && this._ui.wbAsk === act ? act : null;
    const q = E.q, hm = (x) => `${Math.floor(x / 3600)}:${String(Math.floor((x % 3600) / 60)).padStart(2, "0")}`;
    if (ask) {
      const cmp = ask === "go" && q?.ct !== undefined && q.nowCt !== undefined && q.from > now ? `<div class="wbcmp"><div><small>${de ? "Jetzt" : "Now"}</small><b>${vpFmt(q.nowCt, 1, L)} ct</b>${q.nowCost !== undefined ? `<small>${de ? "ca." : "approx."} ${vpFmt(q.nowCost, 2, L)} €</small>` : ""}</div><div class="ok"><small>${de ? "Ab" : "From"} ${day(q.from)}</small><b>${vpFmt(q.ct, 1, L)} ct</b>${q.cost !== undefined ? `<small>${de ? "ca." : "approx."} ${vpFmt(q.cost, 2, L)} €</small>` : ""}</div></div>` : "";
      return `<div class="box vwb"><div class="wbq" role="alertdialog"><b>${ask === "go" ? (de ? "Jetzt sofort laden?" : "Charge right now?") : de ? "Laden beenden?" : "Stop charging?"}</b>${cmp}
        <div class="wbtwo"><button data-act="wbno">${ask === "end" ? (de ? "Weiter laden" : "Keep charging") : q ? (de ? "Beim Plan bleiben" : "Keep the plan") : de ? "Zurück" : "Back"}</button><button class="${ask === "go" ? "go" : "yes"}" data-act="wbyes">${ask === "go" ? ic("bolt", 18, 2.2) : ""}${ask === "go" ? (de ? "Jetzt laden" : "Charge now") : de ? "Ja, beenden" : "Yes, stop"}</button></div></div></div>`;
    }
    const title = went ? (went.k === "go" ? (de ? "Startet …" : "Starting …") : went.k === "end" ? (de ? "Wird beendet …" : "Stopping …") : de ? "Wird geplant …" : "Planning …") : E.title;
    const text = went ? (went.k === "go" ? (de ? "Die Wallbox wird eingeschaltet" : "Switching on the wallbox") : went.k === "end" ? (de ? "Die Wallbox wird ausgeschaltet" : "Switching off the wallbox") : de ? "Günstige Stunden werden gesucht" : "Looking for cheap hours") : E.text;
    const head = `<div class="wbst"><span class="wbsym ${went ? "pulse" : ""}">${ic(went ? (went.k === "end" ? "stop" : "bolt") : E.icon, 20, 2.2)}</span><div class="wbtx"><b>${esc(title)}</b><small>${esc(text)}</small></div></div>`;
    let body = "";
    if (E.run && C.time && (E.max || E.fee)) { const top = Math.max(E.max || 0, E.fee || 0); body += `<div class="wblim"><div><small>${de ? "Dauer" : "Duration"}</small><b>${hm(E.dur)}${E.own && E.max ? ` ${de ? "von höchstens" : "of at most"} ${hm(E.max)}` : ""} ${de ? "Std." : "h"}</b></div><i><u style="width:${Math.min(100, (E.dur / top) * 100)}%"></u>${E.fee ? `<em style="left:calc(${(E.fee / top) * 100}% - 3px)"></em>` : ""}</i>${E.fee ? `<small style="text-align:right">${de ? "Blockiergebühr ab" : "Idle fee from"} ${hm(E.fee)}</small>` : ""}</div>`; }
    if (!E.run && ["plan", "soon", "price"].includes(E.m) && E.p?.length) {
      const p = E.p, g = wbGrid(p), end = E.by ?? now + 432e5, l = p.filter(([a], i) => (p[i + 1]?.[0] ?? a + g) > now && a < end).slice(0, 240);
      if (l.length >= 4) { const W = 336, B = 70, lo = Math.min(0, ...l.map((x) => x[1])), hi = Math.max(1, ...l.map((x) => x[1])), y = (v) => B - ((v - lo) / (hi - lo)) * B, w = W / l.length, far = end - now > 864e5, at = (x) => `${far ? `${new Date(x).toLocaleDateString(de ? "de-DE" : "en-US", { weekday: "short" })} ` : ""}${clock(x)}`;
        body += `<div class="wbch"><svg viewBox="0 0 ${W} ${B}" preserveAspectRatio="none" aria-hidden="true">${l.map(([a, v], i) => `<rect x="${(i * w + 0.5).toFixed(1)}" y="${Math.min(y(v), y(0)).toFixed(1)}" width="${Math.max(0.6, w - 1).toFixed(1)}" height="${Math.max(1, Math.abs(y(v) - y(0))).toFixed(1)}" rx="1.4" class="${q && a >= q.from - 1 && a < q.to ? "on" : ""}"/>`).join("")}</svg><div><span>${at(l[0][0])}</span><span>${at(l[l.length >> 1][0])}</span><span>${at(Math.min(end, l[l.length - 1][0] + g))}</span></div></div>`; }
    }
    if (!E.run && E.by && C.by && E.m !== "skip") {
      const x = new Date(E.by), dated = (C.by.split(".")[0] === "datetime") || !!h.states[C.by]?.attributes?.has_date;
      if (dated) body += `<div class="wbdays">${[[de ? "Heute" : "Today", 0], [de ? "Morgen" : "Tomorrow", 1], [de ? "Übermorgen" : "Day after", 2]].map(([n, k]) => { const yd = new Date(now); yd.setDate(yd.getDate() + k); yd.setHours(x.getHours(), x.getMinutes(), 0, 0); const on = yd.toDateString() === x.toDateString(); return `<button aria-pressed="${on}" data-act="wbday" data-d="${k}" ${+yd <= now && !on ? "disabled" : ""}>${esc(n)}<small>${yd.toLocaleDateString(de ? "de-DE" : "en-US", { weekday: "short", day: "2-digit", month: "2-digit" })}</small></button>`; }).join("")}</div>`;
      body += `<div class="wbstp"><span>${de ? "Fertig bis" : "Ready by"}</span><button class="rb" data-act="wbby" data-step="-1" aria-label="−">${ic("minus", 16, 2.2)}</button><b>${clock(E.by)}</b><button class="rb" data-act="wbby" data-step="1" aria-label="+">${ic("plus", 16, 2.2)}</button></div>`;
    }
    const skip = C.skip && !E.run && ["plan", "soon", "price", "skip"].includes(E.m);
    const cheap = !skip && C.cheap && !E.run && !q;
    const btn = [];
    if (act) btn.push(`<button class="${act === "go" ? "go" : ""}" data-act="wbact">${ic(act === "go" ? "bolt" : "stop", 18, 2.2)}${act === "go" ? (de ? "Jetzt laden" : "Charge now") : de ? "Laden beenden" : "Stop charging"}</button>`);
    if (skip) btn.push(`<button data-act="wbskip">${E.m === "skip" ? (de ? "Doch planen" : "Plan anyway") : de ? "Heute nicht" : "Not today"}</button>`);
    if (cheap) btn.push(`<button data-act="wbcheap">${ic("leaf", 18, 2)}${de ? "Wenn günstig" : "When cheap"}</button>`);
    const set = [C.auto, C.max, C.log].some(Boolean) && customElements.get("rondo-charge");
    if (set) btn.push(`<button class="cog ${this._ui.wbSet ? "on" : ""}" data-act="wbset" aria-label="${de ? "Einstellungen" : "Settings"}">${ic("tune", 18, 2)}</button>`);
    return `<div class="box vwb">${head}${body}${btn.length ? `<div class="wbtwo">${btn.join("")}</div>` : ""}${set && this._ui.wbSet ? `<div class="wbset"></div>` : ""}</div>`;
  },
  _vp_alerts(m, T) {
    if (m.profile !== "vehicle") return "";
    const L = this.lang, ice = m.drive === "ice";
    // Meldungen: rote Felder für alles, was offen ist, sonst eine grüne Zeile
    const de = L === "de", warns = [], infos = [], okParts = [];
    const field = (cls, icon, title, sub) => `<div class="val ${cls}"><span class="i">${ic(icon, 18, 2.2)}</span><div class="t"><b>${esc(title)}</b>${sub ? `<small>${esc(sub)}</small>` : ""}</div></div>`;
    if (m.lock?.state) { if (m.lock.state === "locked") okParts.push(T.v_locked); else warns.push(field("bad", "unlock", T.v_unlocked, m.loc?.homeKm != null && m.loc.homeKm >= 0.2 ? (de ? "Auto steht nicht zuhause" : "Car is away from home") : "")); }
    const grp = (parts) => m.opens.filter((o) => parts.includes(o.part));
    const pn = (o) => (o.part === "door" && o.pos ? T[`v_p_${o.pos}`] : T[`v_p_${o.part}`]);
    const closed = [];
    [["door", "vdoor", T.v_doors_closed], ["window", "vwin", T.v_windows_closed], ["trunk", "vtrunk", T.v_trunk_closed], ["hood", "vtrunk", T.v_hood_closed], ["roof", "vwin", T.v_roof_closed]].forEach(([p, icn, okT]) => {
      const list = grp([p]); if (!list.length) return;
      const op = list.filter((o) => o.open);
      if (!op.length) { closed.push(p); return; }
      warns.push(field("bad", icn, op.length === 1 ? T.v_open.replace("{p}", pn(op[0])) : T.v_open.replace("{p}", `${op.length}× ${T[`v_p_${p}`]}`), op.length > 1 ? op.map(pn).join(", ") : ""));
    });
    if (closed.length) { const names = { door: de ? "Türen" : "doors", window: de ? "Fenster" : "windows", trunk: de ? "Kofferraum" : "trunk", hood: de ? "Motorhaube" : "hood", roof: de ? "Dach" : "roof" }, n = closed.map((k) => names[k]); okParts.push(`${n.length > 1 ? `${n.slice(0, -1).join(", ")} ${de ? "und" : "and"} ${n[n.length - 1]}` : n[0]} ${de ? "zu" : "closed"}`); }
    if (m.charging) okParts.push(T.v_charging); else if (m.plugged && !ice) okParts.push(T.v_plugged);
    if (m.climateOn) okParts.push(T.v_climate_on);
    for (const x of m.alertsX || []) (x.lvl === "bad" ? warns : infos).push(field(x.lvl === "bad" ? "bad" : "info", x.icon, x.title, x.sub));
    const top = warns.length ? `<div class="valerts">${warns.join("")}${infos.join("")}</div>${okParts.length ? `<div class="vokline">${esc(okParts.join(" · "))}</div>` : ""}` : okParts.length ? `<div class="valerts">${field("good", "check", de ? "Alles in Ordnung" : "All good", okParts.join(" · "))}${infos.join("")}</div>` : "";
    return top ? `<div class="box vabox">${top}</div>` : "";
  },
  _vp_data(m, T) {
    if (m.profile !== "vehicle" || m.demo) return "";
    const L = this.lang, de = L === "de", open = this._ui.vgrp || {}, D = m.data || {}, trips = m.trips || [];
    const MDI = { route: "mdi:map-marker-path", fuel: "mdi:gas-station", gear: "mdi:cog", vdoor: "mdi:car-door", info: "mdi:information-outline" };
    const grp = (id, color, icon, title, sum, body) => `<div class="vdg ${open[id] ? "open" : ""}"><button class="vdgh" data-act="vgrp" data-g="${id}" aria-expanded="${!!open[id]}"><span class="ico">${customElements.get("ha-icon") ? `<ha-icon icon="${MDI[icon]}"></ha-icon>` : ic(icon, 18, 2.2)}</span><span class="t"><b>${esc(title)}</b><small>${esc(sum)}</small></span><span class="chev">${ic("chev", 18, 2.2)}</span></button>${open[id] ? `<div class="vdgb">${body}</div>` : ""}</div>`;
    const tile = (l, v, u) => `<div class="vtile"><span class="lbl">${esc(l)}</span><span class="v">${esc(v)}${u ? ` <small>${esc(u)}</small>` : ""}</span></div>`;
    const rows = (list) => `<div class="vdrows">${list.map((r) => `<div class="vdr ${r.avail ? "" : "na"}" data-act="vdmore" data-e="${esc(r.eid)}"><span>${esc(r.label)}</span><b>${esc(r.value)}</b></div>`).join("")}</div>`;
    const split = (list) => { const n = list.filter((r) => r.num).slice(0, 6), rest = list.filter((r) => !n.includes(r)); return `${n.length ? `<div class="vgrid vg2">${n.map((r) => tile(r.label, r.value.replace(new RegExp(`\\s*${r.unit.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}$`), ""), r.unit)).join("")}</div>` : ""}${rest.length ? rows(rest) : ""}`; };
    const parts = [];
    if (trips.length) {
      const sel = trips.find((x) => x.id === this._ui.vtrip) || trips[0], km = (v) => `${vpFmt(v, v < 100 ? 0 : 0, L)} km`, dur = (min) => (min >= 90 ? `${Math.floor(min / 60)}:${String(Math.round(min % 60)).padStart(2, "0")} ${de ? "Std." : "h"}` : `${Math.round(min)} min`);
      const sub = [sel.du != null ? dur(sel.du) : "", sel.sp != null ? `Ø ${vpFmt(sel.sp, 0, L)} km/h` : "", sel.wk != null ? `${vpFmt(sel.wk, 0, L)} km ${de ? "pro Woche" : "per week"}` : ""].filter(Boolean).join(" · ");
      const cons = [sel.cf != null ? tile(de ? "Verbrauch Benzin" : "Fuel use", vpFmt(sel.cf, 1, L), "l/100 km") : "", sel.ce != null ? tile(de ? "Verbrauch Strom" : "Power use", vpFmt(sel.ce, 1, L), "kWh/100 km") : "", sel.cg != null ? tile(de ? "Verbrauch Gas" : "Gas use", vpFmt(sel.cg, 1, L), "kg/100 km") : ""].filter(Boolean).join("");
      const body = `${trips.length > 1 ? `<div class="vdseg">${trips.map((x) => `<button class="${x === sel ? "on" : ""}" data-act="vtrip" data-t="${x.id}">${esc(x.label)}</button>`).join("")}</div>` : ""}<div class="vdtrip"><span class="km">${sel.km != null ? km(sel.km) : sel.wk != null ? km(sel.wk) : "–"}</span><span class="sub">${esc(sel.km == null && sel.wk != null ? (de ? "pro Woche" : "per week") : sub)}</span></div>${cons ? `<div class="vgrid vg2">${cons}</div>` : ""}`;
      const f = trips[0], mo = trips.find((x) => x.id === "month");
      parts.push(grp("trips", "#5aa9ff", "route", de ? "Fahrten" : "Trips", [f.km != null ? `${f.label.toLowerCase()} ${km(f.km)}` : "", mo && mo !== f && mo.km != null ? `${mo.label} ${km(mo.km)}` : ""].filter(Boolean).join(" · "), body));
    }
    const sumOf = (list) => list.slice(0, 2).map((r) => `${r.label} ${r.value}`).join(" · ");
    if (D.energy?.length) parts.push(grp("energy", "#ff8c3c", "fuel", de ? "Energie" : "Energy", sumOf(D.energy), split(D.energy)));
    if (D.tech?.length) parts.push(grp("tech", "#b79cff", "gear", de ? "Technik" : "Technical", sumOf(D.tech), split(D.tech)));
    if (D.body?.length) { const bad = D.body.filter((r) => /^(on|open|offen|geöffnet|unlocked|entriegelt)$/i.test(r.value)).length; parts.push(grp("body", "#62d18c", "vdoor", de ? "Türen, Fenster & Schlösser" : "Doors, windows & locks", `${D.body.length} ${de ? "Werte" : "values"}`, rows(D.body))); }
    if (D.misc?.length) parts.push(grp("misc", "#9a9da6", "info", de ? "Sonstiges" : "Other", sumOf(D.misc), rows(D.misc)));
    if (!parts.length) return "";
    const n = (D.energy?.length || 0) + (D.tech?.length || 0) + (D.body?.length || 0) + (D.misc?.length || 0);
    return `<div class="box vdata"><div class="vdhead"><b>${de ? "Alle Fahrzeugdaten" : "All vehicle data"}</b><small>${n} ${de ? "Werte" : "values"}</small></div>${parts.join("")}</div>`;
  },
  _vp_actions(m, T) {
    const b = [];
    if (m.profile === "printer") {
      const a = m.actions;
      if (m.pstatus === "pause" && a.resume) b.push(`<button class="abtn pri" data-act="resume">${ic("play", 18, 2.2)}${esc(T.p_resume)}</button>`);
      else if (m.running && a.pause) b.push(`<button class="abtn" data-act="pause">${ic("pause", 18, 2.4)}${esc(T.p_pause)}</button>`);
      if (m.running && a.stop) b.push(`<button class="abtn" data-act="pstop">${ic("stop", 18, 2.2)}${esc(T.p_cancel)}</button>`);
      if (m.pstatus === "finished" && m.timelapse?.url) b.push(`<button class="abtn" data-act="tlplay">${ic("play", 18, 2.2)}${esc(T.tl_play)}</button>`);
      return b.length ? `<div class="vacts">${b.join("")}</div>` : "";
    }
    if (m.lock?.entity && m.lock.ctl) b.push(`<button class="abtn" data-act="vlock">${ic(m.lock.state === "locked" ? "unlock" : "lock", 18, 2)}${esc(m.lock.state === "locked" ? T.v_unlock : T.v_lock)}</button>`);
    if (m.climate?.avail) b.push(`<button class="abtn ${m.climateOn ? "pri" : ""}" data-act="vclimate">${ic("fan", 18, 2)}${esc(T.v_climate)}</button>`);
    if (m.wallbox && !wbConf(this._config)) {
      const w = m.wallbox, on = w.cheap?.on, time = (x) => { const d = new Date(x), o = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date().setHours(0, 0, 0, 0)) / 864e5); return `${o ? `${d.toLocaleDateString(this.lang === "de" ? "de-DE" : "en-US", { weekday: "short" })} ` : ""}${fmtClock(d)}`; };
      if (w.cheap) b.unshift(`<button class="abtn ${on ? "pri" : ""}" data-act="vcheap" aria-pressed="${on}">${ic(on ? "check" : "leaf", 18, 2)}${esc(w.cheap.at ? T.v_wb_from.replace("{t}", time(w.cheap.at)) : T.v_wb_cheap)}</button>`);
      if (w.act) b.unshift(`<button class="abtn ${on ? "" : "pri"}" data-act="vwallbox">${ic(w.act === "stop" ? "stop" : "bolt", 18, 2)}${esc(w.act === "stop" ? T.v_wb_stop : T.v_wb_start)}</button>`);
    }
    else if (m.chargeSw?.avail && m.drive !== "ice") b.push(`<button class="abtn ${m.chargeSw.on ? "pri" : ""}" data-act="vcharge">${ic(m.chargeSw.on ? "stop" : "bolt", 18, 2)}${esc(m.chargeSw.on ? T.v_charge_stop : T.v_charge_start)}</button>`);
    const row = b.length ? `<div class="vacts">${b.slice(0, 3).join("")}</div>` : "";
    const tgt = m.targetCtl ? `<div class="box" style="gap:10px"><div class="vsec"><span class="lbl">${esc(T.v_charge_target)}</span><div class="vstep"><button class="stepbtn" data-act="vtarget" data-step="-1" aria-label="−">${ic("minus", 16, 2.2)}</button><b style="min-width:52px;text-align:center">${Math.round(m.target)} %</b><button class="stepbtn" data-act="vtarget" data-step="1" aria-label="+">${ic("plus", 16, 2.2)}</button></div></div><div class="vbar"><i style="width:${m.soc ?? 0}%;background:var(--hc-accent)"></i><span class="tg" style="left:${m.target}%"></span></div></div>` : "";
    const more = m.buttons?.length ? `<div class="vchips">${m.buttons.map((x, i) => `<button class="chip" data-act="vbtn" data-i="${i}">${ic("play", 14, 2)}${esc(x.label)}</button>`).join("")}</div>` : "";
    return row + tgt + more;
  },
  _vp_location(m, T) {
    if (!m.loc || (m.loc.lat != null && this._config.map !== false)) return "";
    return `<div class="box" style="gap:6px"><div class="vrow"><span style="color:#4fb7ff">${ic("pin", 20, 2)}</span><div class="t"><b>${esc(m.loc.name || "–")}</b>${m.loc.addr ? `<span class="lbl">${esc(m.loc.addr)}</span>` : `<span class="lbl">${esc(T.v_location)}</span>`}</div><button class="sub small" data-act="vmap">${esc(T.v_map)}</button></div></div>`;
  },
  _vp_service(m, T) {
    if (!m.service?.length) return "";
    const L = this.lang;
    const rows = m.service.map((s) => {
      const d = s.days;
      const when = d == null ? "" : d === 0 ? T.v_today : d > 0 ? T.v_due_in.replace("{d}", vpFmt(d, 0, L)) : T.v_due_over.replace("{d}", vpFmt(-d, 0, L));
      const date = s.date ? new Date(s.date).toLocaleDateString(L === "de" ? "de-DE" : "en-GB") : "";
      const sub = [when, s.km ? T.v_due_km.replace("{k}", vpFmt(s.km, 0, L)) : "", d != null && d > 0 ? date : ""].filter(Boolean).join(" · ");
      return `<div class="val ${s.due ? "bad" : s.soon ? "soon" : "good"}"><span class="i">${ic(s.kind === "oil" ? "wrench" : "service", 18, 2.2)}</span><div class="t"><b>${esc(s.label)}</b><small>${esc(sub)}</small></div></div>`;
    }).join("");
    return `<div class="box vabox"><span class="lbl">${esc(T.v_service)}</span><div class="valerts">${rows}</div></div>`;
  },
  _vp_filament(m, T) {
    const groups = (m.filament || []).filter((gr) => gr.slots.some((s) => s.color));
    if (!groups.length) return "";
    return groups.map((gr) => {
      const meta = [gr.temp != null ? `${vpFmt(gr.temp, 0, this.lang)} °C` : "", gr.hum != null ? `${vpFmt(gr.hum, 0, this.lang)} %` : ""].filter(Boolean).join(" · ");
      const slots = gr.slots.map((s) => `<div class="vslot ${s.active ? "act" : ""} ${s.color ? "" : "empty"}"><div class="vsw" style="background:${s.color || "transparent"}">${s.color && s.remain != null ? `<i style="height:${100 - Math.max(0, Math.min(100, s.remain))}%"></i>` : ""}</div><b>${esc(s.name)}</b><span class="lbl">${s.remain != null ? `${Math.round(s.remain)} %` : "&nbsp;"}</span></div>`).join("");
      return `<div class="box" style="gap:10px"><div class="vsec"><span class="lbl">${esc(gr.label)}${meta ? ` · ${esc(meta)}` : ""}</span>${gr.nozzle ? `<span class="lbl">${esc(gr.nozzle)}</span>` : ""}</div><div class="vslots">${slots}</div></div>`;
    }).join("");
  },
  _vp_camera(m, T) {
    let out = this._m_camera(m, T);
    if (!out || !m.running || m.progress == null) return out;
    const L = this.lang;
    const ov = `<div class="camov"><div class="vsec"><b style="font-size:14px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(m.job || T.p_printing)}</b><b class="hc-pct">${Math.round(m.progress)} %</b></div><div class="vbar"><i class="hc-pb" style="width:${m.progress}%;background:var(--hc-accent)"></i></div><div class="vsec"><span class="lbl">${m.remaining != null ? `${ic("flag", 12, 2)} <span class="hc-rem">${esc(fmtDur(m.remaining, L))}</span>` : ""}</span><span class="lbl">${m.end ? `${esc(T.ends)} <span class="hc-end">${fmtClock(m.end)}</span>` : ""}</span></div></div>`;
    out = out.replace('<div class="cam" data-act="cam"', '<div class="cam vpcam" data-act="cam"');
    const i = out.indexOf('<button class="sub camrf"');
    return i > 0 ? out.slice(0, i) + ov + out.slice(i) : out;
  },
  _vpAction(act, el) {
    const m = this._m; if (!m) return false;
    const T = I18N[this.lang];
    const demo = () => { this._toast(T.demo_note); return true; };
    switch (act) {
      case "vlock":
        // Ein Türschloss fragt immer erst nach
        if (!el?.dataset?.sure && !(this._lockAsk > Date.now())) { this._lockAsk = Date.now() + 6000; this._toast(this.lang === "de" ? "Zum Bestätigen noch einmal drücken" : "Press again to confirm"); return true; }
        this._lockAsk = 0; if (m.demo) return demo(); if (m.lock?.entity) this._call("lock", m.lock.state === "locked" ? "unlock" : "lock", { entity_id: m.lock.entity }); return true;
      case "wbact": {
        const C = wbConf(this._config), E = C && wbState(this._hass, C, m, Date.now(), this.lang); if (!E) return true;
        this._ui.wbAsk = E.run ? "end" : "go"; clearTimeout(this._wbT); this._wbT = setTimeout(() => { this._ui.wbAsk = null; this._sig = ""; this._update(true); }, 30000); this._sig = ""; this._update(true); return true;
      }
      case "wbno": this._ui.wbAsk = null; clearTimeout(this._wbT); this._sig = ""; this._update(true); return true;
      case "wbyes": {
        const C = wbConf(this._config), k = this._ui.wbAsk, id = k === "go" ? C?.go : C?.stop; this._ui.wbAsk = null; clearTimeout(this._wbT); if (!id) return true;
        const d = id.split(".")[0]; this._call(d, /button$/.test(d) ? "press" : k === "end" && /^(switch|input_boolean)$/.test(d) ? "turn_off" : "turn_on", { entity_id: id });
        this._ui.wbWent = { k, at: Date.now() }; navigator.vibrate?.(15); setTimeout(() => { this._sig = ""; this._update(true); }, 46000); this._sig = ""; this._update(true); return true;
      }
      case "wbskip": { const C = wbConf(this._config); if (C?.skip) this._call("homeassistant", this._hass.states[C.skip]?.state === "on" ? "turn_off" : "turn_on", { entity_id: C.skip }); return true; }
      case "wbcheap": { const C = wbConf(this._config), id = C?.cheap, d = id?.split(".")[0]; if (!id) return true; this._call(d, /button$/.test(d) ? "press" : "turn_on", { entity_id: id }); this._ui.wbWent = { k: "plan", at: Date.now() }; this._sig = ""; this._update(true); return true; }
      case "wbset": this._ui.wbSet = !this._ui.wbSet; this._sig = ""; this._update(true); return true;
      case "wbby": case "wbday": {
        const C = wbConf(this._config), h = this._hass, id = C?.by; if (!id) return true; const E = wbState(h, C, m, Date.now(), this.lang); if (!E?.by) return true;
        const x = new Date(E.by);
        if (act === "wbby") { const st = Number(el.dataset.step) || 0; const mins = ((Math.round((x.getHours() * 60 + x.getMinutes()) / 30) * 30 + st * 30) % 1440 + 1440) % 1440; x.setHours(0, mins, 0, 0); }
        else { const y = new Date(); y.setDate(y.getDate() + Number(el.dataset.d)); y.setHours(x.getHours(), x.getMinutes(), 0, 0); x.setTime(+y); }
        const z = (n) => String(n).padStart(2, "0"), time = `${z(x.getHours())}:${z(x.getMinutes())}:00`, dd = `${x.getFullYear()}-${z(x.getMonth() + 1)}-${z(x.getDate())}`, d = id.split(".")[0], dated = d === "datetime" || !!h.states[id]?.attributes?.has_date;
        this._call(d, d === "input_datetime" ? "set_datetime" : "set_value", { entity_id: id, ...(d === "datetime" ? { datetime: x.toISOString() } : d === "input_datetime" && dated ? { datetime: `${dd} ${time}` } : { time }) });
        return true;
      }
      case "vclimate": {
        if (m.demo) return demo();
        const c = m.climate; if (!c) return true;
        if (c.domain === "button") this._call("button", "press", { entity_id: c.entity });
        else if (c.domain === "climate") this._call("climate", m.climateOn ? "turn_off" : "turn_on", { entity_id: c.entity });
        else this._call("homeassistant", m.climateOn ? "turn_off" : "turn_on", { entity_id: c.entity });
        return true;
      }
      case "vcharge": if (m.demo) return demo(); if (m.chargeSw) this._call("switch", m.chargeSw.on ? "turn_off" : "turn_on", { entity_id: m.chargeSw.entity }); return true;
      case "vcheap": {
        const id = this._config.charge_cheap, d = id?.split(".")[0]; if (!id) return true;
        if (m.wallbox?.cheap?.on) { this._toast(T.v_wb_soon); return true; }
        this._call(d, /button$/.test(d) ? "press" : "turn_on", { entity_id: id }); this._toast(T.v_wb_plans);
        return true;
      }
      case "vwallbox": {
        const stop = m.wallbox?.act === "stop", id = stop ? this._config.charge_stop : this._config.charge_start; if (!m.wallbox?.act || !id) return true;
        this._confirm(el, { icon: stop ? "stop" : "bolt", title: stop ? T.v_wb_end : T.v_wb_ask, text: stop ? T.v_wb_end_t : T.v_wb_ask_t, ok: stop ? T.v_wb_stop : T.v_wb_start, no: T.cancel, danger: stop })
          .then((yes) => { if (!yes || (this._wbAt && Date.now() - this._wbAt < 15000)) return; this._wbAt = Date.now(); const d = id.split(".")[0]; this._call(d, /button$/.test(d) ? "press" : stop && /^(switch|input_boolean)$/.test(d) ? "turn_off" : "turn_on", { entity_id: id }); this._toast(stop ? T.v_wb_halt : T.v_wb_go); });
        return true;
      }
      case "vtarget": {
        if (m.demo) return demo();
        const c = m.targetCtl; if (!c) return true;
        const v = Math.max(c.min, Math.min(c.max, Math.round(((m.target || 0) + (+el.dataset.step) * c.step) / c.step) * c.step));
        this._call("number", "set_value", { entity_id: c.entity, value: v }); return true;
      }
      case "vbtn": if (m.demo) return demo(); { const b = m.buttons?.[+el.dataset.i]; if (b) this._call("button", "press", { entity_id: b.entity }); } return true;
      case "vgrp": { const g = el.dataset.g; this._ui.vgrp = { ...(this._ui.vgrp || {}), [g]: !this._ui.vgrp?.[g] }; this._sig = ""; this._update(true); return true; }
      case "vtrip": this._ui.vtrip = el.dataset.t; this._sig = ""; this._update(true); return true;
      case "vdmore": if (el.dataset.e) this._moreInfo(el.dataset.e); return true;
      case "vmz": case "vmc": {
        const loc = m.loc; if (!loc) return true;
        let N = this._ui.mapNav; const vs = this._mapVs || 1.22;
        if (!N || act === "vmc") { const [x, y] = vpPx(loc.lat, loc.lon, 15); N = { z: 15, s: vs, x, y }; }
        if (act === "vmz") { N.s *= 2 ** (Number(el.dataset.d) || 0); }
        while (N.s > 1.45 && N.z < 19) { N.z++; N.s /= 2; N.x *= 2; N.y *= 2; }
        while (N.s < 0.72 && N.z > 3) { N.z--; N.s *= 2; N.x /= 2; N.y /= 2; }
        N.s = Math.min(1.45, Math.max(0.72, N.s));
        this._ui.mapNav = { ...N }; this._sig = ""; this._update(true); return true;
      }
      case "vmapx": {
        if (this._ui.mapBig && this._ui.mapNav) { this._ui.mapNav = null; this._sig = ""; this._update(true); el = this.shadowRoot?.querySelector('[data-act="vmapx"]') || el; el?.closest?.(".vmapwrap")?.offsetWidth; } this._ui.mapBig = !this._ui.mapBig; const w = el?.closest?.(".vmapwrap"); if (w) { w.classList.toggle("big", this._ui.mapBig); el.classList.toggle("on", this._ui.mapBig); const n = w.querySelector(".vnav"); if (n) n.tabIndex = this._ui.mapBig ? 0 : -1; } else { this._sig = ""; this._update(true); } return true; }
      case "vmap": if (m.demo) return demo(); if (m.loc?.entity) this._moreInfo(m.loc.entity); return true;
      case "pstop": {
        if (m.demo) return demo();
        if (!m.actions.stop) return true;
        this._confirm(el, { icon: "stop", title: T.p_stop_title, text: T.p_stop_text.replace("{p}", m.job || T.p_printing), ok: T.p_cancel, no: T.p_keep, danger: true })
          .then((yes) => { if (yes) this._call("button", "press", { entity_id: m.actions.stop }); });
        return true;
      }
      default: return false;
    }
  },
});

if (!customElements.get("home-connect-overview")) customElements.define("home-connect-overview", HomeConnectOverview);
if (!customElements.get("hc-style-card")) customElements.define("hc-style-card", HcStyleCard);
if (!customElements.get("home-connect-card")) customElements.define("home-connect-card", HomeConnectCard);
if (!customElements.get("home-connect-card-editor")) customElements.define("home-connect-card-editor", HomeConnectCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === "home-connect-card")) {
  window.customCards.push({ type: "hc-style-card", name: "HC Stil-Umschalter", description: "Kleiner Button: Stil (Frosted/Liquid Glass/Window Glow), Transparenz, Unschärfe und Hintergrund für das ganze Dashboard.", preview: false });
  window.customCards.push({
    type: "home-connect-card", name: "Home Connect Card", preview: true,
    description: "Bubble-Card-Stil für Home-Connect-Geräte – kombiniert offizielle, Alt-, Local- und Oven-Private-Integration.",
    documentationURL: "https://github.com/IngoPodolak/home-connect-card",
  });
}
if (!window.customCards.some((c) => c.type === "home-connect-overview")) {
  window.customCards.push({ type: "home-connect-overview", name: "Home Connect Übersicht", preview: false, description: "Zeigt nur die Geräte, die gerade laufen – als kompakte Kacheln mit Fortschrittsbalken.", documentationURL: "https://github.com/IngoPodolak/home-connect-card" });
}
console.info(`%c HOME-CONNECT-CARD %c ${HC_VERSION} `, "background:#ff8a3d;color:#141414;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px", "background:#26292e;color:#f2f3f5;border-radius:0 4px 4px 0;padding:2px 4px");
