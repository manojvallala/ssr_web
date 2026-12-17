// Site content, carried over verbatim from the original static page.
// HTML entities (&mdash; &amp; ...) are kept as written and decoded where they are shown.

/* Announcement bar (items are joined with a gold "|"); an <a href="...">text</a> inside an item becomes a link */
export const ANNOUNCE = ["28 years in the rice field","SSR &amp; A+ Brands","Cleaned &middot; Milled &middot; Sorted","Call <a href=\"tel:+919963083339\">9963083339</a> / <a href=\"tel:+918019832780\">8019832780</a>"];

export const ANNOUNCE_TE = ["బియ్యం రంగంలో 28 ఏళ్లు","SSR &amp; A+ బ్రాండ్లు","శుభ్రపరచడం &middot; మిల్లింగ్ &middot; గ్రేడింగ్","కాల్ చేయండి <a href=\"tel:+919963083339\">9963083339</a> / <a href=\"tel:+918019832780\">8019832780</a>"];

/* Frequently asked questions: [question, answer] */
export const FAQS = [
 ["Steam rice or raw rice — which should I choose?","Choose steam rice for separate, non-sticky grains that stay good after cooking — ideal for daily meals, hotels and functions. Choose raw rice for softer rice that cooks quicker — ideal for home meals, tiffin and sweets. We make both."],
 ["Do you supply wholesale?","Yes. We supply traders, shops and caterers in 26 kg and 30 kg packs. Visit the mill to discuss quantities."],
 ["Which states do you supply?","We supply rice to Telangana, Andhra Pradesh, Maharashtra, Karnataka, Tamil Nadu, Madhya Pradesh and Goa."],
 ["Can you mill my own paddy?","Yes, we offer custom milling. Bring your paddy to the mill and we will process it and return clean, ready-to-cook rice."],
 ["Where is the mill?","On Miryalaguda–Kodad Road, opposite HP Petrol Bunk, Huzur Nagar, Telangana 508204."],
 ["How can I get in touch?","The easiest way is to visit the mill. Use the Directions button on this page to find us on Google Maps."]
];

export const FAQS_TE = [
 ["స్టీమ్ రైస్, రా రైస్ — ఏది ఎంచుకోవాలి?","విడివిడిగా, అంటుకోకుండా, వండిన తర్వాత కూడా బాగుండే అన్నం కావాలంటే స్టీమ్ రైస్ — రోజువారీ భోజనం, హోటళ్లు, శుభకార్యాలకు అనువైనది. మెత్తగా, త్వరగా ఉడికే అన్నం కావాలంటే రా రైస్ — ఇంటి భోజనం, టిఫిన్, తీపి వంటకాలకు అనువైనది. మేము రెండూ తయారు చేస్తాం."],
 ["మీరు హోల్‌సేల్‌గా సరఫరా చేస్తారా?","అవును. వ్యాపారులు, షాపులు, క్యాటరర్లకు 26 కేజీ, 30 కేజీ బస్తాల్లో సరఫరా చేస్తాం. పరిమాణాల గురించి మాట్లాడటానికి మిల్లుకు రండి."],
 ["మీరు ఏ రాష్ట్రాలకు సరఫరా చేస్తారు?","తెలంగాణ, ఆంధ్రప్రదేశ్, మహారాష్ట్ర, కర్ణాటక, తమిళనాడు, మధ్యప్రదేశ్, గోవా రాష్ట్రాలకు బియ్యం సరఫరా చేస్తాం."],
 ["నా సొంత వడ్లను మిల్లింగ్ చేస్తారా?","అవును, కస్టమ్ మిల్లింగ్ చేస్తాం. మీ వడ్లను మిల్లుకు తీసుకురండి — శుభ్రమైన, వండటానికి సిద్ధమైన బియ్యంగా చేసి ఇస్తాం."],
 ["మిల్లు ఎక్కడ ఉంది?","మిర్యాలగూడ–కోదాడ రోడ్డు, HP పెట్రోల్ బంక్ ఎదురుగా, హుజూర్‌నగర్, తెలంగాణ 508204."],
 ["మమ్మల్ని ఎలా సంప్రదించాలి?","మిల్లుకు నేరుగా రావడమే సులభం. గూగుల్ మ్యాప్స్‌లో మమ్మల్ని కనుగొనడానికి ఈ పేజీలోని దారి బటన్‌ను ఉపయోగించండి."]
];

/* The SSR story: [title, text, [chips]] per chapter; each chapter's clip is listed in components/Story.jsx (CLIPS) */
export const CH = [
  ["The season begins","Before there is rice, there is rain. Across the Telangana countryside, farmers prepare their fields and plant paddy as the monsoon arrives.",["Monsoon planting","Local farms"]],
  ["Fields turn gold","Over a few patient months the green seedlings grow tall and ripen to gold. We stay close to the farmers who grow our paddy.",["Grown by local farmers","Ripening paddy"]],
  ["The harvest","When the stalks turn golden the paddy is cut, bundled and threshed &mdash; the busiest and happiest weeks of the farming year.",["Cut at the right time","Threshed &amp; bagged"]],
  ["Procurement at the mill gate","Harvested paddy is carried in from the fields to our Huzur Nagar yard. Every lot is weighed fairly and checked for moisture and quality before it is accepted.",["Fair weighing","Moisture check","Quality graded"]],
  ["Pre-cleaning","Dust, chaff, straw and stones are taken out so that only clean paddy moves on to the next stage.",["Sieving","Air blowing","Stone removal"]],
  ["Drying, hulling &amp; milling","Once dried to the right moisture, the paddy passes through modern rollers that remove the husk and bran one careful pass at a time, keeping the grain whole.",["Even drying","Husk separated","Whole grains"]],
  ["Polishing &amp; grading","Grain is polished to a clean finish and graded by size, so every bag holds grains of an even length.",["Polished finish","Size grading"]],
  ["Colour sortex","Next the rice runs through our colour sortex. It checks the falling grains one by one and blows out any discoloured, chalky or broken grain with a quick puff of air, so only clean, even rice moves on to packing.",["Grain-by-grain check","Discoloured grains out","Clean, even rice"]],
  ["Weighed, sealed, packed","Rice is weighed into 26 kg and 30 kg bags for families, shops and caterers, then sealed and stacked, ready to leave the mill.",["26 kg &amp; 30 kg bags","Hygienically sealed"]],
  ["Home","From our mill to your kitchen &mdash; fluffy, fragrant, honest rice. That is the SSR story, grain by grain.",["Fresh from the mill","Delivered with care"]]
 ];

