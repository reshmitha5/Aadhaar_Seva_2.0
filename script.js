// --- 1. FULL DATASETS (ALL STATES & DISTRICTS) ---
const indiaData = {
    "Andaman and Nicobar Islands": ["Nicobar", "North and Middle Andaman", "South Andaman"],
    "Andhra Pradesh": ["Anantapur", "Chittoor", "East Godavari", "Guntur", "Krishna", "Kurnool", "Prakasam", "Srikakulam", "Sri Potti Sriramulu Nellore", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR District, Kadapa (Cuddapah)"],
    "Arunachal Pradesh": ["Anjaw", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Kamle", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi Yomi", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"],
    "Assam": ["Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao (North Cachar Hills)", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara-Mankachar", "Tinsukia", "Udalguri", "West Karbi Anglong"],
    "Bihar": ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran (Motihari)", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur (Bhabua)", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger (Monghyr)", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia (Purnea)", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"],
    "Chandigarh": ["Chandigarh"],
    "Chhattisgarh": ["Balod", "Baloda Bazar", "Balrampur", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada (South Bastar)", "Dhamtari", "Durg", "Gariyaband", "Janjgir-Champa", "Jashpur", "Kabirdham (Kawardha)", "Kanker (North Bastar)", "Kondagaon", "Korba", "Koriya", "Mahasamund", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sukma", "Surajpur", "Surguja"],
    "Dadra and Nagar Haveli and Daman and Diu": ["Dadra and Nagar Haveli", "Daman", "Diu"],
    "Delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
    "Goa": ["North Goa", "South Goa"],
    "Gujarat": ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha (Palanpur)", "Bharuch", "Bhavnagar", "Botad", "Chhota Udepur", "Dahod", "Dang (Ahwa)", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kachchh", "Kheda (Nadiad)", "Mahisagar", "Mehsana", "Morbi", "Narmada (Rajpipla)", "Navsari", "Panchmahal (Godhra)", "Patan", "Porbandar", "Rajkot", "Sabarkantha (Himmatnagar)", "Surat", "Surendranagar", "Tapi (Vyara)", "Vadodara", "Valsad"],
    "Haryana": ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram (Gurgaon)", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
    "Himachal Pradesh": ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul &amp; Spiti", "Mandi", "Shimla", "Sirmaur (Sirmour)", "Solan", "Una"],
    "Jammu and Kashmir": ["Anantnag", "Bandipore", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"],
    "Jharkhand": ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribag", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela-Kharsawan", "Simdega", "West Singhbhum"],
    "Karnataka": ["Bagalkot", "Ballari (Bellary)", "Belagavi (Belgaum)", "Bengaluru (Bangalore) Rural", "Bengaluru (Bangalore) Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru (Chikmagalur)", "Chitradurga", "Dakshina Kannada", "Davangere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi (Gulbarga)", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru (Mysore)", "Raichur", "Ramanagara", "Shivamogga (Shimoga)", "Tumakuru (Tumkur)", "Udupi", "Uttara Kannada (Karwar)", "Vijayapura (Bijapur)", "Yadgir"],
    "Kerala": ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
    "Ladakh": ["Kargil", "Leh"],
    "Lakshadweep": ["Lakshadweep"],
    "Madhya Pradesh": ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Hoshangabad", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Mandla", "Mandsaur", "Morena", "Narsinghpur", "Neemuch", "Panna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"],
    "Maharashtra": ["Ahmednagar", "Akola", "Amravati", "Aurangabad", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Osmanabad", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
    "Manipur": ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
    "Meghalaya": ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "North Garo Hills", "Ri Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
    "Mizoram": ["Aizawl", "Champhai", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saiha", "Serchhip"],
    "Nagaland": ["Dimapur", "Kiphire", "Kohima", "Longleng", "Mokokchung", "Mon", "Peren", "Phek", "Tuensang", "Wokha", "Zunheboto"],
    "Odisha": ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghapur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar (Keonjhar)", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
    "Puducherry": ["Karaikal", "Mahe", "Puducherry", "Yanam"],
    "Punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Mansa", "Moga", "Muktsar", "Nawanshahr (Shahid Bhagat Singh Nagar)", "Pathankot", "Patiala", "Rupnagar", "Sahibzada Ajit Singh Nagar (Mohali)", "Sangrur", "Tarn Taran"],
    "Rajasthan": ["Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur", "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand", "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"],
    "Sikkim": ["East Sikkim", "North Sikkim", "South Sikkim", "West Sikkim"],
    "Tamil Nadu": ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kanchipuram", "Kanyakumari", "Karur", "Krishnagiri", "Madurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi (Tuticorin)", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
    "Telangana": ["Adilabad", "Bhadradri Kothagudem", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhoopalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal", "Nagarkurnool", "Nalgonda", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal (Rural)", "Warangal (Urban)", "Yadadri Bhuvanagiri"],
    "Tripura": ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
    "Uttar Pradesh": ["Agra", "Aligarh", "Allahabad", "Ambedkar Nagar", "Amethi (Chatrapati Sahuji Mahraj Nagar)", "Amroha (J.P. Nagar)", "Auraiya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Faizabad", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur (Panchsheel Nagar)", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kheri", "Kushinagar", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Raebareli", "Rampur", "Saharanpur", "Sambhal (Bhim Nagar)", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"],
    "Uttarakhand": ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
    "West Bengal": ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur (South Dinajpur)", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Medinipur (West Medinipur)", "Paschim (West) Burdwan (Bardhaman)", "Purba Medinipur (East Medinipur)", "Purba (East) Burdwan (Bardhaman)", "Purulia", "South 24 Parganas", "Uttar Dinajpur (North Dinajpur)"]
};

// --- 2. LANGUAGE TRANSLATION DICTIONARY ---
const translations = {
    "en": {
        "app_name": "Aadhaar 2.0",
        "login_title": "Citizen Login",
        "login_label": "Aadhaar / Mobile / Email",
        "password": "Password",
        "login_btn": "Secure Login",
        "new_user": "New User?",
        "register_link": "Register Here",
        "reg_title": "New Citizen Registration",
        "reg_btn": "Register Account",
        "welcome": "Welcome",
        "select_service": "Select a service below:",
        "card_enroll": "Aadhaar Enrollment",
        "desc_enroll": "New enrollment for Kids & Adults",
        "card_update": "Update Details",
        "desc_update": "Name, Address, DOB, Mobile",
        "card_women": "Women's Support",
        "desc_women": "Pink Booths & SIM Safety",
        "card_bio": "Biometric Support",
        "desc_bio": "Old Age & Doorstep Service",
        "card_camp": "Awareness Camps",
        "desc_camp": "Locations & Dates",
        "card_help": "Help & Support",
        "desc_help": "Grievance Redressal & Queries",
        "logout": "Logout"
    },
    "te": {
        "app_name": "ఆధార్ 2.0",
        "login_title": "పౌర లాగిన్",
        "login_label": "ఆధార్ / మొబైల్ / ఇమెయిల్",
        "password": "పాస్వర్డ్",
        "login_btn": "సురక్షిత లాగిన్",
        "new_user": "కొత్త వాడుకరా?",
        "register_link": "ఇక్కడ నమోదు చేయండి",
        "reg_title": "కొత్త పౌర నమోదు",
        "reg_btn": "ఖాతా నమోదు చేయండి",
        "welcome": "స్వాగతం",
        "select_service": "దిగువ సేవను ఎంచుకోండి:",
        "card_enroll": "ఆధార్ నమోదు",
        "desc_enroll": "పిల్లలు & పెద్దల కోసం నమోదు",
        "card_update": "వివరాలను నవీకరించండి",
        "desc_update": "పేరు, చిరునామా, DOB, మొబైల్",
        "card_women": "మహిళా మద్దతు",
        "desc_women": "పింక్ బూత్‌లు & సిమ్ భద్రత",
        "card_bio": "బయోమెట్రిక్ మద్దతు",
        "desc_bio": "వృద్ధాప్యం & డోర్‌స్టెప్ సేవ",
        "card_camp": "అవగాహన శిబిరాలు",
        "desc_camp": "స్థానాలు & తేదీలు",
        "card_help": "సహాయం & మద్దతు",
        "desc_help": "ఫిర్యాదుల పరిష్కారం & ప్రశ్నలు",
        "logout": "లాగ్ అవుట్"
    },
    "hi": {
        "app_name": "आधार 2.0",
        "login_title": "नागरिक लॉगिन",
        "login_label": "आधार / मोबाइल / ईमेल",
        "password": "पासवर्ड",
        "login_btn": "सुरक्षित लॉगिन",
        "new_user": "नया उपयोगकर्ता?",
        "register_link": "यहाँ रजिस्टर करें",
        "reg_title": "नया नागरिक पंजीकरण",
        "reg_btn": "खाता रजिस्टर करें",
        "welcome": "स्वागत है",
        "select_service": "नीचे एक सेवा चुनें:",
        "card_enroll": "आधार नामांकन",
        "desc_enroll": "बच्चों और वयस्कों के लिए नामांकन",
        "card_update": "विवरण अपडेट करें",
        "desc_update": "नाम, पता, जन्म तिथि, मोबाइल",
        "card_women": "महिला सहायता",
        "desc_women": "पिंक बूथ और सिम सुरक्षा",
        "card_bio": "बायोमेट्रिक सहायता",
        "desc_bio": "वृद्धावस्था और घर पर सेवा",
        "card_camp": "जागरूकता शिविर",
        "desc_camp": "स्थान और तिथियां",
        "card_help": "सहायता और समर्थन",
        "desc_help": "शिकायत निवारण और प्रश्न",
        "logout": "लॉग आउट"
    },
    "ta": {
        "app_name": "ஆதார் 2.0",
        "login_title": "குடிமகன் உள்நுழைவு",
        "login_label": "ஆதார் / மொபைல் / மின்னஞ்சல்",
        "password": "கடவுச்சொல்",
        "login_btn": "பாதுகாப்பான உள்நுழைவு",
        "new_user": "புதிய பயனர்?",
        "register_link": "இங்கே பதிவு செய்யுங்கள்",
        "reg_title": "புதிய குடிமகன் பதிவு",
        "reg_btn": "கணக்கை பதிவு செய்",
        "welcome": "வரவேற்பு",
        "select_service": "கீழே உள்ள சேவையைத் தேர்ந்தெடுக்கவும்:",
        "card_enroll": "ஆதார் பதிவு",
        "desc_enroll": "குழந்தைகள் மற்றும் பெரியவர்களுக்கான பதிவு",
        "card_update": "விவரங்களைப் புதுப்பிக்கவும்",
        "desc_update": "பெயர், முகவரி, பிறந்த தேதி, மொபைல்",
        "card_women": "பெண்கள் ஆதரவு",
        "desc_women": "பிங்க் சாவடிகள் & சிம் பாதுகாப்பு",
        "card_bio": "பயோமெட்ரிக் ஆதரவு",
        "desc_bio": "முதியோர் & வீட்டுச் சேவை",
        "card_camp": "விழிப்புணர்வு முகாம்கள்",
        "desc_camp": "இடங்கள் & தேதிகள்",
        "card_help": "உதவி & ஆதரவு",
        "desc_help": "குறை தீர்க்கும் & கேள்விகள்",
        "logout": "வெளியேறு"
    },
    "kn": {
        "app_name": "ಆಧಾರ್ 2.0",
        "login_title": "ನಾಗರಿಕ ಲಾಗಿನ್",
        "login_label": "ಆಧಾರ್ / ಮೊಬೈಲ್ / ಇಮೇಲ್",
        "password": "ಪಾಸ್ವರ್ಡ್",
        "login_btn": "ಸುರಕ್ಷಿತ ಲಾಗಿನ್",
        "new_user": "ಹೊಸ ಬಳಕೆದಾರ?",
        "register_link": "ಇಲ್ಲಿ ನೋಂದಾಯಿಸಿ",
        "reg_title": "ಹೊಸ ನಾಗರಿಕ ನೋಂದಣಿ",
        "reg_btn": "ಖಾತೆ ನೋಂದಾಯಿಸಿ",
        "welcome": "ಸ್ವಾಗತ",
        "select_service": "ಕೆಳಗಿನ ಸೇವೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ:",
        "card_enroll": "ಆಧಾರ್ ನೋಂದಣಿ",
        "desc_enroll": "ಮಕ್ಕಳು ಮತ್ತು ವಯಸ್ಕರಿಗೆ ನೋಂದಣಿ",
        "card_update": "ವಿವರಗಳನ್ನು ನವೀಕರಿಸಿ",
        "desc_update": "ಹೆಸರು, ವಿಳಾಸ, ಜನ್ಮ ದಿನಾಂಕ, ಮೊಬೈಲ್",
        "card_women": "ಮಹಿಳಾ ಬೆಂಬಲ",
        "desc_women": "ಪಿಂಕ್ ಬೂತ್‌ಗಳು & ಸಿಮ್ ಸುರಕ್ಷತೆ",
        "card_bio": "ಬಯೋಮೆಟ್ರಿಕ್ ಬೆಂಬಲ",
        "desc_bio": "ವೃದ್ಧಾಪ್ಯ ಮತ್ತು ಮನೆ ಬಾಗಿಲ ಸೇವೆ",
        "card_camp": "ಜಾಗೃತಿ ಶಿಬಿರಗಳು",
        "desc_camp": "ಸ್ಥಳಗಳು ಮತ್ತು ದಿನಾಂಕಗಳು",
        "card_help": "ಸಹಾಯ ಮತ್ತು ಬೆಂಬಲ",
        "desc_help": "ದೂರು ನಿವಾರಣೆ ಮತ್ತು ಪ್ರಶ್ನೆಗಳು",
        "logout": "ಲಾಗ್ ಔಟ್"
    }
};

// --- 3. INIT & NAVIGATION ---
function initApp() {
    populateStates();
}

function changeLanguage() {
    const lang = document.getElementById("language-selector").value;
    const elements = document.querySelectorAll("[data-i18n]");
    
    elements.forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang] && translations[lang][key]) {
            el.innerText = translations[lang][key];
        }
    });
}

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    
    const logoutBtn = document.getElementById('logout-btn');
    if (pageId === 'login-page' || pageId === 'register-page') {
        logoutBtn.style.display = 'none';
    } else {
        logoutBtn.style.display = 'block';
    }
}

