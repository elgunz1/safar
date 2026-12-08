export const places = [
  { id:'khinalig', region:'quba', category:'nature', name:['Xınalıq','Khinalig'], desc:['Qafqazın yamaclarında daş evlər və geniş dağ mənzərələri.','Stone houses and sweeping mountain views in the Caucasus.'], map:'Khinalug, Quba, Azerbaijan' },
  { id:'sheki', region:'sheki', category:'culture', name:['Şəki Xan Sarayı','Palace of the Sheki Khans'], desc:['Şəbəkə pəncərələri və rəngli divar naxışları ilə tanınan saray.','A palace known for its intricate stained glass and painted walls.'], map:'Palace of the Sheki Khans, Azerbaijan' },
  { id:'baku', region:'baku', category:'culture', name:['İçərişəhər','Baku Old City'], desc:['Qız qalasının ətrafında daş küçələri və tarixi həyətləri gəz.','Explore stone lanes and historic courtyards around the Maiden Tower.'], map:'Icherisheher, Baku, Azerbaijan' },
  { id:'lahij', region:'ismayilli', category:'culture', name:['Lahıc','Lahij'], desc:['Daş döşənmiş küçələrdə misgərlik emalatxanalarını kəşf et.','Discover coppersmith workshops along cobbled streets.'], map:'Lahij, Ismayilli, Azerbaijan' },
  { id:'goygol', region:'goygol', category:'nature', name:['Göygöl','Lake Goygol'], desc:['Meşə ilə əhatə olunan dağ gölünün mənzərəsini seyr et.','Take in the views of a mountain lake surrounded by forest.'], map:'Lake Goygol, Azerbaijan' },
  { id:'gobustan', region:'baku', category:'culture', name:['Qobustan','Gobustan'], desc:['Qayaüstü təsvirlər sərt qayalı landşaftın arasında yerləşir.','Rock carvings sit among the rugged boulders of Gobustan.'], map:'Gobustan Rock Art Cultural Landscape, Azerbaijan' },
  { id:'highlands', image:'hero', region:'quba', category:'nature', name:['Xınalıq ətrafı','Khinalig highlands'], desc:['Xınalıq ətrafındakı dağ yolları və açıq panoramalar.','Mountain roads and open panoramas around Khinalig.'], map:'Khinalug, Quba, Azerbaijan' },
  { id:'jidir', region:'karabakh', district:'shusha', category:'nature', name:['Cıdır düzü','Jidir Plain'], desc:['Şuşanın kənarındakı yaylaqdan Daşaltı dərəsinin meşəli yamacları görünür.','The plateau on the edge of Shusha looks out over the wooded slopes of the Dashalti valley.'], map:'Jidir Duzu, Shusha, Azerbaijan' },
  { id:'shusha', region:'karabakh', district:'shusha', category:'culture', name:['Şuşa qalası','Shusha Fortress'], desc:['Şuşanın qala divarları və Gəncə qapısı şəhərin tarixi girişini göstərir.','The fortress walls and Ganja Gate mark a historic entrance to Shusha.'], map:'Ganja Gate, Shusha Fortress, Azerbaijan' },
  { id:'lachin', region:'karabakh', district:'lachin', category:'nature', name:['Laçın mənzərəsi','Lachin panorama'], desc:['Dağ yamaclarına yayılan Laçın şəhərinin panoraması.','A panorama of Lachin, a town spread across the mountain slopes.'], map:'Lachin, Azerbaijan' },
  { id:'fuzuli', region:'karabakh', district:'fuzuli', category:'culture', name:['Qarğabazar karvansarası','Garghabazar Caravanserai'], desc:['Füzuli rayonunun Qarğabazar kəndində yerləşən tarixi daş karvansara.','A historic stone caravanserai in the village of Garghabazar in Fuzuli District.'], map:'Garghabazar Caravanserai, Fuzuli, Azerbaijan' },
  { id:'aghdam', region:'karabakh', district:'aghdam', category:'culture', name:['Ağdam Cümə məscidi','Aghdam Juma Mosque'], desc:['Ağdamın memarlıq irsindən, iki minarəli tarixi Cümə məscidi.','A historic mosque with twin minarets and a landmark of Aghdam’s architectural heritage.'], map:'Aghdam Juma Mosque, Azerbaijan' },
];

