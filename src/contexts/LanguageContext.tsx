import React, { createContext, useContext, useState, useEffect } from 'react';

interface LanguageContextType {
  language: 'en' | 'ta';
  setLanguage: (lang: 'en' | 'ta') => void;
  t: (key: string) => string;
  
  
}

const translations = {
  en: {
    // Navigation
    home: 'Home',
    aboutUs: 'About Us',
    contactUs: 'Contact Us',
    contact: 'Contact',
    help: 'Help Centre',
    halls: 'Halls',
    bookings: 'My Bookings',
    profile: 'Profile',
    notifications: 'Notifications',
    admin: 'Admin',
    login: 'Login',
    register: 'Register',
    logout: 'Logout',
    easyDiscovery: 'Easy Discovery',
    easyDiscoveryDesc: 'Find the perfect hall with our advanced search and filtering options.',
    secureBooking: 'Secure Booking',
    secureBookingDesc: 'Book with confidence using our secure payment system and verified venues.',
    support247: '24/7 Support',
    support247Desc: 'Get help anytime with our round-the-clock customer support team.',
    verifiedReviews: 'Verified Reviews',
    verifiedReviewsDesc: 'Read authentic reviews from real customers to make informed decisions.',
    verifiedHalls: 'Verified Halls',
    happyCustomers: 'Happy Customers',
    citiesCovered: 'Cities Covered',
    averageRating: 'Average Rating',
    whyChooseHallBooker: 'Why Choose HallBooker?',
    platformDescription: 'We make finding and booking the perfect venue simple, secure, and stress-free with our comprehensive platform and dedicated support.',
    findYourPerfect: 'Find Your Perfect',
    eventHall: 'Event Hall',
    discoverAndBook: 'Discover and book stunning venues for your special occasions with ease and confidence.',
    browseHalls: 'Browse Halls',
    getStarted: 'Get Started',
    howItWorks: 'How It Works',
    bookYourVenueSimple: 'Book your perfect venue in just a few simple steps',
    step1Title: '1. Search & Filter',
    step1Desc: 'Browse through our extensive collection of verified halls and filter by location, capacity, price, and amenities to find your perfect match.',
    step2Title: '2. Book & Pay',
    step2Desc: 'Select your preferred date, choose additional services, and make a secure payment to confirm your booking instantly.',
    step3Title: '3. Celebrate',
    step3Desc: 'Enjoy your event at the booked venue and share your experience by leaving a review for other customers.',
    readyToBook: 'Ready to Book Your Dream Venue?',
    joinThousands: 'Join thousands of satisfied customers who have found their perfect halls through our platform.',
    startBookingNow: 'Start Booking Now',
    trustedPartner: 'Your trusted partner for finding and booking the perfect venue for your special events. We make hall booking simple, secure, and stress-free.',
    firstname: "First Name",
    lastname: "Last Name",
    // For the footer
      quickLinks: 'Quick Links',
      helpCenter: 'Help Center',
      contactInfo: 'Contact Info',
      addressLine1: 'Batticaloa District,',
      addressLine2: 'Mahiladithivu, Kokkaddicholai',
      copyright:
        '© 2025 HallBooker. All rights reserved. Made with ❤️ for your special moments.',
    


    // Common
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    book: 'Book Now',
    available: 'Available',
    booked: 'Booked',

    // Forms
    age: 'Age',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    username: 'Username',
    phone: 'Phone',
    address: 'Address',
    Enter_your_username: "Enter your username",
    Enter_your_firstname: "Enter your first name",
    Enter_your_lastname: "Enter your last name",
    Enter_your_email: "Enter your email",
    Enter_your_password: "Enter your password",
    Enter_your_confirm_password: "Enter your confirm password",
    Enter_your_phone: "Enter your phone number",
    Enter_your_address: "Enter your address",
    Enter_your_age: "Enter your age",
    userRole:"User Role",
    select_a_role: "Select a role",
    admin_role: "Admin",
    service_provider:"Service Provider",
    user_role:"User",
    create_account:"Create Account",
    joint_us: "Join us to book your perfect venue",
    
    //Halls
    Find_your_perfect_hall:"Find Your Perfect Hall",
    Discover_amazing_venues_for_your_special_events:"Discover amazing venues for your special events",
    Select_Additional_Service_Category:"Select Additional Service Category",
    Search_halls_or_locations: "Search halls or locations...",
    All_Locations: "All Locations",
    Any_Capacity: "Any Capacity",
    Any_Price: "Any Price",
    View_Details: "View Details",
    Book: "Book",
    day: "day",
    LKR: "LKR",
    reviews: "reviews",
    guests: "guests",
    Sort_by_Relevance: "Sort by Relevance",

    // Additional Services
    Photography: "Photography",
    Catering: "Catering",
    Decoration: "Decoration",
    Music: "Music",
    Security: "Security",
    Transportation: "Transportation",
    Accommodation: "Accommodation",
    Entertainment: "Entertainment",
    Food_and_Beverages: "Food and Beverages",
    Others: "Others",

    // Hall Booking
    selectHall: 'Select Hall',
    selectDate: 'Select Date',
    selectServices: 'Select Services',
    bookingTotal: 'Total Amount',
    bookingConfirmation: 'Booking Confirmation',

    // Reviews
    writeReview: 'Write a Review',
    rating: 'Rating',
    review: 'Review',

    // Admin
    managehalls: 'Manage Halls',
    reportsDashboard: 'Reports Dashboard',
    addHall: 'Add New Hall',
    editHall: 'Edit Hall',

    // contact page
    name: "Name",
    message: "Message",
    enterName: "Enter your name",
    enterEmail: "Enter your email",
    enterMessage: "Enter your message",
    sendMessage: "Send Message",

    // Login Page
    Welcome_Back: "Welcome Back",
    Sign_in_to_your_account_to_continue: "Sign in to your account to continue",
    Remember_me: "Remember me",
    Forgot_password: "Forgot password",
    Dont_have_an_account: "Don't have an account",
    Back_to_Dashboard: "Back to Dashboard",

    // Register Page
    Already_have_an_account: "Already have an account",
    language: "Language",


    // Profile Page
    Profile_Information: "Profile Information",
    Cancel: "Cancel",
    Edit_Profile: "Edit Profile",
    Save_Changes: "Save Changes",

    // Hall Details
    Mahiladithivu_Batticaloa:"Mahiladithivu Batticaloa",
    Arasady:"Arasady",
    Kokkaddicholai:"Kokkaddicholai",
    Kaluwanchikudy:"Kaluwanchikudy",

    //Districts
   // en.json
    Colombo: "Colombo",
    Gampaha: "Gampaha",
    Kalutara: "Kalutara",
    Kandy: "Kandy",
    Matale: "Matale",
    Nuwara_Eliya: "Nuwara Eliya",
    Galle: "Galle",
    Matara: "Matara",
    Hambantota: "Hambantota",
    Jaffna: "Jaffna",
    Kilinochchi: "Kilinochchi",
    Mannar: "Mannar",
    Vavuniya: "Vavuniya",
    Mullaitivu: "Mullaitivu",
    Batticaloa: "Batticaloa",
    Ampara: "Ampara",
    Trincomalee: "Trincomalee",
    Kurunegala: "Kurunegala",
    Puttalam: "Puttalam",
    Anuradhapura: "Anuradhapura",
    Polonnaruwa: "Polonnaruwa",
    Badulla: "Badulla",
    Monaragala: "Monaragala",
    Ratnapura: "Ratnapura",
    Kegalle: "Kegalle",


    // Wedding Hall Description
      A_premium_wedding_hall_designed_to_host_unforgettable_celebrations_featuring_spacious_interiors_elegant_decor_and_modern_amenities_to_make_your_special_day_truly_remarkable:
      "A premium wedding hall designed to host unforgettable celebrations, featuring spacious interiors, elegant décor, and modern amenities to make your special day truly remarkable.",

      Experience_luxury_and_comfort_in_a_hall_thoughtfully_designed_for_weddings_engagements_and_receptions_offering_exquisite_interiors_and_a_welcoming_atmosphere: 
      "Experience luxury and comfort in a hall thoughtfully designed for weddings, engagements, and receptions, offering exquisite interiors and a welcoming atmosphere for you and your guests.",

      A_versatile_wedding_hall_suitable_for_intimate_gatherings_or_grand_celebrations_equipped_with_state_of_the_art_facilities_beautiful_lighting_and_ample_space: 
      "A versatile wedding hall suitable for intimate gatherings or grand celebrations, equipped with state-of-the-art facilities, beautiful lighting, and ample space to accommodate all your guests.",

    Celebrate_your_wedding_in_a_hall_that_combines_elegance_and_functionality_ensuring_every_moment_is_memorable_with_ambient_lighting_and_stylish_décor: 
      "Celebrate your wedding in a hall that combines elegance and functionality, ensuring every moment is memorable. From ambient lighting to stylish décor, it sets the perfect backdrop for your special day.",

    A_modern_wedding_hall_featuring_stylish_interiors_and_contemporary_design_ideal_for_hosting_weddings_receptions_and_social_gatherings_in_a_sophisticated_setting: 
      "A modern wedding hall featuring stylish interiors and contemporary design, ideal for hosting weddings, receptions, and social gatherings in a sophisticated setting.",

  },
  ta: {
    // Navigation
    home: 'முகப்பு',
    aboutUs: 'எங்களை பற்றி',
    contact: 'தொடர்பு கொள்ள',
    contactUs: 'எங்களை தொடர்பு கொள்ளவும்',
    help: 'உதவி மையம்',
    halls: 'அரங்குகள்',
    bookings: 'என் முன்பதிவுகள்',
    profile: 'சுயவிவரம்',
    notifications: 'அறிவிப்புகள்',
    admin: 'நிர்வாகம்',
    login: 'உள்நுழை',
    register: 'பதிவு செய்',
    logout: 'வெளியேறு',
     easyDiscovery: 'எளிய கண்டுபிடிப்பு',
    easyDiscoveryDesc: 'எங்கள் முன்னேற்றமான தேடல் மற்றும் வடிகட்டும் விருப்பங்களை பயன்படுத்தி சரியான அரங்கைக் கண்டறியவும்.',
    secureBooking: 'பாதுகாப்பான முன்பதிவு',
    secureBookingDesc: 'எங்கள் பாதுகாப்பான கட்டண அமைப்பு மற்றும் சரிபார்க்கப்பட்ட அரங்குகளைப் பயன்படுத்தி நம்பிக்கையுடன் முன்பதிவு செய்யவும்.',
    support247: '24/7 ஆதரவு',
    support247Desc: 'எப்போதும் உதவி பெற எங்கள் சுற்றுலா ஆதரவு குழுவுடன் தொடர்பு கொள்ளவும்.',
    verifiedReviews: 'சரிபார்க்கப்பட்ட மதிப்பாய்வுகள்',
    verifiedReviewsDesc: 'உண்மையான வாடிக்கையாளர்களிடமிருந்து அசல் மதிப்பாய்வுகளைப் படித்து அறிவார்ந்த முடிவுகளை எடுக்கவும்.',
    verifiedHalls: 'சரிபார்க்கப்பட்ட அரங்குகள்',
    happyCustomers: 'மகிழ்ச்சியான வாடிக்கையாளர்கள்',
    citiesCovered: 'முகாமிட்ட நகரங்கள்',
    averageRating: 'சராசரி மதிப்பீடு',
    whyChooseHallBooker: 'ஏன் HallBooker தேர்வு செய்ய வேண்டும்?',
    platformDescription: 'எங்கள் விரிவான தளம் மற்றும் அர்ப்பணிப்பான ஆதரவுடன் சரியான இடத்தை எளிதாக, பாதுகாப்பாக மற்றும் மனநிலை இழக்காமல் கண்டுபிடிக்கவும் முன்பதிவு செய்யவும்.',
    findYourPerfect: 'உங்கள் சிறந்ததை கண்டறியவும்',
    eventHall: 'நிகழ்ச்சி அரங்கு',
    discoverAndBook: 'உங்கள் சிறப்பு நிகழ்வுகளுக்கான அழகான இடங்களை எளிதில் மற்றும் நம்பிக்கையுடன் கண்டுபிடித்து முன்பதிவு செய்யவும்.',
    browseHalls: 'அரங்குகளை தேடவும்',
    getStarted: 'தொடங்குங்கள்',
    howItWorks: 'இது எப்படி வேலை செய்கிறது',
    bookYourVenueSimple: 'சில எளிய படிகளால் உங்கள் சிறந்த இடத்தை முன்பதிவு செய்யவும்',
    step1Title: '1. தேடு மற்றும் வடிகட்டி',
    step1Desc: 'எங்கள் விரிவான சரிபார்க்கப்பட்ட அரங்குகளின் தொகுப்பைப் பார்வையிட்டு, இடம், திறன், விலை மற்றும் வசதிகளால் வடிகட்டவும்.',
    step2Title: '2. முன்பதிவு & கட்டணம்',
    step2Desc: 'உங்கள் விருப்ப தியதி தேர்வு செய்து, கூடுதல் சேவைகளைத் தேர்ந்தெடுத்து, பாதுகாப்பான கட்டணத்துடன் முன்பதிவு செய்யவும்.',
    step3Title: '3. கொண்டாட்டம்',
    step3Desc: 'முன்பதிவு செய்த அரங்கில் உங்கள் நிகழ்வை அனுபவித்து மற்ற வாடிக்கையாளர்களுக்காக உங்கள் அனுபவத்தை மதிப்பாய்வாக பகிரவும்.',
    readyToBook: 'உங்கள் கனவு இடத்தை முன்பதிவு செய்ய தயாரா?',
    joinThousands: 'எங்கள் தளத்தில் உங்கள் சிறந்த அரங்குகளை கண்டுபிடித்த ஆயிரக்கணக்கான மகிழ்ச்சியான வாடிக்கையாளர்களுடன் இணையுங்கள்.',
    startBookingNow: 'முன்பதிவை ஆரம்பிக்கவும்',
    trustedPartner:
  'உங்கள் சிறப்பு நிகழ்வுகளுக்கான சிறந்த இடத்தை கண்டுபிடித்து முன்பதிவு செய்ய உங்கள் நம்பகமான கூட்டாளர். அரங்கு முன்பதிவை எளிதாக, பாதுகாப்பாக, மற்றும் பிரச்சனையில்லாமல் செய்க.',
   firstname: "முதற் பெயர்",
    lastname: "கடைசி பெயர்",
// For the footer
    quickLinks: 'விரைவு இணைப்புகள்',
    helpCenter: 'உதவி மையம்',
    contactInfo: 'தொடர்பு தகவல்',
    addressLine1: '123 வணிக மாவட்டம்,',
    addressLine2: 'சென்னை, தமிழ்நாடு 600001',
    copyright:
      '© 2025 HallBooker. அனைத்து உரிமைகளும் பாதுகாக்கப்படுகின்றன. உங்கள் சிறப்பு தருணங்களுக்காக ❤️ உடன் உருவாக்கப்பட்டது.',

    // Common
    submit: 'சமர்ப்பிக்க',
    cancel: 'ரத்து செய்',
    save: 'சேமி',
    edit: 'திருத்து',
    delete: 'நீக்கு',
    view: 'பார்',
    book: 'இப்போது முன்பதிவு',
    available: 'கிடைக்கிறது',
    booked: 'முன்பதிவு செய்யப்பட்டது',

    // Forms
    age: 'வயது',
    email: 'மின்னஞ்சல்',
    password: 'கடவுச்சொல்',
    confirmPassword: 'கடவுச்சொல்லை உறுதிப்படுத்து',
    username: 'பயனர்பெயர்',
    phone: 'தொலைபேசி',
    address: 'முகவரி',
    Enter_your_username: "உங்கள் பயனர்பெயரை உள்ளிடவும்",
    Enter_your_firstname: "உங்கள் முதற்பெயரை உள்ளிடவும்",
    Enter_your_lastname: "உங்கள் கடைசிப் பெயரை உள்ளிடவும்",
    Enter_your_email: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
    Enter_your_password: "உங்கள் கடவுச்சொல்லை உள்ளிடவும்",
    Enter_your_confirm_password: "உங்கள் கடவுச்சொல்லை உறுதிப்படுத்தவும்",
    Enter_your_phone: "உங்கள் தொலைபேசி எண்ணை உள்ளிடவும்",
    Enter_your_address: "உங்கள் முகவரியை உள்ளிடவும்",
    Enter_your_age: "உங்கள் வயதை உள்ளிடவும்",
    userRole:"பயனர் பங்கு",
    select_a_role: "ஒரு பங்கைக் காண்க",
    admin_role: "நிர்வாகி",
    service_provider:"சேவை வழங்குநர்",
    user_role:"பயனர்",
    create_account:"கணக்கு உருவாக்கு",
    joint_us: "உங்கள் சிறந்த அரங்குகளை முன்பதிவு செய்ய எங்களுடன் சேருங்கள்",

    //Halls
    Find_your_perfect_hall:"உங்கள் சிறந்த அரங்கைக் கண்டறியவும்",
    Discover_amazing_venues_for_your_special_events:"உங்கள் சிறப்பு நிகழ்வுகளுக்கான அற்புதமான இடங்களை கண்டுபிடியுங்கள்",
    Select_Additional_Service_Category:"கூடுதல் சேவை வகையைத் தேர்ந்தெடு",
    Search_halls_or_locations: "அரங்குகள் அல்லது இடங்களைத் தேடவும்...",
    All_Locations: "அனைத்து இடங்களும்",
    Any_Capacity: "எந்த அளவையும்",
    Any_Price: "எந்த விலையும்",
    View_Details: "விவரங்களைப் பார்வையிடு",
    Book: "முன்பதிவு செய்",
    day: "நாள்",
    LKR: "ரூபாய்",
    reviews: "மதிப்பாய்வுகள்",
    guests: "விருந்தினர்கள்",
    Sort_by_Relevance: "பொருத்தத்தின்படி வரிசைப்படுத்து",

    // Additional Services
    Photography: "புகைப்படம்",
    Catering: "உணவளிப்பு",
    Decoration: "அலங்காரம்",
    Music: "இசை",
    Security: "பாதுகாப்பு",
    Transportation: "போக்குவரத்து",
    Accommodation: "வசதி",
    Entertainment: "வேடிக்கை",
    Food_and_Beverages: "உணவு மற்றும் பானங்கள்",
    Others: "மற்றவை",

    // Hall Booking
    selectHall: 'அரங்கைத் தேர்ந்தெடு',
    selectDate: 'தேதியைத் தேர்ந்தெடு',
    selectServices: 'சேவைகளைத் தேர்ந்தெடு',
    bookingTotal: 'மொத்த தொகை',
    bookingConfirmation: 'முன்பதிவு உறுதிப்படுத்தல்',

    // Reviews
    writeReview: 'மதிப்பீடு எழுது',
    rating: 'மதிப்பீடு',
    review: 'விமர்சனம்',

    // Admin
    managehalls: 'அரங்குகளை நிர்வகி',
    reportsDashboard: 'அறிக்கைகள் டாஷ்போர்டு',
    addHall: 'புதிய அரங்கைச் சேர்',
    editHall: 'அரங்கைத் திருத்து',

    // contact page
    name: "பெயர்",
    message: "செய்தி",
    enterName: "உங்கள் பெயரை உள்ளிடவும்",
    enterEmail: "உங்கள் மின்னஞ்சலை உள்ளிடவும்",
    enterMessage: "உங்கள் செய்தியை உள்ளிடவும்",
    sendMessage: "செய்தியை அனுப்பு",

    // Login Page
    Welcome_Back: "திரும்ப வருக",
    Sign_in_to_your_account_to_continue: "தொடர்ந்து உங்கள் கணக்கில் உள்நுழையவும்",
    Remember_me: "என்னை நினைவில் வையுங்கள்",
    Forgot_password: "கடவுச்சொல்லை மறந்துவிட்டீர்களா",
    Dont_have_an_account: "கணக்கு இல்லையா",
    Back_to_Dashboard: "டாஷ்போர்டுக்கு திரும்பு",

    // Register Page
    Already_have_an_account: "ஏற்கனவே ஒரு கணக்கு உள்ளதா",

    // Profile Page
    Profile_Information: "சுயவிவர தகவல்",
    language: "மொழி",
    Cancel: "ரத்து செய்",
    Edit_Profile: "சுயவிவரத்தைத் திருத்து",
    Save_Changes: "மாற்றங்களைச் சேமி",

    //Hall Details
    Mahiladithivu_Batticaloa:"மகிழடித்தீவு மட்டக்களப்பு",
    Arasady:"அரசடி",
    Kokkaddicholai:"கொக்கட்டிச்சோலை",
    Kaluwanchikudy:"களுவாஞ்சிக்குடி",

    // Districts
   // Districts - English to Tamil
    Colombo: "கொழும்பு",
    Gampaha: "கம்பஹா",
    Kalutara: "களுத்துறை",
    Kandy: "கண்டி",
    Matale: "மாத்தளை",
    Nuwara_Eliya: "நுவரெலியா",
    Galle: "காலி",
    Matara: "மாத்தறை",
    Hambantota: "அம்பாந்தோட்டை",
    Jaffna: "யாழ்ப்பாணம்",
    Kilinochchi: "கிளிநொச்சி",
    Mannar: "மன்னார்",
    Vavuniya: "வவுனியா",
    Mullaitivu: "முல்லைத்தீவு",
    Batticaloa: "மட்டக்களப்பு",
    Ampara: "அம்பாறை",
    Trincomalee: "திருகோணமலை",
    Kurunegala: "குருநாகல்",
    Puttalam: "புத்தளம்",
    Anuradhapura: "அனுராதபுரம்",
    Polonnaruwa: "பொலன்னறுவை",
    Badulla: "பதுளை",
    Monaragala: "மொணராகலை",
    Ratnapura: "ரத்தினபுரி",
    Kegalle: "கேகாலை",

    // Wedding Hall Description
    A_premium_wedding_hall_designed_to_host_unforgettable_celebrations_featuring_spacious_interiors_elegant_decor_and_modern_amenities_to_make_your_special_day_truly_remarkable: 
  "மறக்க முடியாத கொண்டாட்டங்களை ஏற்படுத்த வடிவமைக்கப்பட்ட உயர்தர திருமண அரங்கு, விசாலமான உள்ளமைப்பு, அழகான அலங்காரம் மற்றும் நவீன வசதிகளை வழங்குகிறது, உங்கள் சிறப்பு நாளை உண்மையில் மறக்க முடியாததாக மாற்றுகிறது.",

Experience_luxury_and_comfort_in_a_hall_thoughtfully_designed_for_weddings_engagements_and_receptions_offering_exquisite_interiors_and_a_welcoming_atmosphere: 
  "திருமணங்கள், நிச்சயதார்த்தங்கள் மற்றும் வரவேற்புகளுக்காக சிறப்பாக வடிவமைக்கப்பட்ட அரங்கில் பிரமாண்ட மற்றும் வசதியான அனுபவத்தை அனுபவிக்கவும், அழகான உள்ளமைப்பு மற்றும் வரவேற்பு சூழலை வழங்குகிறது.",

A_versatile_wedding_hall_suitable_for_intimate_gatherings_or_grand_celebrations_equipped_with_state_of_the_art_facilities_beautiful_lighting_and_ample_space: 
  "சிறிய சந்திப்புகளுக்கும் பெரிய கொண்டாட்டங்களுக்கும் ஏற்ற பல்திறன் திருமண அரங்கு, முன்னேற்றமான வசதிகள், அழகான விளக்குகள் மற்றும் அனைத்து விருந்தினர்களையும் தாங்கும் பரந்த இடத்தை கொண்டுள்ளது.",

Celebrate_your_wedding_in_a_hall_that_combines_elegance_and_functionality_ensuring_every_moment_is_memorable_with_ambient_lighting_and_stylish_décor: 
  "அழகும் செயல்திறனும் சேர்க்கப்பட்ட அரங்கில் உங்கள் திருமணத்தை கொண்டாடுங்கள், ஒவ்வொரு தருணமும் மறக்கமுடியாததாக இருக்க உறுதி செய்கிறது. சூழலான விளக்குகள் மற்றும் ஸ்டைலான அலங்காரம் உங்கள் சிறப்பு நாளுக்கு சிறந்த பின்னணி அமைக்கிறது.",

A_modern_wedding_hall_featuring_stylish_interiors_and_contemporary_design_ideal_for_hosting_weddings_receptions_and_social_gatherings_in_a_sophisticated_setting: 
  "ஸ்டைலான உள்ளமைப்பும் நவீன வடிவமைப்பும் கொண்ட ஒரு நவீன திருமண அரங்கு, திருமணங்கள், வரவேற்புகள் மற்றும் சமூக சந்திப்புகளை ஒரு செமாந்த சூழலில் நடத்த சிறந்தது."
  

  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<'en' | 'ta'>('en');

  useEffect(() => {
    const savedLanguage = localStorage.getItem('language') as 'en' | 'ta';
    if (savedLanguage) {
      setLanguage(savedLanguage);
    }
  }, []);

  const handleSetLanguage = (lang: 'en' | 'ta') => {
    setLanguage(lang);
    localStorage.setItem('language', lang);
  };

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