// --- 4. AUTH & STATES ---
function populateStates() {
    const stateSelect = document.getElementById("reg-state");
    Object.keys(indiaData).sort().forEach(state => {
        let opt = document.createElement("option");
        opt.value = state;
        opt.innerText = state;
        stateSelect.appendChild(opt);
    });
}

function loadDistricts() {
    const state = document.getElementById("reg-state").value;
    const distSelect = document.getElementById("reg-district");
    distSelect.innerHTML = '<option value="">Select District</option>';
    
    if (state && indiaData[state]) {
        indiaData[state].sort().forEach(dist => {
            let opt = document.createElement("option");
            opt.value = dist;
            opt.innerText = dist;
            distSelect.appendChild(opt);
        });
    }
}

function performRegistration() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-pass').value;

    if (name && email && pass) {
        localStorage.setItem('uName', name);
        localStorage.setItem('uEmail', email);
        localStorage.setItem('uPass', pass);
        alert("Registration Successful!");
        showPage('login-page');
    } else {
        alert("Please fill all required fields.");
    }
}

function performLogin() {
    const id = document.getElementById('login-id').value;
    const pass = document.getElementById('login-pass').value;
    const storedEmail = localStorage.getItem('uEmail');
    const storedPass = localStorage.getItem('uPass');

    if ((id === storedEmail && pass === storedPass) || (id === "admin" && pass === "admin")) {
        document.getElementById('user-name-display').innerText = localStorage.getItem('uName') || "Citizen";
        showPage('dashboard-page');
    } else {
        alert("Invalid Credentials. Try 'admin' / 'admin' for demo.");
    }
}