export const tours = [
  { id:'caucasus', image:'khinalig', region:'quba', days:1, price:65, placeIds:['khinalig','highlands'], name:['Quba və Xınalıq','Quba and Khinalig'], desc:['Dağ yolları, Xınalıq kəndi və panoramik dayanacaqlar.','Mountain roads, Khinalig village and scenic stops.'] },
  { id:'silk-road', image:'sheki', region:'sheki', days:2, price:145, placeIds:['sheki','lahij'], name:['Şəki və Lahıc','Sheki and Lahij'], desc:['Şəkinin memarlığı və Lahıcın misgərlik ənənəsi.','Sheki’s architecture and Lahij’s coppersmithing tradition.'] },
  { id:'baku-gobustan', image:'baku', region:'baku', days:1, price:75, placeIds:['baku','gobustan'], name:['Bakı və Qobustan','Baku and Gobustan'], desc:['İçərişəhərin daş küçələri və Qobustanın qayaüstü təsvirləri.','The stone lanes of the Old City and the rock art of Gobustan.'] },
  { id:'ismayilli-lahij', image:'lahij', region:'ismayilli', days:1, price:59, placeIds:['lahij'], demo:true, name:['İsmayıllı və Lahıc','Ismayilli and Lahij'], desc:['Lahıcın daş küçələri və misgərlik ənənəsi ilə tanışlıq.','An introduction to Lahij’s cobbled lanes and coppersmithing tradition.'] },
  { id:'goygol-lake', image:'goygol', region:'goygol', days:1, price:79, placeIds:['goygol'], demo:true, name:['Göygölə bir günlük səfər','A day at Lake Goygol'], desc:['Meşə ilə əhatə olunan dağ gölünü və sahil mənzərələrini kəşf et.','Discover the forest-fringed mountain lake and its shoreline views.'] },
  { id:'shusha-jidir', image:'shusha', region:'karabakh', days:1, price:89, placeIds:['shusha','jidir'], demo:true, name:['Şuşa qalası və Cıdır düzü','Shusha Fortress and Jidir Plain'], desc:['Şuşanın qala divarları və Cıdır düzünün dağ mənzərələri.','Shusha’s fortress walls and mountain views from Jidir Plain.'] },
];

export const regions = {
  quba:['Quba','Quba'], sheki:['Şəki','Sheki'], baku:['Bakı və ətrafı','Baku & surroundings'],
  ismayilli:['İsmayıllı','Ismayilli'], goygol:['Göygöl','Goygol'],
  karabakh:['Qarabağ və Şərqi Zəngəzur','Karabakh & East Zangezur'],
};

export const categories = { nature:['Təbiət','Nature'], culture:['Tarix və mədəniyyət','History & culture'] };
export const districts = { shusha:['Şuşa','Shusha'], lachin:['Laçın','Lachin'], fuzuli:['Füzuli','Fuzuli'], aghdam:['Ağdam','Aghdam'] };
export const karabakhRegion = 'karabakh';
export function isKarabakhPage(section, id) {
  return id === karabakhRegion && (section === 'explore' || section === 'planner');
}
export const regionalTravelInfo = 'https://www.tourism.gov.az/az/news/dovlet-turizm-agentliyinin-ve-reqemsal-inkishaf-ve-neqliyyat-nazirliyinin-birge-melumati-4';

