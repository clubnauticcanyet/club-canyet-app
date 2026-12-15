/* CANYET MAR — application client */
const LAT=41.7596, LON=2.98205;
const $=id=>document.getElementById(id);
let W=null,M=null,currentLang=localStorage.getItem('canyetLanguage')||'ca';
const T={"ca": {"club": "CLUB NÀUTIC CANYET", "official": "Aplicació oficial del club", "language": "Idioma", "headline": "El mar, abans de sortir.", "subheadline": "Informació per planificar la teva navegació costanera a motor.", "dash_live": "EL MAR ARA", "dash_live_sub": "Vent, onatge i estat actual", "dash_decision": "SURTO O NO SURTO?", "dash_decision_sub": "Valoració orientativa de les condicions", "dash_plan": "PLANIFICAR SORTIDA", "dash_plan_sub": "Hora de sortida i retorn", "dash_forecast": "PREVISIÓ AVANÇADA", "dash_forecast_sub": "Gràfics, hores i evolució", "dash_gps": "GPS I POSICIÓ", "dash_gps_sub": "Ubicació i coordenades", "dash_safety": "SEGURETAT", "dash_safety_sub": "Emergències i llista de comprovació", "dash_diary": "EL MEU DIARI DE MAR", "dash_diary_sub": "Historial de navegacions", "tab_home": "Inici", "tab_forecast": "Previsió avançada", "tab_plan": "Planificar sortida", "tab_safety": "Seguretat", "tab_diary": "Diari", "indicative": "VALORACIÓ ORIENTATIVA", "go_sea": "Surto al mar?", "loading_conditions": "Consultant les condicions…", "waiting_weather": "Esperant dades meteorològiques.", "wind": "VENT", "waves": "ONATGE", "gusts": "RATXES", "period": "PERÍODE", "significant_height": "Alçada significativa", "max_gust": "Ratxa màxima", "seconds": "Segons", "summary": "Resum", "sources": "Fonts: Open-Meteo i Open-Meteo Marine.", "important": "Important", "disclaimer": "Aquesta valoració és orientativa i no garanteix la seguretat. Consulta els avisos oficials, l’estat real del mar i les condicions de la teva embarcació.", "hourly": "EVOLUCIÓ HORÀRIA", "marine_forecast": "Previsió marítima", "next_hours": "Pròximes hores", "time": "Hora", "official_alerts": "Avisos oficials", "official_alerts_note": "La informació automàtica no substitueix els avisos oficials. Consulta AEMET abans de sortir.", "check_aemet": "Consultar AEMET ↗", "planning": "PLANIFICACIÓ", "my_trip": "La meva sortida", "trip_intro": "Compara les condicions previstes a l’hora de sortida i de retorn.", "departure_date": "Data de sortida", "departure_time": "Hora de sortida", "duration": "Durada", "analyse": "Analitzar sortida i retorn", "select_time": "Selecciona la data, l’hora i la durada per analitzar l’interval.", "no_forecast_data": "No hi ha dades horàries coincidents.", "past_departure": "L’hora de sortida ja ha passat. Tria una altra data o hora.", "interval_unavailable": "No hi ha dades horàries completes per a tot l’interval. Tria una altra data o hora.", "gps_title": "La meva posició", "gps_intro": "Activa la ubicació del dispositiu per consultar les coordenades actuals.", "gps_button": "Obtenir la meva posició", "gps_privacy": "La ubicació només es consulta quan prems el botó. No es desa ni s’envia a cap servidor.", "before_departure": "ABANS DE LLEVAR ÀNCORA", "safety": "Seguretat", "checklist": "Llista de comprovació", "reset": "Reiniciar la llista", "emergency": "EMERGÈNCIES AL MAR", "general_emergency": "Emergències generals", "rescue": "Salvament Marítim", "distress": "Canal internacional de socors i trucada.", "your_history": "EL TEU HISTORIAL", "sea_diary": "Diari de mar", "date": "Data", "notes": "Observacions", "notes_placeholder": "Estat del mar, ruta, incidències…", "save_note": "Desar anotació", "footer_line": "Una eina d’informació per al navegant.", "footer_warning": "No és un sistema de navegació ni un servei de salvament. Les dades poden contenir errors o retards."}, "es": {"club": "CLUB NÀUTIC CANYET", "official": "Aplicación oficial del club", "language": "Idioma", "headline": "El mar, antes de salir.", "subheadline": "Información para planificar tu navegación costera a motor.", "dash_live": "EL MAR AHORA", "dash_live_sub": "Viento, oleaje y estado actual", "dash_decision": "¿SALGO O NO SALGO?", "dash_decision_sub": "Valoración orientativa de las condiciones", "dash_plan": "PLANIFICAR SALIDA", "dash_plan_sub": "Hora de salida y regreso", "dash_forecast": "PREVISIÓN AVANZADA", "dash_forecast_sub": "Gráficos, horas y evolución", "dash_gps": "GPS Y POSICIÓN", "dash_gps_sub": "Ubicación y coordenadas", "dash_safety": "SEGURIDAD", "dash_safety_sub": "Emergencias y lista de comprobación", "dash_diary": "MI DIARIO DE MAR", "dash_diary_sub": "Historial de navegaciones", "tab_home": "Inicio", "tab_forecast": "Previsión avanzada", "tab_plan": "Planificar salida", "tab_safety": "Seguridad", "tab_diary": "Diario", "indicative": "VALORACIÓN ORIENTATIVA", "go_sea": "¿Salgo al mar?", "loading_conditions": "Consultando las condiciones…", "waiting_weather": "Esperando datos meteorológicos.", "wind": "VIENTO", "waves": "OLEAJE", "gusts": "RACHAS", "period": "PERÍODO", "significant_height": "Altura significativa", "max_gust": "Racha máxima", "seconds": "Segundos", "summary": "Resumen", "sources": "Fuentes: Open-Meteo y Open-Meteo Marine.", "important": "Importante", "disclaimer": "Esta valoración es orientativa y no garantiza la seguridad. Consulta los avisos oficiales, el estado real del mar y las condiciones de tu embarcación.", "hourly": "EVOLUCIÓN HORARIA", "marine_forecast": "Previsión marítima", "next_hours": "Próximas horas", "time": "Hora", "official_alerts": "Avisos oficiales", "official_alerts_note": "La información automática no sustituye los avisos oficiales. Consulta AEMET antes de salir.", "check_aemet": "Consultar AEMET ↗", "planning": "PLANIFICACIÓN", "my_trip": "Mi salida", "trip_intro": "Compara las condiciones previstas a la hora de salida y de regreso.", "departure_date": "Fecha de salida", "departure_time": "Hora de salida", "duration": "Duración", "analyse": "Analizar salida y regreso", "select_time": "Selecciona la fecha, la hora y la duración para analizar el intervalo.", "no_forecast_data": "No hay datos horarios coincidentes.", "past_departure": "La hora de salida ya ha pasado. Elige otra fecha u hora.", "interval_unavailable": "No hay datos horarios completos para todo el intervalo. Prueba otra fecha u hora.", "gps_title": "Mi posición", "gps_intro": "Activa la ubicación del dispositivo para consultar las coordenadas actuales.", "gps_button": "Obtener mi posición", "gps_privacy": "La ubicación solo se consulta cuando pulsas el botón. No se guarda ni se envía a ningún servidor.", "before_departure": "ANTES DE LEVAR ANCLAS", "safety": "Seguridad", "checklist": "Lista de comprobación", "reset": "Reiniciar la lista", "emergency": "EMERGENCIAS EN EL MAR", "general_emergency": "Emergencias generales", "rescue": "Salvamento Marítimo", "distress": "Canal internacional de socorro y llamada.", "your_history": "TU HISTORIAL", "sea_diary": "Diario de mar", "date": "Fecha", "notes": "Observaciones", "notes_placeholder": "Estado del mar, ruta, incidencias…", "save_note": "Guardar anotación", "footer_line": "Una herramienta de información para el navegante.", "footer_warning": "No es un sistema de navegación ni un servicio de salvamento. Los datos pueden contener errores o retrasos."}, "en": {"club": "CLUB NÀUTIC CANYET", "official": "Official club app", "language": "Language", "headline": "The sea, before you set out.", "subheadline": "Information to help plan your coastal motorboat trip.", "dash_live": "THE SEA NOW", "dash_live_sub": "Wind, waves and current conditions", "dash_decision": "SHOULD I GO OUT?", "dash_decision_sub": "Indicative assessment of conditions", "dash_plan": "PLAN YOUR TRIP", "dash_plan_sub": "Departure and return time", "dash_forecast": "ADVANCED FORECAST", "dash_forecast_sub": "Charts, hourly data and trends", "dash_gps": "GPS & POSITION", "dash_gps_sub": "Location and coordinates", "dash_safety": "SAFETY", "dash_safety_sub": "Emergencies and checklist", "dash_diary": "MY SEA LOG", "dash_diary_sub": "Navigation history", "tab_home": "Home", "tab_forecast": "Advanced forecast", "tab_plan": "Plan trip", "tab_safety": "Safety", "tab_diary": "Log", "indicative": "INDICATIVE ASSESSMENT", "go_sea": "Should I go out?", "loading_conditions": "Checking conditions…", "waiting_weather": "Waiting for weather data.", "wind": "WIND", "waves": "WAVES", "gusts": "GUSTS", "period": "PERIOD", "significant_height": "Significant height", "max_gust": "Maximum gust", "seconds": "Seconds", "summary": "Summary", "sources": "Sources: Open-Meteo and Open-Meteo Marine.", "important": "Important", "disclaimer": "This assessment is indicative and does not guarantee safety. Check official warnings, actual sea conditions and your vessel’s limitations.", "hourly": "HOURLY OUTLOOK", "marine_forecast": "Marine forecast", "next_hours": "Coming hours", "time": "Time", "official_alerts": "Official warnings", "official_alerts_note": "Automated information does not replace official warnings. Check AEMET before departure.", "check_aemet": "Check AEMET ↗", "planning": "PLANNING", "my_trip": "My trip", "trip_intro": "Compare forecast conditions at departure and return.", "departure_date": "Departure date", "departure_time": "Departure time", "duration": "Duration", "analyse": "Analyse departure and return", "select_time": "Select the departure date, time and duration to analyse the interval.", "no_forecast_data": "No matching hourly data available.", "past_departure": "The departure time has already passed. Choose another date or time.", "interval_unavailable": "Complete hourly data is not available for the full interval. Choose another date or time.", "gps_title": "My position", "gps_intro": "Allow device location access to view your current coordinates.", "gps_button": "Get my position", "gps_privacy": "Location is checked only when you tap the button. It is not stored or sent to a server.", "before_departure": "BEFORE DEPARTURE", "safety": "Safety", "checklist": "Pre-departure checklist", "reset": "Reset checklist", "emergency": "AT-SEA EMERGENCIES", "general_emergency": "General emergencies", "rescue": "Maritime rescue", "distress": "International distress and calling channel.", "your_history": "YOUR HISTORY", "sea_diary": "Sea log", "date": "Date", "notes": "Notes", "notes_placeholder": "Sea state, route, incidents…", "save_note": "Save entry", "footer_line": "An information tool for boaters.", "footer_warning": "This is not a navigation system or rescue service. Data may contain errors or delays."}, "fr": {"club": "CLUB NÀUTIC CANYET", "official": "Application officielle du club", "language": "Langue", "headline": "La mer, avant de prendre le large.", "subheadline": "Informations pour planifier votre navigation côtière à moteur.", "dash_live": "LA MER MAINTENANT", "dash_live_sub": "Vent, vagues et conditions actuelles", "dash_decision": "JE SORS EN MER ?", "dash_decision_sub": "Évaluation indicative des conditions", "dash_plan": "PLANIFIER LA SORTIE", "dash_plan_sub": "Heure de départ et de retour", "dash_forecast": "PRÉVISIONS AVANCÉES", "dash_forecast_sub": "Graphiques, horaires et évolution", "dash_gps": "GPS ET POSITION", "dash_gps_sub": "Localisation et coordonnées", "dash_safety": "SÉCURITÉ", "dash_safety_sub": "Urgences et liste de contrôle", "dash_diary": "MON JOURNAL DE MER", "dash_diary_sub": "Historique des navigations", "tab_home": "Accueil", "tab_forecast": "Prévisions avancées", "tab_plan": "Planifier la sortie", "tab_safety": "Sécurité", "tab_diary": "Journal", "indicative": "ÉVALUATION INDICATIVE", "go_sea": "Je sors en mer ?", "loading_conditions": "Vérification des conditions…", "waiting_weather": "En attente des données météo.", "wind": "VENT", "waves": "ÉTAT DE LA MER", "gusts": "RAFALES", "period": "PÉRIODE", "significant_height": "Hauteur significative", "max_gust": "Rafale maximale", "seconds": "Secondes", "summary": "Résumé", "sources": "Sources : Open-Meteo et Open-Meteo Marine.", "important": "Important", "disclaimer": "Cette évaluation est indicative et ne garantit pas la sécurité. Consultez les alertes officielles, l’état réel de la mer et les limites de votre bateau.", "hourly": "ÉVOLUTION HORAIRE", "marine_forecast": "Prévisions maritimes", "next_hours": "Prochaines heures", "time": "Heure", "official_alerts": "Alertes officielles", "official_alerts_note": "Les informations automatiques ne remplacent pas les alertes officielles. Consultez AEMET avant le départ.", "check_aemet": "Consulter AEMET ↗", "planning": "PLANIFICATION", "my_trip": "Ma sortie", "trip_intro": "Comparez les conditions prévues au départ et au retour.", "departure_date": "Date de départ", "departure_time": "Heure de départ", "duration": "Durée", "analyse": "Analyser le départ et le retour", "select_time": "Choisissez la date, l’heure de départ et la durée pour analyser l’intervalle.", "no_forecast_data": "Aucune donnée horaire correspondante.", "past_departure": "L’heure de départ est déjà passée. Choisissez une autre date ou heure.", "interval_unavailable": "Les données horaires complètes ne sont pas disponibles pour tout l’intervalle. Choisissez une autre date ou heure.", "gps_title": "Ma position", "gps_intro": "Autorisez la localisation de l’appareil pour afficher vos coordonnées actuelles.", "gps_button": "Obtenir ma position", "gps_privacy": "La position est consultée uniquement lorsque vous appuyez sur le bouton. Elle n’est ni enregistrée ni envoyée à un serveur.", "before_departure": "AVANT DE LEVER L’ANCRE", "safety": "Sécurité", "checklist": "Liste de vérification", "reset": "Réinitialiser la liste", "emergency": "URGENCES EN MER", "general_emergency": "Urgences générales", "rescue": "Sauvetage en mer", "distress": "Canal international de détresse et d’appel.", "your_history": "VOTRE HISTORIQUE", "sea_diary": "Journal de mer", "date": "Date", "notes": "Remarques", "notes_placeholder": "État de la mer, itinéraire, incidents…", "save_note": "Enregistrer la note", "footer_line": "Un outil d’information pour les navigateurs.", "footer_warning": "Ce service n’est ni un système de navigation ni un service de sauvetage. Les données peuvent comporter des erreurs ou des retards."}};
const DIRECTIONS={
 ca:['Tramuntana','Gregal','Llevant','Xaloc','Migjorn','Garbí','Ponent','Mestral'],
 es:['Norte','Noreste','Este','Sureste','Sur','Suroeste','Oeste','Noroeste'],
 en:['North','North-east','East','South-east','South','South-west','West','North-west'],
 fr:['Tramontane','Grégal','Levante','Sirocco','Midi','Libeccio','Ponant','Mistral']
};
const CHECKS={
 ca:['Previsió i avisos oficials consultats','Combustible suficient i reserva','Motor i refrigeració comprovats','Bateries i sistema elèctric revisats','Armilles salvavides per a tothom','VHF o mitjà de comunicació operatiu','Documentació i equip obligatori','Algú coneix la ruta i l’hora de retorn'],
 es:['Previsión y avisos oficiales consultados','Combustible suficiente y reserva','Motor y refrigeración comprobados','Baterías y sistema eléctrico revisados','Chalecos salvavidas para todos','VHF o medio de comunicación operativo','Documentación y equipo obligatorio','Alguien conoce mi ruta y hora de regreso'],
 en:['Forecast and official warnings checked','Sufficient fuel and reserve','Engine and cooling system checked','Batteries and electrical system checked','Life jackets for everyone on board','VHF or communication device working','Documents and required safety equipment','Someone knows my route and return time'],
 fr:['Prévisions et alertes officielles consultées','Carburant suffisant et réserve','Moteur et refroidissement vérifiés','Batteries et système électrique vérifiés','Gilets de sauvetage pour tous','VHF ou moyen de communication opérationnel','Documents et équipements obligatoires','Une personne connaît mon itinéraire et mon retour']
};