export const CH_TE = [
  ["కాలం మొదలవుతుంది","బియ్యానికి ముందు వాన వస్తుంది. తెలంగాణ పల్లెల్లో రుతుపవనాలు రాగానే రైతులు పొలాలు సిద్ధం చేసి వరి నాట్లు వేస్తారు.",["వర్షాకాలపు నాట్లు","స్థానిక పొలాలు"]],
  ["పొలాలు బంగారు రంగులోకి","కొన్ని నెలల ఓపికతో పచ్చని నారు ఎదిగి బంగారు రంగులో పండుతుంది. మా వడ్లు పండించే రైతులకు మేము ఎప్పుడూ దగ్గరగా ఉంటాం.",["స్థానిక రైతులు పండించినవి","పండుతున్న వరి"]],
  ["కోతలు","కంకులు బంగారు రంగులోకి మారగానే వరిని కోసి, కట్టలు కట్టి, నూర్పిడి చేస్తారు &mdash; రైతు ఏడాదిలో అత్యంత హడావిడి, సంతోషకరమైన రోజులు.",["సరైన సమయంలో కోత","నూర్పిడి &amp; బస్తాల్లో"]],
  ["మిల్లు గేటు వద్ద కొనుగోలు","కోసిన వడ్లు పొలాల నుండి హుజూర్‌నగర్‌లోని మా యార్డుకు వస్తాయి. ప్రతి లాట్‌ను న్యాయంగా తూకం వేసి, తేమ, నాణ్యత పరీక్షించాకే తీసుకుంటాం.",["న్యాయమైన తూకం","తేమ పరీక్ష","నాణ్యత గ్రేడింగ్"]],
  ["ముందస్తు శుభ్రత","దుమ్ము, తాలు, గడ్డి, రాళ్లు తొలగిస్తాం &mdash; శుభ్రమైన వడ్లు మాత్రమే తర్వాతి దశకు వెళ్తాయి.",["జల్లెడ పట్టడం","గాలి ఊదడం","రాళ్ల తొలగింపు"]],
  ["ఆరబెట్టడం, పొట్టు తీయడం &amp; మిల్లింగ్","సరైన తేమకు ఆరిన తర్వాత వడ్లు ఆధునిక రోలర్ల ద్వారా వెళ్తాయి &mdash; పొట్టు, తవుడు ఒక్కో దశలో జాగ్రత్తగా తొలగి, గింజ పూర్తిగా ఉంటుంది.",["సమంగా ఆరబెట్టడం","పొట్టు వేరు","పూర్తి గింజలు"]],
  ["పాలిష్ &amp; గ్రేడింగ్","బియ్యాన్ని శుభ్రంగా పాలిష్ చేసి, సైజు ప్రకారం గ్రేడ్ చేస్తాం &mdash; అందుకే ప్రతి బస్తాలో ఒకే పొడవు గల గింజలు.",["మెరుగైన పాలిష్","సైజు గ్రేడింగ్"]],
  ["కలర్ సార్టెక్స్","తర్వాత బియ్యం మా కలర్ సార్టెక్స్ గుండా వెళ్తుంది. పడుతున్న గింజలను ఒక్కొక్కటిగా పరిశీలించి, రంగు మారిన, సుద్ద, విరిగిన గింజలను చిన్న గాలి దెబ్బతో బయటకు నెట్టేస్తుంది &mdash; శుభ్రమైన, సమానమైన బియ్యం మాత్రమే ప్యాకింగ్‌కు వెళ్తుంది.",["గింజ గింజ పరిశీలన","రంగు మారిన గింజలు తొలగింపు","శుభ్రమైన, సమానమైన బియ్యం"]],
  ["తూకం, సీల్, ప్యాకింగ్","కుటుంబాలు, షాపులు, క్యాటరర్ల కోసం బియ్యాన్ని తూకం వేసి 26 కేజీ, 30 కేజీ బస్తాల్లో నింపి, సీల్ చేసి, మిల్లు నుండి బయలుదేరడానికి సిద్ధం చేస్తాం.",["26 కేజీ &amp; 30 కేజీ బస్తాలు","పరిశుభ్రంగా సీల్"]],
  ["ఇంటికి","మా మిల్లు నుండి మీ వంటింటికి &mdash; మెత్తని, సువాసన గల, నిజాయితీ బియ్యం. గింజ గింజలో SSR కథ ఇదే.",["మిల్లు నుండి తాజాగా","శ్రద్ధగా డెలివరీ"]]
 ];

/* Rice finder texts */
export const UI = {
  en:{kicker:"Rice finder",title:"Find your rice",sub:"Answer two questions and we&rsquo;ll suggest one of our five varieties.",q1:"1. What are you cooking?",q2:"2. How do you like it?",
      wait:"Your suggestion will appear here.",rec:"Our suggestion",wa:"Enquire on WhatsApp",see:"See it in our range",reset:"Start over",
      msg:n=>"Hello SSR Rice Mill, I would like to enquire about "+n+". Please share price and availability."},
  te:{kicker:"బియ్యం ఎంపిక",title:"మీ బియ్యాన్ని కనుగొనండి",sub:"రెండు ప్రశ్నలకు జవాబు ఇవ్వండి, మా ఐదు రకాల్లో ఒకటి సూచిస్తాం.",q1:"1. మీరు ఏమి వండుతున్నారు?",q2:"2. అన్నం ఎలా ఇష్టం?",
      wait:"మీకు సరిపోయే బియ్యం ఇక్కడ కనిపిస్తుంది.",rec:"మా సూచన",wa:"వాట్సాప్‌లో అడగండి",see:"మా రకాల్లో చూడండి",reset:"మళ్లీ మొదలుపెట్టండి",
      msg:n=>"నమస్తే SSR రైస్ మిల్, "+n+" గురించి తెలుసుకోవాలనుకుంటున్నాను. దయచేసి ధర, లభ్యత వివరాలు పంపండి."}
 };