export const copy = {
  home:['Ana səhifə','Home'], explore:['Kəşf et','Explore'], tours:['Tur paketləri','Tours'], planner:['Səyahət planlayıcısı','Trip planner'],
  plan:['Səyahətini planla','Plan your trip'], discover:['Məkanları kəşf et','Explore destinations'],
  heroTop:['AZƏRBAYCANI KƏŞF ET','EXPLORE AZERBAIJAN'], heroA:['Azərbaycanın','Discover a different'], heroB:['başqa üzünü kəşf et.','side of Azerbaijan.'],
  heroDesc:['Qafqazın dağ kəndlərindən Bakının daş küçələrinə. Gedəcəyin yeri tap, öz marşrutunu qur.','From Caucasus mountain villages to Baku’s stone lanes. Find your next stop and make the journey your own.'],
  heroPlace:['Xınalıq, Quba','Khinalig, Quba'], destinations:['Unudulmaz məkanlar','Places to remember'],
  destinationsDesc:['İlk dayanacağını Azərbaycanın fərqli bölgələrindən seç.','Choose your first stop from Azerbaijan’s diverse regions.'],
  allPlaces:['Bütün məkanlar','All destinations'], featuredTours:['Yola çıxmağa hazır turlar','Tours worth taking'],
  plannerPromo:['Marşrutunu özün qur.','Make the route your own.'],
  plannerPromoDesc:['Bölgəni və gün sayını seç. Təklif olunan marşrutu marağına uyğun dəyiş.','Choose a region and the length of your trip. Edit the suggested route to suit your interests.'],
  exploreDesc:['Haraya gedəcəyini bölgəyə və marağına görə seç.','Find places to visit by region and interest.'],
  toursDesc:['Turun marşrutuna bax və ətraflı məlumat üçün WhatsApp-a keç.','View the itinerary and head to WhatsApp for more details.'],
  plannerDesc:['Bir bölgə seç, neçə gün səyahət edəcəyini qeyd et və təklif olunan dayanacaqları dəyiş.','Choose a region and trip length, then edit the suggested stops.'],
  whatsapp:['WhatsApp-da soruş','Ask on WhatsApp'], details:['Ətraflı bax','View details'], maps:['Xəritədə aç','Open map'],
  contact:['Əlaqə','Contact'], credits:['Foto mənbələri','Photo credits'], menu:['Menyu','Menu'], footerDesc:['Azərbaycan üzrə səyahət bələdçisi və marşrut planlayıcısı.','A travel guide and trip planner for Azerbaijan.'],
  region:['Bölgə','Region'], interest:['Maraq növü','Interest'], search:['Məkan axtar','Search destinations'],
  allRegions:['Bütün bölgələr','All regions'], allInterests:['Bütün maraq növləri','All interests'], reset:['Filtrləri sıfırla','Reset filters'],
  empty:['Uyğun məkan tapılmadı.','No matching destinations.'], day:['Gün','Day'], duration:['Gün sayı','Number of days'], person:['nəfər','person'],
  emptyTours:['Hazırda yayımlanan tur paketi yoxdur.','There are no published tours yet.'],
  emptyRegionTours:['Bu bölgədə hazırda yayımlanan tur paketi yoxdur.','There are no published tours in this region yet.'],
  generate:['Marşrut yarat','Generate itinerary'], itinerary:['Sənin marşrutun','Your itinerary'],
  noStops:['Bu gün üçün dayanacaq əlavə et.','Add a stop for this day.'], add:['Əlavə et','Add'], remove:['Sil','Remove'],
  moveUp:['Yuxarı çək','Move up'], moveDown:['Aşağı çək','Move down'], chooseStop:['Məkan seç','Choose a destination'],
  limited:['Bu seçim üçün hazır dayanacaqlar məhduddur. Boş günlərə digər məkanları əlavə edə bilərsən.','There are limited suggested stops for these choices. Add other destinations to fill the open days.'],
  routeEmpty:['Həmin bölgədə bu maraq növünə uyğun dayanacaq tapılmadı. Maraq növünü dəyiş və ya məkanları əl ilə əlavə et.','No stops match that interest in this region. Change the interest or add destinations manually.'],
  sampleTour:['Nümunə tur və qiymət','Sample tour and pricing'],
  demoWhatsapp:['Demo keçidi WhatsApp-da hazır mətn açır. Safar-ın əlaqə nömrəsi əlavə olunanda mesaj həmin nömrəyə yönələcək.','The demo opens a draft in WhatsApp. It will direct messages to Safar once a contact number is configured.'],
  routeStops:['Marşrutdakı məkanlar','Itinerary stops'], dayUnit:['gün','day'], daysUnit:['gün','days'],
  plannerEmpty:['Seçimlərini etdikdən sonra marşrut burada görünəcək.','Your itinerary will appear here once you make your selections.'],
  skip:['Məzmuna keç','Skip to content'], az:['Azərbaycan dili','Azerbaijani'], en:['İngilis dili','English'],
  karabakh:['Qarabağ və Şərqi Zəngəzur','Karabakh & East Zangezur'],
  karabakhDesc:['Şuşanın qala divarlarından Laçının dağ mənzərələrinə, Füzulinin karvansarasına və Ağdamın memarlıq irsinə.','From Shusha’s fortress walls to Lachin’s mountain views, Fuzuli’s caravanserai and Aghdam’s architectural heritage.'],
  exploreKarabakh:['Qarabağı kəşf et','Explore Karabakh'],
  district:['Şəhər və rayon','City or district'], allDistricts:['Hamısı','All'],
  travelInfo:['Səfərdən əvvəl rəsmi giriş qaydalarını və icazəli marşrutları yoxla.','Before you travel, check official entry rules and permitted routes.'],
  officialTravelInfo:['Rəsmi səfər qaydaları','Official travel guidance'],
  planInRegion:['Bu bölgəyə səyahət planla','Plan a trip in this region'],
  downloadPlan:['Marşrutu yüklə','Download itinerary'],
  routeLabel:['Məkan təklifləri','Suggested places'],
};