const EXTRA={
 ca:{model_note:"Dades de previsió del model meteorològic, no mesures en directe.",select_date:"Selecciona la data de sortida.",missing_hour:"Falten dades horàries dins de l’interval. No es pot completar l’anàlisi.",trip_coverage:"S’han revisat les hores disponibles que cobreixen la sortida. Les condicions entre actualitzacions poden variar.",worst_hour:"Hora més desfavorable",worst_reason:"Factor determinant",risk_wind:"Vent",risk_gust:"Ratxes",risk_wave:"Onatge",no_threshold:"No s’assoleixen els llindars orientatius interns"},
 es:{model_note:"Datos de previsión del modelo meteorológico, no mediciones en directo.",select_date:"Selecciona la fecha de salida.",missing_hour:"Faltan datos horarios dentro del intervalo. No se puede completar el análisis.",trip_coverage:"Se han revisado las horas disponibles que cubren la salida. Las condiciones entre actualizaciones pueden variar.",worst_hour:"Hora más desfavorable",worst_reason:"Factor determinante",risk_wind:"Viento",risk_gust:"Rachas",risk_wave:"Oleaje",no_threshold:"No se alcanzan los umbrales orientativos internos"},
 en:{model_note:"Weather-model forecast data, not live observations.",select_date:"Select a departure date.",missing_hour:"Hourly data are missing within this interval. The analysis cannot be completed.",trip_coverage:"Available hourly forecast points covering the trip have been reviewed. Conditions between updates may vary.",worst_hour:"Most adverse hour",worst_reason:"Main contributing factor",risk_wind:"Wind",risk_gust:"Gusts",risk_wave:"Waves",no_threshold:"No internal indicative thresholds are reached"},
 fr:{model_note:"Données de prévision du modèle météo, et non des mesures en direct.",select_date:"Sélectionnez la date de départ.",missing_hour:"Des données horaires manquent dans cet intervalle. L’analyse ne peut pas être complète.",trip_coverage:"Les prévisions horaires disponibles couvrant la sortie ont été examinées. Les conditions peuvent varier entre les mises à jour.",worst_hour:"Heure la plus défavorable",worst_reason:"Facteur déterminant",risk_wind:"Vent",risk_gust:"Rafales",risk_wave:"État de la mer",no_threshold:"Aucun seuil indicatif interne n’est atteint"}
};