function logout() {
    showPage('login-page');
}

// --- 5. FEATURE LOGIC ---
function openTab(tabId) {
    document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    document.getElementById(tabId).classList.add('active');
    event.target.classList.add('active');
}

function checkUpdateType() {
    const type = document.getElementById('update-type').value;
    document.getElementById('online-flow').style.display = 'none';
    document.getElementById('offline-flow').style.display = 'none';

    if (type === 'name' || type === 'dob') {
        document.getElementById('online-flow').style.display = 'block';
    } else if (type === 'address' || type === 'mobile') {
        document.getElementById('offline-flow').style.display = 'block';
    }
}

function submitOnlineUpdate() {
    const oldVal = document.getElementById('old-val-online').value;
    const newVal = document.getElementById('new-val-online').value;
    
    if(oldVal && newVal) {
        alert(`Update Request Submitted!\n\nChanging from: ${oldVal}\nTo: ${newVal}\n\nYour URN is: 000-123-456`);
        showPage('dashboard-page');
    } else {
        alert("Please fill both Wrong and Correct details.");
    }
}

function bookAppointment() {
    const oldValInput = document.getElementById('old-val-offline');
    if(oldValInput && oldValInput.offsetParent !== null) {
        const oldVal = document.getElementById('old-val-offline').value;
        const newVal = document.getElementById('new-val-offline').value;
        const type = document.getElementById('update-type').options[document.getElementById('update-type').selectedIndex].text;

        if(oldVal && newVal) {
             generateSlip(type, oldVal, newVal);
        } else {
            alert("Please fill both Previous and New details.");
        }
    } else {
        generateSlip("Biometric Priority / General", "N/A", "N/A");
    }
}