/* Rice finder: question 1 options [id, English, Telugu] */
export const DISH = [["daily","Daily meals","రోజువారీ భోజనం"],["wed","Weddings &amp; functions","పెళ్లిళ్లు &amp; శుభకార్యాలు"],["biry","Biryani &amp; pulao","బిర్యానీ &amp; పులావ్"],["tiff","Tiffin &amp; light meals","టిఫిన్ &amp; తేలికపాటి భోజనం"]];

/* Rice finder: question 2 options [id, English, Telugu] */
export const TEX = [["firm","Firm &amp; separate","గట్టిగా, విడివిడిగా"],["soft","Soft &amp; fluffy","మెత్తగా, పొంగుగా"]];

/* Rice finder: which rice for which answers ("dish-texture" first, then "dish" for any texture) */
export const PICK = {"daily-firm":"bpt","daily-soft":"hmt","wed":"jsrs","biry":"jeera","tiff":"jsro"};

/* Rice finder: the five varieties; li = position in the "Our rice varieties" list (0 = first) */
export const RICE = {
  jsrs:{li:0,name:"JSR Kolam Steam Rice",en:"Lachkari Kolam, steamed and graded by size. It cooks soft, with separate grains that hold their shape. A common choice for weddings and functions.",
        te:"లచ్కారీ కోలం, స్టీమ్ చేసి సైజు ప్రకారం గ్రేడ్ చేసినది. అన్నం మెత్తగా, ఆకారం చెడని విడివిడి గింజలతో వస్తుంది. పెళ్లిళ్లు, శుభకార్యాలకు ఎక్కువగా ఎంచుకునే బియ్యం."},
  jsro:{li:1,name:"JSR Kolam Old Raw Rice",en:"Kolam rice, milled raw and then aged. Aged rice cooks lighter and more separate than new rice.",
        te:"ముడిగా మిల్లింగ్ చేసి, నిల్వ ఉంచిన కోలం బియ్యం. పాత బియ్యం కొత్త బియ్యం కంటే తేలికగా, విడివిడిగా ఉడుకుతుంది."},
  hmt:{li:2,name:"HMT Steam Rice",en:"HMT rice, steamed before milling. It cooks soft but not sticky. Everyday rice for homes, hotels and trade.",
        te:"మిల్లింగ్‌కు ముందు స్టీమ్ చేసిన HMT బియ్యం. అన్నం మెత్తగా ఉంటుంది, కానీ అంటుకోదు. ఇళ్లు, హోటళ్లు, వ్యాపారానికి రోజువారీ బియ్యం."},
  jeera:{li:3,name:"Jeera Rice",en:"Short, aromatic grains that take up ghee and spices well. For jeera rice, pulao and biryani.",
        te:"నెయ్యి, మసాలాను బాగా పీల్చుకునే పొట్టి, సువాసన గింజలు. జీరా రైస్, పులావ్, బిర్యానీకి."},
  bpt:{li:4,name:"BPT Sona Masuri Steam Rice",en:"Medium-grain Sona Masuri, steamed before milling. It cooks firm and separate. Everyday rice in many Telugu homes.",
        te:"మిల్లింగ్‌కు ముందు స్టీమ్ చేసిన మధ్యస్థ గింజ సోనా మసూరి. అన్నం గట్టిగా, విడివిడిగా వస్తుంది. చాలా తెలుగు ఇళ్లలో రోజూ వండే బియ్యం."}
 };

/* Pre-filled emails [subject, message] per place and language */
export const MAIL = {
  visit:{en:["Rice enquiry – SSR Rice Mill","Hello SSR Rice Mill,\n\nI would like to know about your rice varieties, prices and availability. Please share the details.\n\nRice and quantity needed:\nName:\nPhone:\nLocation:\n\nThank you."],
         te:["బియ్యం విచారణ – SSR రైస్ మిల్","నమస్తే SSR రైస్ మిల్,\n\nమీ బియ్యం రకాలు, ధరలు, లభ్యత గురించి తెలుసుకోవాలనుకుంటున్నాను. దయచేసి వివరాలు పంపండి.\n\nకావలసిన బియ్యం, పరిమాణం:\nపేరు:\nఫోన్:\nఊరు:\n\nధన్యవాదాలు."]},
  foot:{en:["Enquiry from your website – SSR Rice Mill","Hello SSR Rice Mill,\n\nI found your website and would like to get in touch about:\n\n\nName:\nPhone:\n\nThank you."],
        te:["వెబ్‌సైట్ నుండి విచారణ – SSR రైస్ మిల్","నమస్తే SSR రైస్ మిల్,\n\nమీ వెబ్‌సైట్ చూశాను. ఈ విషయం గురించి మాట్లాడాలి:\n\n\nపేరు:\nఫోన్:\n\nధన్యవాదాలు."]}
 };

/* Rice bag enquiry sheet ("Our rice varieties"): {RICE} = the rice as named on the bag. The message is head, the rice,
   pack size, number of bags, ask, thanks; the email adds the form lines (components/Enquiry.jsx) */