function tr(k){return EXTRA[currentLang]?.[k]||T[currentLang]?.[k]||EXTRA.ca[k]||T.ca[k]||k}
function setLanguage(lang){
 currentLang=T[lang]?lang:'ca';localStorage.setItem('canyetLanguage',currentLang);
 document.documentElement.lang=currentLang;
 document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(tr(k)!==k)el.textContent=tr(k)});
 document.querySelectorAll('[data-i18n-placeholder]').forEach(el=>{const k=el.dataset.i18nPlaceholder;if(tr(k)!==k)el.placeholder=tr(k)});
 const selector=$('language');if(selector)selector.value=currentLang;
 renderChecklist();
 if(W&&M)renderWeather();
}
$('language')?.addEventListener('change',e=>setLanguage(e.target.value));
function showPage(id,scroll=true){
 const page=$(id);if(!page)return;
 document.querySelectorAll('.page').forEach(p=>p.classList.toggle('active',p.id===id));
 document.querySelectorAll('nav [data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===id));
 if(scroll)window.scrollTo({top:document.querySelector('nav').offsetTop-8,behavior:'smooth'});
}
document.querySelectorAll('nav [data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('.dash-card').forEach(card=>card.addEventListener('click',e=>{
 e.preventDefault();const page=card.dataset.pageTarget;
 if(page){showPage(page);return}
 showPage('home',false);const target=$(card.dataset.target);target?.scrollIntoView({behavior:'smooth',block:'center'});
}));
function num(v,d=0){return Number.isFinite(Number(v))?Number(v).toFixed(d).replace('.',','):'—'}
function direction(deg){if(!Number.isFinite(Number(deg)))return '—';return DIRECTIONS[currentLang][Math.round(Number(deg)/45)%8]}
function timeLabel(value){return new Date(value).toLocaleTimeString(currentLang==='en'?'en-GB':currentLang==='fr'?'fr-FR':currentLang==='es'?'es-ES':'ca-ES',{hour:'2-digit',minute:'2-digit'})}
function dateKey(d){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}T${String(d.getHours()).padStart(2,'0')}:00`}
async function loadWeather(){
 const meteo=`https://api.open-meteo.com/v1/forecast?latitude=${LAT}&longitude=${LON}&current=wind_speed_10m,wind_direction_10m,wind_gusts_10m&hourly=wind_speed_10m,wind_gusts_10m&wind_speed_unit=kmh&timezone=Europe%2FMadrid&forecast_days=3`;
 const marine=`https://marine-api.open-meteo.com/v1/marine?latitude=${LAT}&longitude=${LON}&current=wave_height,wave_direction,wave_period&hourly=wave_height,wave_period&timezone=Europe%2FMadrid&forecast_days=3`;
 try{
  const [a,b]=await Promise.all([fetch(meteo,{cache:'no-store'}),fetch(marine,{cache:'no-store'})]);
  if(!a.ok||!b.ok)throw new Error('Weather source unavailable');
  const [weather,sea]=await Promise.all([a.json(),b.json()]);
  if(!weather.current||!sea.current)throw new Error('Incomplete weather data');
  W=weather;M=sea;renderWeather();
 }catch(err){
  $('decision').className='decision neutral';
  $('decision').innerHTML=`<strong>${currentLang==='es'?'DATOS NO DISPONIBLES':currentLang==='en'?'DATA UNAVAILABLE':currentLang==='fr'?'DONNÉES INDISPONIBLES':'DADES NO DISPONIBLES'}</strong><span>${currentLang==='es'?'No se ha podido obtener una previsión completa. Consulta AEMET y las condiciones reales.':currentLang==='en'?'A complete forecast could not be retrieved. Check official warnings and actual conditions.':currentLang==='fr'?'Prévisions incomplètes. Consultez les alertes officielles et les conditions réelles.':'No s’ha pogut obtenir una previsió completa. Consulta AEMET i les condicions reals.'}</span>`;
  $('summary').textContent=err.message;
  $('updated').textContent=currentLang==='es'?'Sin actualización':currentLang==='en'?'Not updated':currentLang==='fr'?'Non actualisé':'Sense actualització';
 }
}