function generateSlip(type, oldVal, newVal) {
    const date = new Date();
    date.setDate(date.getDate() + 3);
    
    document.getElementById('slip-date').innerText = date.toDateString();
    document.getElementById('slip-id').innerText = "APT-" + Math.floor(Math.random() * 10000);
    document.getElementById('slip-type').innerText = type;
    document.getElementById('slip-old').innerText = oldVal;
    document.getElementById('slip-new').innerText = newVal;

    showPage('slip-page');
}

function submitDoorstepRequest() {
    const name = document.getElementById('door-name').value;
    const address = document.getElementById('door-address').value;
    const category = document.getElementById('door-category').value;

    if(name && address) {
        alert(`Doorstep Request Registered!\n\nName: ${name}\nCategory: ${category}\n\nOur operator will visit: ${address}\nwithin 48 hours.`);
        showPage('dashboard-page');
    } else {
        alert("Please fill Name and Address.");
    }
}

// --- 6. HELP CENTER LOGIC ---
function submitGrievance() {
    const cat = document.getElementById('grievance-cat').value;
    const text = document.getElementById('grievance-text').value;
    
    if(text) {
        const ticketID = "SR-" + Math.floor(Math.random() * 100000);
        alert(`Grievance Submitted Successfully!\n\nCategory: ${cat}\nTicket ID: ${ticketID}\n\nWe will contact you within 24 hours.`);
        showPage('dashboard-page');
    } else {
        alert("Please describe your issue.");
    }
}