export const ENQ = {
  en:{"cta":"Enquire","aria":"Enquire about {RICE}","kicker":"Price & availability enquiry","size":"Pack size","qty":"Number of bags","less":"One bag less","more":"One bag more","prev":"Your message","pick":"Choose a pack size first","wa":"Send on WhatsApp","mail":"Send by email","note":"Opens with this message ready to send.","close":"Close","head":"Hello SSR Rice Mill,\nI would like to enquire about this rice:","lrice":"Rice","ask":"Please share the price and availability.","thanks":"Thank you.","sub":"Rice enquiry – {RICE} – SSR Rice Mill","form":"Name:\nPhone:\nLocation:"},
  te:{"cta":"వివరాలు అడగండి","aria":"{RICE} గురించి అడగండి","kicker":"ధర, లభ్యత విచారణ","size":"బస్తా బరువు","qty":"బస్తాల సంఖ్య","less":"ఒక బస్తా తగ్గించండి","more":"ఒక బస్తా పెంచండి","prev":"మీ సందేశం","pick":"ముందుగా బస్తా బరువు ఎంచుకోండి","wa":"వాట్సాప్‌లో పంపండి","mail":"ఈమెయిల్‌లో పంపండి","note":"ఈ సందేశం సిద్ధంగా తెరుచుకుంటుంది — పంపితే చాలు.","close":"మూసివేయండి","head":"నమస్తే SSR రైస్ మిల్,\nఈ బియ్యం గురించి తెలుసుకోవాలనుకుంటున్నాను:","lrice":"బియ్యం","ask":"దయచేసి ధర, లభ్యత వివరాలు పంపండి.","thanks":"ధన్యవాదాలు.","sub":"బియ్యం విచారణ – {RICE} – SSR రైస్ మిల్","form":"పేరు:\nఫోన్:\nఊరు:"}
 };

/* Laptop call panel texts */
export const CALL_T = {
  en:{title:"Call SSR Rice Mill",note:"You&rsquo;re on a computer &mdash; dial this number from your phone, or:",copy:"Copy number",copied:"Number copied",wa:"Chat on WhatsApp",app:"Call with an app on this computer",close:"Close",
      msg:"Hello SSR Rice Mill, I found your website and have an enquiry. Please get in touch with me."},
  te:{title:"SSR రైస్ మిల్‌కు కాల్ చేయండి",note:"మీరు కంప్యూటర్‌లో ఉన్నారు &mdash; ఈ నంబర్‌కు మీ ఫోన్ నుండి కాల్ చేయండి, లేదా:",copy:"నంబర్ కాపీ చేయండి",copied:"నంబర్ కాపీ అయింది",wa:"వాట్సాప్‌లో చాట్ చేయండి",app:"ఈ కంప్యూటర్‌లోని యాప్‌తో కాల్ చేయండి",close:"మూసివేయండి",
      msg:"నమస్తే SSR రైస్ మిల్, మీ వెబ్‌సైట్ చూశాను, ఒక విషయం అడగాలి. దయచేసి నన్ను సంప్రదించండి."}
 };