// Hourly weather and marine values are paired by their actual timestamp.
function getForecastRecords(){
 if(!W?.hourly?.time||!M?.hourly?.time)return [];
 const marineIndex=new Map(M.hourly.time.map((t,i)=>[t,i]));
 return W.hourly.time.map((t,i)=>{
  const mi=marineIndex.get(t); if(mi===undefined)return null;
  const values={wind:W.hourly.wind_speed_10m?.[i],gust:W.hourly.wind_gusts_10m?.[i],wave:M.hourly.wave_height?.[mi],period:M.hourly.wave_period?.[mi]};
  if(Object.values(values).some(v=>v===undefined||v===null||!Number.isFinite(Number(v))))return null;
  return {time:t,...Object.fromEntries(Object.entries(values).map(([k,v])=>[k,Number(v)]))};
 }).filter(Boolean).sort((a,b)=>new Date(a.time)-new Date(b.time));
}
function localDateTime(dateValue,timeValue){
 const [y,mo,d]=dateValue.split('-').map(Number),[h,mi]=timeValue.split(':').map(Number);
 return new Date(y,mo-1,d,h,mi,0,0);
}
function getForecastBounds(departure,back){
 const records=getForecastRecords(),startMs=departure.getTime(),endMs=back.getTime();
 let before=null,after=null;
 for(const r of records){
  const t=new Date(r.time).getTime();
  if(t<=startMs)before=r;
  if(t>=endMs&&!after)after=r;
 }
 if(!before||!after)return null;
 if(startMs-new Date(before.time).getTime()>60*60*1000)return null;
 if(new Date(after.time).getTime()-endMs>60*60*1000)return null;
 const from=new Date(before.time).getTime(),to=new Date(after.time).getTime();
 const points=records.filter(r=>{const t=new Date(r.time).getTime();return t>=from&&t<=to;});
 if(!points.length)return null;
 for(let i=1;i<points.length;i++)if((new Date(points[i].time)-new Date(points[i-1].time))/3600000>1.01)return null;
 return {first:before,last:after,points};
}
function riskLevel(x){
 if(x.wind>=25||x.gust>=35||x.wave>=1.2)return 2;
 if(x.wind>=15||x.gust>=22||x.wave>=.7||(x.wave>=.5&&x.period>=8))return 1;
 return 0;
}
function riskScore(x){return Math.max(x.wind/25,x.gust/35,x.wave/1.2,x.wind/15,x.gust/22,x.wave/.7,(x.wave>=.5&&x.period>=8)?1:0)}
function worstFactor(x){
 return [{key:'risk_wind',score:x.wind/15,value:x.wind,unit:' km/h'},{key:'risk_gust',score:x.gust/22,value:x.gust,unit:' km/h'},{key:'risk_wave',score:x.wave/.7,value:x.wave,unit:' m'}].sort((a,b)=>b.score-a.score)[0];
}
function renderWeather(){
 const c=W.current,m=M.current,wind=Number(c.wind_speed_10m),gust=Number(c.wind_gusts_10m),wave=Number(m.wave_height),period=Number(m.wave_period);
 let level='green',title={ca:'CONDICIONS APARENTMENT FAVORABLES',es:'CONDICIONES APARENTEMENTE FAVORABLES',en:'CONDITIONS APPEAR RELATIVELY FAVOURABLE',fr:'CONDITIONS APPAREMMENT FAVORABLES'}[currentLang],
 msg={ca:'Els valors no superen els llindars interns provisionals. Verifica els avisos oficials i l’estat real del mar.',es:'Los valores no superan los umbrales internos provisionales. Comprueba los avisos oficiales y el estado real del mar.',en:'Values are below the app’s provisional thresholds. Check official warnings and actual sea conditions.',fr:'Les valeurs restent sous les seuils provisoires de l’application. Vérifiez les alertes officielles et l’état réel de la mer.'}[currentLang];
 if(riskLevel({wind,gust,wave,period})>=1){level='amber';title={ca:'PRECAUCIÓ',es:'PRECAUCIÓN',en:'CAUTION',fr:'PRUDENCE'}[currentLang];msg={ca:'Un o més factors requereixen atenció. Revisa la previsió horària i valora ajornar la sortida.',es:'Uno o varios factores requieren atención. Revisa la previsión horaria y valora aplazar la salida.',en:'One or more factors require attention. Review the hourly forecast and consider postponing.',fr:'Un ou plusieurs facteurs demandent de la prudence. Consultez les prévisions horaires et envisagez de reporter.'}[currentLang]}
 if(riskLevel({wind,gust,wave,period})>=2){level='red';title={ca:'NO ES RECOMANA SORTIR',es:'NO SE RECOMIENDA SALIR',en:'DEPARTURE NOT RECOMMENDED',fr:'SORTIE NON RECOMMANDÉE'}[currentLang];msg={ca:'S’han superat llindars interns provisionals. No depenguis només d’aquesta aplicació.',es:'Se han superado umbrales internos provisionales. No dependas solo de esta aplicación.',en:'Provisional app thresholds have been exceeded. Do not rely on this app alone.',fr:'Les seuils provisoires de l’application sont dépassés. Ne vous fiez pas uniquement à cette application.'}[currentLang]}
 $('decision').className=`decision ${level}`;$('decision').replaceChildren();
 const strong=document.createElement('strong');strong.textContent=title;const span=document.createElement('span');span.textContent=msg;$('decision').append(strong,span);
 $('wind').textContent=num(wind)+' km/h';$('direction').textContent=direction(c.wind_direction_10m);$('gust').textContent=num(gust)+' km/h';$('wave').textContent=num(wave,1)+' m';$('period').textContent=num(period,1)+' s';
 const summary={ca:`Vent ${num(wind)} km/h de ${direction(c.wind_direction_10m)}, ratxes ${num(gust)} km/h i onatge ${num(wave,1)} m.`,es:`Viento ${num(wind)} km/h de ${direction(c.wind_direction_10m)}, rachas ${num(gust)} km/h y oleaje ${num(wave,1)} m.`,en:`Wind ${num(wind)} km/h from ${direction(c.wind_direction_10m)}, gusts ${num(gust)} km/h and waves ${num(wave,1)} m.`,fr:`Vent ${num(wind)} km/h de ${direction(c.wind_direction_10m)}, rafales ${num(gust)} km/h et vagues de ${num(wave,1)} m.`};
 $('summary').textContent=summary[currentLang];$('updated').textContent=({ca:'Consulta ',es:'Consulta ',en:'Retrieved ',fr:'Consulté '})[currentLang]+timeLabel(new Date().toISOString());

 const records=getForecastRecords();
 $('hours').innerHTML=records.slice(0,18).map(r=>`<tr><td>${timeLabel(r.time)}</td><td>${num(r.wind)} km/h</td><td>${num(r.gust)} km/h</td><td>${num(r.wave,1)} m</td><td>${num(r.period,1)} s</td></tr>`).join('')||`<tr><td colspan="5">${tr('no_forecast_data')}</td></tr>`;
 const vals=records.slice(0,12).map(r=>Number(r.wind)||0),max=Math.max(10,...vals);
 $('forecastchart').innerHTML=vals.length?`<div class="chart-bars">${vals.map((v,i)=>`<div class="chart-col"><span>${Math.round(v)}</span><i style="height:${Math.max(4,v/max*100)}%"></i><small>${timeLabel(records[i].time)}</small></div>`).join('')}</div>`:'';

}
$('refresh')?.addEventListener('click',loadWeather);
$('analyse')?.addEventListener('click',()=>{
 if(!W||!M){$('planresult').textContent=tr('waiting_weather');return}
 const dateValue=$('departureDate')?.value,timeValue=$('departure')?.value,dur=Number($('duration').value);
 if(!dateValue){$('planresult').textContent=tr('select_date');return}
 if(!timeValue||!Number.isFinite(dur)||dur<=0){$('planresult').textContent=tr('select_time');return}
 const departure=localDateTime(dateValue,timeValue);
 if(departure.getTime()<Date.now()-5*60*1000){$('planresult').textContent=tr('past_departure');return}
 const back=new Date(departure.getTime()+dur*3600000),trip=getForecastBounds(departure,back);
 if(!trip){$('planresult').textContent=tr('missing_hour');return}
 const {points,first,last}=trip,level=Math.max(...points.map(riskLevel));
 const worst=points.reduce((a,b)=>riskScore(b)>riskScore(a)?b:a,points[0]),factor=worstFactor(worst);
 const labels=[
  {ca:'NO S’ASSOLEIXEN ELS LLINDARS ORIENTATIUS',es:'NO SE ALCANZAN LOS UMBRALES ORIENTATIVOS',en:'NO INDICATIVE THRESHOLDS REACHED',fr:'AUCUN SEUIL INDICATIF ATTEINT'},
  {ca:'PRECAUCIÓ DURANT L’INTERVAL',es:'PRECAUCIÓN DURANTE EL INTERVALO',en:'CAUTION DURING THE TRIP',fr:'PRUDENCE PENDANT LA SORTIE'},
  {ca:'NO ES RECOMANA SORTIR',es:'NO SE RECOMIENDA SALIR',en:'DEPARTURE NOT RECOMMENDED',fr:'SORTIE NON RECOMMANDÉE'}
 ];
 const locale={ca:'ca-ES',es:'es-ES',en:'en-GB',fr:'fr-FR'}[currentLang],stamp=d=>d.toLocaleTimeString(locale,{hour:'2-digit',minute:'2-digit'});
 const detail=x=>`${tr('wind')}: ${num(x.wind)} km/h · ${tr('gusts')}: ${num(x.gust)} km/h · ${tr('waves')}: ${num(x.wave,1)} m · ${tr('period')}: ${num(x.period,1)} s`;
 const heading={ca:'Sortida',es:'Salida',en:'Departure',fr:'Départ'}[currentLang],returnHeading={ca:'Retorn',es:'Regreso',en:'Return',fr:'Retour'}[currentLang];
 const result=$('planresult');result.replaceChildren();
 const add=(tag,txt)=>{const el=document.createElement(tag);el.textContent=txt;result.append(el)};
 add('strong',departure.toLocaleDateString(locale));
 add('p',`${heading} ${stamp(departure)}\n${detail(first)}`);
 add('p',`${returnHeading} ${stamp(back)}\n${detail(last)}`);
 add('p',`${tr('worst_hour')}: ${stamp(new Date(worst.time))}\n${detail(worst)}\n${tr('worst_reason')}: ${tr(factor.key)} (${num(factor.value,1)}${factor.unit})`);
 add('strong',labels[level][currentLang]);
 add('p',tr('trip_coverage'));
 add('small',tr('model_note'));
});
$('locate')?.addEventListener('click',()=>{
 const out=$('gpsresult');out.textContent='';
 if(!('geolocation'in navigator)){out.textContent={ca:'Aquest dispositiu o navegador no permet obtenir la ubicació.',es:'Este dispositivo o navegador no permite obtener la ubicación.',en:'This device or browser does not support location.',fr:'Cet appareil ou navigateur ne permet pas la géolocalisation.'}[currentLang];return}
 if(!window.isSecureContext){out.textContent={ca:'La ubicació requereix una connexió segura HTTPS. Obre l’adreça publicada amb https://.',es:'La ubicación requiere una conexión segura HTTPS. Abre la dirección publicada con https://.',en:'Location requires a secure HTTPS connection. Open the published https:// address.',fr:'La localisation nécessite une connexion HTTPS sécurisée.'}[currentLang];return}
 out.textContent={ca:'Sol·licitant permís d’ubicació…',es:'Solicitando permiso de ubicación…',en:'Requesting location permission…',fr:'Demande de permission de localisation…'}[currentLang];
 navigator.geolocation.getCurrentPosition(pos=>{
  const lat=pos.coords.latitude,lon=pos.coords.longitude,acc=Math.round(pos.coords.accuracy);
  out.innerHTML=`<div class="gps-coordinate"><b>${currentLang==='es'?'Latitud':currentLang==='en'?'Latitude':currentLang==='fr'?'Latitude':'Latitud'}</b><span>${lat.toFixed(6)}</span><b>Longitude</b><span>${lon.toFixed(6)}</span><small>${({ca:'Precisió aproximada',es:'Precisión aproximada',en:'Approximate accuracy',fr:'Précision approximative'})[currentLang]}: ${acc} m</small><a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${lat},${lon}">${({ca:'Obrir la posició al mapa ↗',es:'Abrir posición en el mapa ↗',en:'Open position in map ↗',fr:'Ouvrir la position sur la carte ↗'})[currentLang]}</a></div>`;
 },err=>{
  const messages={
   ca:{1:'Has denegat el permís d’ubicació. Activa’l a la configuració del navegador.',2:'No s’ha pogut determinar la posició. Comprova el GPS i torna-ho a provar.',3:'La sol·licitud ha tardat massa. Torna-ho a provar en una zona amb millor cobertura.'},
   es:{1:'Has denegado el permiso de ubicación. Actívalo en los ajustes del navegador.',2:'No se ha podido determinar la posición. Comprueba el GPS e inténtalo de nuevo.',3:'La solicitud ha tardado demasiado. Vuelve a intentarlo en una zona con mejor cobertura.'},
   en:{1:'Location permission was denied. Enable it in your browser settings.',2:'Your position could not be determined. Check GPS and try again.',3:'The request timed out. Try again where reception is better.'},
   fr:{1:'Vous avez refusé la localisation. Activez-la dans les paramètres du navigateur.',2:'Position introuvable. Vérifiez le GPS et réessayez.',3:'La demande a expiré. Réessayez dans une zone mieux couverte.'}
  };
  out.textContent=messages[currentLang][err.code]||err.message;
 },{enableHighAccuracy:true,timeout:15000,maximumAge:10000});
});
function renderChecklist(){
 const container=$('checks');if(!container)return;
 container.innerHTML=CHECKS[currentLang].map((label,i)=>`<label class="check"><input type="checkbox" data-check="${i}"><span>${label}</span></label>`).join('');
}
$('reset')?.addEventListener('click',()=>$('checks').querySelectorAll('input').forEach(x=>x.checked=false));
function localDateInputValue(d=new Date()){return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`}
$('logdate').value=localDateInputValue();
if($('departureDate'))$('departureDate').value=localDateInputValue();
function readLogs(){
 let entries=[];try{entries=JSON.parse(localStorage.getItem('canyetLogs')||'[]')}catch{}
 const container=$('logs');container.replaceChildren();
 if(!entries.length){const p=document.createElement('p');p.textContent={ca:'Encara no hi ha anotacions.',es:'Todavía no hay anotaciones.',en:'There are no entries yet.',fr:'Aucune note pour le moment.'}[currentLang];container.append(p);return}
 entries.forEach(entry=>{const card=document.createElement('div');card.className='log';const date=document.createElement('small');date.textContent=entry.date;const note=document.createElement('div');note.textContent=entry.note;card.append(date,note);container.append(card)});
}
$('save')?.addEventListener('click',()=>{
 const note=$('lognote').value.trim();if(!note)return;let entries=[];try{entries=JSON.parse(localStorage.getItem('canyetLogs')||'[]')}catch{}
 entries.unshift({date:$('logdate').value,note});localStorage.setItem('canyetLogs',JSON.stringify(entries.slice(0,50)));$('lognote').value='';readLogs();
});
setLanguage(currentLang);readLogs();loadWeather();setInterval(loadWeather,15*60*1000);
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