/* English -> Telugu for every text written in the page (keys are the English text with spaces collapsed) */
export const TE = {"SSR Rice Mill · Huzur Nagar, Telangana":"SSR రైస్ మిల్ · హుజూర్‌నగర్, తెలంగాణ","Quality rice,":"హుజూర్‌నగర్‌లో","Quality rice":"నాణ్యమైన బియ్యం","We buy paddy from local farmers and turn it into clean, golden, nutritious rice — milled, sorted and packed at our own modern mill.":"స్థానిక రైతుల నుండి వడ్లు కొని, మా సొంత ఆధునిక మిల్లులోనే మిల్లింగ్ చేసి, గ్రేడింగ్ చేసి, ప్యాక్ చేస్తాం — శుభ్రమైన, బంగారు రంగు, పోషకాలతో నిండిన బియ్యం మీ కోసం.","Clean":"శుభ్రపరచడం","dust, stones & chaff removed":"దుమ్ము, రాళ్లు, పొట్టు తొలగింపు","Japanese technology":"జపాన్ సాంకేతికత","Milled with Satake":"సటాకే సాంకేతికతతో మిల్లింగ్","Our rice is cleaned, polished and sorted with Japanese Satake technology, so only clean, even, whole grains go into your bag.":"మా బియ్యాన్ని జపాన్ సటాకే సాంకేతికతతో శుభ్రం చేసి, పాలిష్ చేసి, గ్రేడింగ్ చేస్తాం — అందుకే మీ బస్తాలో శుభ్రమైన, సమానమైన, విరగని గింజలు మాత్రమే ఉంటాయి.","Discoloured grains out":"రంగు మారిన గింజలు తొలగింపు","Chalky & broken grains out":"సుద్ద, విరిగిన గింజలు తొలగింపు","Stones & stray seeds out":"రాళ్లు, ఇతర గింజలు తొలగింపు","Our rice":"మా బియ్యం",
  "Gallery":"గ్యాలరీ",
  "Our story":"మా కథ",
  "About":"మా గురించి",
  "FAQ":"ప్రశ్నలు",
  "Visit":"సందర్శన",
  "Contact us":"సంప్రదించండి",
  "About us":"మా గురించి",
  "Contact":"సంప్రదించండి",
  "Explore":"చూడండి",
  "Directions":"దారి వివరాలు",
  "Quick links":"త్వరిత లింకులు",
  "SSR Rice Mill":"SSR రైస్ మిల్",
  "milled fresh":"తాజాగా మిల్లింగ్ చేసిన",
  "in Huzur Nagar.":"నాణ్యమైన బియ్యం.",
  "See how we make it":"మేము ఎలా తయారుచేస్తామో చూడండి",
  "Visit the mill":"మిల్లును సందర్శించండి",
  "Wholesale supply":"హోల్‌సేల్ సరఫరా",
  "Custom milling":"మీ వడ్లకు మిల్లింగ్",
  "28 years in the rice field":"బియ్యం రంగంలో 28 ఏళ్లు",
  "Buy paddy":"వడ్లు కొనుగోలు",
  "from local farmers":"స్థానిక రైతుల నుండి",
  "Mill & polish":"మిల్లింగ్ & పాలిష్",
  "on modern machines":"ఆధునిక యంత్రాలపై",
  "Sort & pack":"గ్రేడింగ్ & ప్యాకింగ్",
  "ready for kitchens & trade":"ఇంటికి, వ్యాపారానికి సిద్ధం",
  "28 years":"28 ఏళ్లు",
  "of experience in the rice field":"బియ్యం రంగంలో అనుభవం",
  "100% natural":"100% సహజం",
  "No additives, ever":"ఎలాంటి కలుపులు లేవు",
  "Satake technology":"సటాకే సాంకేతికత",
  "From Japan":"జపాన్ నుండి",
  "Freshly packed":"తాజాగా ప్యాక్",
  "Sealed at the mill":"మిల్లులోనే సీల్",
  "From paddy field to your plate":"వరి పొలం నుండి మీ కంచం వరకు",
  "Follow every grain through ten stages — the way SSR grows, gathers, mills and delivers rice.":"ప్రతి గింజ ప్రయాణాన్ని పది దశల్లో చూడండి — SSR బియ్యం ఎలా పండుతుంది, సేకరించబడుతుంది, మిల్లింగ్ అవుతుంది, మీ దాకా చేరుతుంది.",
  "Shop the rice":"బియ్యం చూడండి",
  "Delivering freshness from our mill to your table":"మా మిల్లు నుండి మీ భోజనానికి తాజాదనం",
  "From the paddy fields of Telangana to homes across the region — every bag is cleaned, milled and sorted with care at Sri Sai Ramana Modern Rice Mill, and delivered with love.":"తెలంగాణ వరి పొలాల నుండి ఈ ప్రాంతంలోని ప్రతి ఇంటికి — ప్రతి బస్తాను శ్రీ సాయి రమణ మోడర్న్ రైస్ మిల్‌లో శ్రద్ధగా శుభ్రపరిచి, మిల్లింగ్ చేసి, గ్రేడ్ చేసి, ప్రేమతో అందిస్తాం.",
  "With":"",
  "28 years of experience in the rice field":"బియ్యం రంగంలో 28 ఏళ్ల అనుభవంతో",
  ", our two brands,":", మా రెండు బ్రాండ్లు",
  "and":"మరియు",
  ", bring you tasty, traditional, classic rice.":" మీకు రుచికరమైన, సంప్రదాయమైన, క్లాసిక్ బియ్యాన్ని అందిస్తాయి.",
  "Cleaned.":"శుభ్రపరిచి.",
  "Sorted.":"గ్రేడ్ చేసి.",
  "Milled.":"మిల్లింగ్ చేసి.",
  "Our two brands · SSR & A+":"మా రెండు బ్రాండ్లు · SSR & A+",
  "Our rice varieties":"మా బియ్యం రకాలు",
  "Cleaned, milled and packed at our own mill in Huzur Nagar — under two brands.":"హుజూర్‌నగర్‌లోని మా సొంత మిల్లులో శుభ్రపరిచి, మిల్లింగ్ చేసి, ప్యాక్ చేసినవి — రెండు బ్రాండ్ల పేరుతో.",
  "Tasty · Traditional · Classic":"రుచికరం · సంప్రదాయం · క్లాసిక్",
  "Certifications":"ధ్రువీకరణలు","FSSAI licensed":"FSSAI లైసెన్స్ పొందినది","Lic. No.":"లైసెన్స్ నం.","100% vegetarian":"100% శాకాహారం","Pure rice, nothing added":"స్వచ్ఛమైన బియ్యం, ఏమీ కలపలేదు",
  "Printed on every SSR bag":"ప్రతి SSR బస్తాపై ముద్రించిన మాట",
  "Tasty":"రుచికరం","Traditional":"సంప్రదాయం","Classic":"క్లాసిక్",
  "Soft, separate grains that carry the full flavour of good paddy.":"మంచి వడ్ల పూర్తి రుచిని నిలుపుకునే మెత్తని, విడివిడి గింజలు.",
  "Milled the time-honoured way, just as Telangana kitchens have always known it.":"తెలంగాణ వంటిళ్లకు ఎప్పటినుంచో తెలిసిన పాత పద్ధతిలోనే మిల్లింగ్ చేసినది.",
  "Kolam, HMT and Sona Masuri — the grains families come back to, year after year.":"కొలం, HMT, సోనా మసూరి — ఏళ్ల తరబడి కుటుంబాలు మళ్లీ మళ్లీ ఎంచుకునే బియ్యం.",
  "Premium Quality · Tasty, Traditional, Classic":"ప్రీమియం నాణ్యత · రుచికరం, సంప్రదాయం, క్లాసిక్",
  "Premium “SIZER” Quality":"ప్రీమియం “సైజర్” నాణ్యత",
  "Premium Quality · Pink pack":"ప్రీమియం నాణ్యత · పింక్ ప్యాక్",
  "Premium Quality":"ప్రీమియం నాణ్యత",
  "JSR Sizer Lachkari Kolam Rice · Premium Quality":"JSR Sizer Lachkari Kolam Rice · ప్రీమియం నాణ్యత",
  "Every variety comes in 26 kg and 30 kg packs. Ask at the mill for the full range.":"ప్రతి రకం 26 కేజీ, 30 కేజీ బస్తాల్లో లభిస్తుంది. పూర్తి రకాల కోసం మిల్లులో అడగండి.","26 kg":"26 కేజీ","30 kg":"30 కేజీ","Available in 26 kg and 30 kg packs":"26 కేజీ, 30 కేజీ బస్తాల్లో లభిస్తుంది",
  "SSR in pictures":"చిత్రాల్లో SSR",
  "Rooted in hard work, delivered with quality.":"కష్టంలో పుట్టి, నాణ్యతతో మీ దాకా.",
  "Prefer to see it first?":"ముందుగా చూడాలనుకుంటున్నారా?",
  "Walk into the mill on Miryalaguda–Kodad Road and pick your bag in person.":"మిర్యాలగూడ–కోదాడ రోడ్డులోని మా మిల్లుకు వచ్చి, మీ బస్తాను మీరే ఎంచుకోండి.",
  "Get directions":"దారి చూడండి",
  "Our promise":"మా హామీ",
  "Three things we never compromise on at SSR.":"SSRలో మేము ఎప్పుడూ రాజీపడని మూడు విషయాలు.",
  "Honest grain":"నిజాయితీ గల గింజ",
  "Clean, whole kernels with nothing added — just good paddy and careful milling.":"ఏమీ కలపని శుభ్రమైన, పూర్తి గింజలు — మంచి వడ్లు, జాగ్రత్తైన మిల్లింగ్ మాత్రమే.",
  "Modern & hygienic":"ఆధునికం & పరిశుభ్రం",
  "Machine-assisted cleaning, sorting and packing keep every batch consistent.":"యంత్రాలతో శుభ్రపరచడం, గ్రేడింగ్, ప్యాకింగ్ వల్ల ప్రతి బ్యాచ్ ఒకే నాణ్యతతో ఉంటుంది.",
  "Rooted locally":"స్థానికంగా వేళ్లూనుకుని",
  "We work with farmers and families from Miryalaguda, Kodad and the surrounding villages.":"మిర్యాలగూడ, కోదాడ మరియు చుట్టుపక్కల గ్రామాల రైతులు, కుటుంబాలతో కలిసి పనిచేస్తాం.",
  "Frequently asked questions":"తరచుగా అడిగే ప్రశ్నలు",
  "Everything you need to know about our rice and deliveries.":"మా బియ్యం, డెలివరీల గురించి మీరు తెలుసుకోవాల్సినవన్నీ.",
  "Sri Sai Ramana Modern Rice Mill":"శ్రీ సాయి రమణ మోడర్న్ రైస్ మిల్",
  "Miryalaguda – Kodad Rd,":"మిర్యాలగూడ – కోదాడ రోడ్డు,",
  "Opposite HP Petrol Bunk,":"HP పెట్రోల్ బంక్ ఎదురుగా,",
  "Huzur Nagar, Telangana 508204":"హుజూర్‌నగర్, తెలంగాణ 508204",
  "Chat on WhatsApp":"వాట్సాప్‌లో చాట్ చేయండి",
  "Premium rice milled with care for everyday meals and special moments. Grain you can trust, straight from the mill.":"రోజువారీ భోజనాలకు, ప్రత్యేక సందర్భాలకు శ్రద్ధగా మిల్లింగ్ చేసిన ప్రీమియం బియ్యం. నమ్మదగిన గింజ, నేరుగా మిల్లు నుండి.",
  "© 2026 Sri Sai Ramana Modern Rice Mill. All rights reserved.":"© 2026 శ్రీ సాయి రమణ మోడర్న్ రైస్ మిల్. సర్వ హక్కులు ప్రత్యేకించబడ్డాయి.","Crafted with {heart} by {brisk}":"ప్రేమతో {heart} {brisk} రూపొందించింది","Brisk Collective (opens in a new tab)":"Brisk Collective (కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)",
  
  "Sri Sai Ramana Modern Rice Mill (SSR)":"శ్రీ సాయి రమణ మోడర్న్ రైస్ మిల్ (SSR)",
  "Menu":"మెనూ",
  "Close menu":"మెనూ మూసివేయండి",
  "Call":"కాల్","WhatsApp":"వాట్సాప్","Quick contact":"త్వరిత సంప్రదింపు","Read more":"ఇంకా చదవండి","Show less":"తక్కువ చూపించు",
  "Nothing goes to waste":"ఏదీ వృథా కాదు","Rice by-products":"బియ్యం ఉప ఉత్పత్తులు","Milling gives more than rice. The husk, bran and broken grains that come off the paddy each go on to a useful second life.":"మిల్లింగ్‌లో వచ్చేది బియ్యం మాత్రమే కాదు. వడ్ల నుండి వచ్చే పొట్టు, తవుడు, నూకలు — ప్రతిదీ మరో ఉపయోగకరమైన పనికి వెళ్తుంది.","Inside a grain of paddy":"వడ్ల గింజ లోపల","Husk":"పొట్టు","Bran":"తవుడు","Rice":"బియ్యం","Broken rice":"నూకలు","From 100 kg of paddy":"100 కేజీల వడ్ల నుండి","about {n} kg":"సుమారు {n} కేజీ","Typical figures — they vary with the paddy and the season.":"సాధారణ లెక్కలు — వడ్ల రకం, సీజన్‌ను బట్టి మారుతాయి.","The hard golden shell around each grain — the first thing milling removes.":"ప్రతి గింజ చుట్టూ ఉండే గట్టి బంగారు రంగు పొర — మిల్లింగ్‌లో మొదట తీసేది ఇదే.","The thin brown layer under the husk, polished off to give white rice. It is rich in oil and nutrients.":"పొట్టు కింద ఉండే పలుచని గోధుమ రంగు పొర; దీన్ని పాలిష్ చేసి తీస్తేనే తెల్ల బియ్యం వస్తాయి. ఇందులో నూనె, పోషకాలు ఎక్కువ.","Grains that break during milling. Our graders and sorters take them out, so your bag holds whole grains.":"మిల్లింగ్‌లో విరిగిన గింజలు. మా గ్రేడర్లు, సార్టర్లు వీటిని వేరు చేస్తాయి — అందుకే మీ బస్తాలో నిండు గింజలే ఉంటాయి.","Used for":"ఉపయోగాలు","Boiler & kiln fuel":"బాయిలర్, బట్టీలకు ఇంధనం","Biomass power":"బయోమాస్ విద్యుత్","Ash for steel & cement":"స్టీల్, సిమెంట్ కోసం బూడిద","Rice bran oil":"రైస్ బ్రాన్ ఆయిల్","Cattle & poultry feed":"పశువులు, కోళ్ల దాణా","Fish feed":"చేపల దాణా","Idli & dosa batter":"ఇడ్లీ, దోశ పిండి","Rice rava & flour":"బియ్యం రవ్వ, పిండి","Poultry feed":"కోళ్ల దాణా","Need bran, husk or broken rice in bulk?":"తవుడు, పొట్టు లేదా నూకలు పెద్ద మొత్తంలో కావాలా?","Ask us on WhatsApp":"వాట్సాప్‌లో అడగండి","Ask us on WhatsApp about by-products (opens in a new tab)":"ఉప ఉత్పత్తుల గురించి వాట్సాప్‌లో అడగండి (కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)",
  "Our storage godown, stacked high with jute bags":"జనపనార బస్తాలు ఎత్తుగా పేర్చిన మా గోదాం","Our steam boiler, which makes the steam for our steam rice":"మా స్టీమ్ రైస్ కోసం ఆవిరిని తయారు చేసే మా స్టీమ్ బాయిలర్",
  "Steam rice or raw rice?":"స్టీమ్ రైస్ లేదా రా రైస్?","We make both. Here is how they differ, so you can pick the right rice for your kitchen.":"మేము రెండూ తయారు చేస్తాం. వీటి మధ్య తేడా ఇదే — మీ వంటింటికి సరైన బియ్యం ఎంచుకోండి.","Steam rice":"స్టీమ్ రైస్","Raw rice":"రా రైస్","Separate · non-sticky · holds its shape":"విడివిడిగా · అంటుకోదు · ఆకారం చెడదు","Soft · light · quick to cook":"మెత్తగా · తేలికగా · త్వరగా ఉడుకుతుంది","The paddy is soaked and steamed before milling. This sets each grain firm, so it comes through whole and cooks up separate and non-sticky — and it stays good for hours after cooking.":"మిల్లింగ్‌కు ముందు వడ్లను నానబెట్టి ఆవిరి పెడతాం. దీంతో ప్రతి గింజ గట్టిపడి, విరగకుండా నిండుగా వస్తుంది; అన్నం విడివిడిగా, అంటుకోకుండా ఉడుకుతుంది — వండిన తర్వాత కూడా గంటల పాటు బాగుంటుంది.","Milled straight from dried paddy, with no steaming. It cooks softer and quicker, with a light, natural taste. Aged (old) raw rice cooks up fluffier and more separate.":"ఆవిరి పెట్టకుండా, ఆరబెట్టిన వడ్ల నుండి నేరుగా మిల్లింగ్ చేస్తాం. అన్నం మెత్తగా, త్వరగా ఉడుకుతుంది; తేలికైన సహజ రుచి ఉంటుంది. పాత ముడి బియ్యం మరింత పొంగుగా, విడివిడిగా ఉడుకుతుంది.","Best for":"అనువైనది","Daily meals, hotels, catering & functions":"రోజువారీ భోజనం, హోటళ్లు, క్యాటరింగ్, శుభకార్యాలు","Home meals, tiffin, pongal & sweets":"ఇంటి భోజనం, టిఫిన్, పొంగలి, తీపి వంటకాలు","Our steam rice":"మా స్టీమ్ రైస్","Our raw rice":"మా రా రైస్","How it is made":"తయారీ విధానం","Paddy":"వడ్లు","Soak":"నానబెట్టి","Steam":"ఆవిరి పెట్టి","Dry":"ఆరబెట్టి","Mill":"మిల్లింగ్",
  "Previous picture":"ముందటి చిత్రం","Previous chapter":"ముందటి అధ్యాయం","Next chapter":"తర్వాతి అధ్యాయం",
  "Next picture":"తర్వాతి చిత్రం",
  "Varieties we make":"మేము తయారుచేసే రకాలు",
  "Sri Sai Ramana Modern Rice Mill (SSR) - home":"శ్రీ సాయి రమణ మోడర్న్ రైస్ మిల్ (SSR) - హోమ్",
  "Follow us":"మమ్మల్ని ఫాలో అవ్వండి","Choose language":"భాష ఎంచుకోండి","5 Varieties":"5 రకాలు","Premium rice range":"ప్రీమియం బియ్యం శ్రేణి","7+ States":"7+ రాష్ట్రాలు","Market presence":"మార్కెట్‌లో మా ఉనికి","Our founder":"మా వ్యవస్థాపకులు","Mr. Kukkadapu Anil":"శ్రీ కుక్కడపు అనిల్","Founder & Managing Director":"వ్యవస్థాపకులు & మేనేజింగ్ డైరెక్టర్","years in rice milling":"ఏళ్లుగా రైస్ మిల్లింగ్ రంగంలో","With 28 years of extensive experience in the rice milling industry, Mr. Kukkadapu Anil is the driving force behind Sri Sai Ramana Modern Rice Mill (SSR). His journey reflects dedication, entrepreneurial vision and a deep understanding of the rice industry.":"రైస్ మిల్లింగ్ రంగంలో 28 ఏళ్ల విస్తృత అనుభవం ఉన్న శ్రీ కుక్కడపు అనిల్ గారు శ్రీ సాయి రమణ మోడర్న్ రైస్ మిల్ (SSR) వెనుక ఉన్న చోదక శక్తి. అంకితభావం, వ్యాపార దూరదృష్టి, బియ్యం రంగంపై లోతైన అవగాహన ఆయన ప్రయాణంలో కనిపిస్తాయి.","As an experienced businessman and visionary entrepreneur, he has built his professional journey around quality, integrity and continuous growth. His commitment to maintaining high standards in rice processing, strengthening relationships with farmers and earning the trust of customers has shaped the foundation of the business.":"అనుభవజ్ఞుడైన వ్యాపారవేత్తగా, దూరదృష్టి గల పారిశ్రామికవేత్తగా ఆయన నాణ్యత, నిజాయితీ, నిరంతర ఎదుగుదల పునాదులపై తన ప్రయాణాన్ని నిర్మించుకున్నారు. బియ్యం ప్రాసెసింగ్‌లో ఉన్నత ప్రమాణాలు పాటించడం, రైతులతో బంధాన్ని బలపరచడం, వినియోగదారుల నమ్మకాన్ని గెలుచుకోవడం — ఇవే ఈ వ్యాపారానికి పునాది వేశాయి.","With humble leadership and a forward-thinking approach, Mr. Anil continues to guide the organisation towards excellence and progress. His vision is to uphold the values of trust, deliver consistent quality and build a lasting legacy in the rice milling industry.":"నిరాడంబర నాయకత్వం, ముందుచూపుతో అనిల్ గారు సంస్థను శ్రేష్ఠత, ప్రగతి వైపు నడిపిస్తున్నారు. నమ్మకమనే విలువను నిలబెట్టడం, ఎప్పుడూ ఒకే నాణ్యతను అందించడం, రైస్ మిల్లింగ్ రంగంలో శాశ్వత వారసత్వాన్ని నిర్మించడమే ఆయన లక్ష్యం.","Mr. Kukkadapu Anil, Founder & Managing Director of SSR Rice Mill":"శ్రీ కుక్కడపు అనిల్, SSR రైస్ మిల్ వ్యవస్థాపకులు & మేనేజింగ్ డైరెక్టర్","SSR Rice Mill on Instagram (opens in a new tab)":"ఇన్‌స్టాగ్రామ్‌లో SSR రైస్ మిల్ (కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)","SSR Rice Mill on Facebook (opens in a new tab)":"ఫేస్‌బుక్‌లో SSR రైస్ మిల్ (కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)",
  "Chat with us on WhatsApp (opens in a new tab)":"వాట్సాప్‌లో మాతో చాట్ చేయండి (కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)",
  "Contact us on WhatsApp (opens in a new tab)":"వాట్సాప్‌లో సంప్రదించండి (కొత్త ట్యాబ్‌లో తెరుచుకుంటుంది)",
  "The SSR rice mill building in Huzur Nagar":"హుజూర్‌నగర్‌లోని SSR రైస్ మిల్ భవనం",
  "Inside our mill: the milling hall and its machinery floors":"మా మిల్లు లోపల: మిల్లింగ్ హాల్, యంత్రాల అంతస్తులు",
  "Our paddy dryer and elevator towers":"మా వడ్ల డ్రయర్, ఎలివేటర్ టవర్లు",
  "Rice milling machines on our mill floor":"మా మిల్లులోని బియ్యం మిల్లింగ్ యంత్రాలు",
  "A pink SSR rice bag being filled at our packing machine":"మా ప్యాకింగ్ యంత్రం వద్ద నింపుతున్న పింక్ SSR బియ్యం బస్తా",
  "A freshly packed A+ rice bag on our packing line":"మా ప్యాకింగ్ లైన్‌పై తాజాగా ప్యాక్ చేసిన A+ బియ్యం బస్తా",
  "Packed SSR rice bags moving up the conveyor":"కన్వేయర్‌పై పైకి వెళ్తున్న ప్యాక్ చేసిన SSR బియ్యం బస్తాలు",
  "A lorry loaded with SSR rice bags, ready to leave the mill":"SSR బియ్యం బస్తాలతో నిండి, మిల్లు నుండి బయలుదేరడానికి సిద్ధంగా ఉన్న లారీ",
  "Workers raking paddy to dry in the yard of a rice mill":"రైస్ మిల్లు యార్డులో వడ్లను ఆరబెడుతున్న కార్మికులు",
  "Farmers beside a heap of paddy and stacked sacks":"వడ్ల కుప్ప, బస్తాల పక్కన రైతులు",
  "Grain silos and an elevator tower on a mill building":"మిల్లు భవనంపై ధాన్యం గోతులు, ఎలివేటర్ టవర్",
  "Grain silos and elevator tower under a blue sky":"నీలి ఆకాశం కింద ధాన్యం గోతులు, ఎలివేటర్ టవర్",
  "Inside a large mill hall with machinery":"యంత్రాలతో కూడిన పెద్ద మిల్లు హాలు లోపల",
  "Workers carrying baskets inside a mill":"మిల్లులో బుట్టలు మోస్తున్న కార్మికులు",
  "Rooted in hard work, delivered with quality: a farmer with fresh paddy and the SSR rice range":"కష్టంలో పుట్టి, నాణ్యతతో మీ దాకా: తాజా వరితో రైతు, SSR బియ్యం రకాలు",
  "Cultivating generations of taste: the full SSR rice range":"తరతరాల రుచి: SSR బియ్యం పూర్తి శ్రేణి",
  "Nature's finest, perfected for you":"ప్రకృతి ఇచ్చిన ఉత్తమమైనది, మీ కోసం",
  "Every grain filled with goodness":"ప్రతి గింజలో మంచితనం",
  "Share moments that matter, one warm bowl at a time":"వేడి అన్నంతో విలువైన క్షణాలు పంచుకోండి",
  "From our paddy, purest on your plate":"మా వడ్ల నుండి, మీ కంచంలో స్వచ్ఛంగా",
  "Every grain, a taste of tradition: SSR HMT Rice":"ప్రతి గింజలో సంప్రదాయ రుచి: SSR HMT రైస్",
  "A tradition of taste":"రుచి సంప్రదాయం",
  "Nurture your roots, taste the soil's best":"మీ మూలాలను గుర్తుంచుకోండి, నేల ఇచ్చిన ఉత్తమ రుచి",
  "Choose the perfect grain for every occasion":"ప్రతి సందర్భానికి సరైన గింజ ఎంచుకోండి",
  "Taste tradition, harvest happiness":"సంప్రదాయ రుచి, సంతోషాల పంట"};

/* WhatsApp messages: English -> Telugu */
export const WA_TE = {"Hello SSR Rice Mill, I would like to know about buying rice bran, husk or broken rice. Please share availability and prices.":"నమస్తే SSR రైస్ మిల్, తవుడు, పొట్టు లేదా నూకలు కొనడం గురించి తెలుసుకోవాలనుకుంటున్నాను. దయచేసి లభ్యత, ధరల వివరాలు పంపండి.","Hello SSR Rice Mill, I would like to know about your rice varieties, prices and availability. Please share the details.":"నమస్తే SSR రైస్ మిల్, మీ బియ్యం రకాలు, ధరలు, లభ్యత గురించి తెలుసుకోవాలనుకుంటున్నాను. దయచేసి వివరాలు పంపండి.",
  "Hello SSR Rice Mill, I found your website and have an enquiry. Please get in touch with me.":"నమస్తే SSR రైస్ మిల్, మీ వెబ్‌సైట్ చూశాను, ఒక విషయం అడగాలి. దయచేసి నన్ను సంప్రదించండి."};

/* Browser tab title in Telugu (English comes from index.html) */
export const TITLE_TE = "SSR రైస్ మిల్ | ప్రీమియం బియ్యం, స్వచ్ఛమైన నాణ్యత";
