export interface Hall {
  id: string;
  name: string;
  location: string;
  capacity: number;
  description: string;
  price_per_day: number;
  images: string[];
  amenities: string[];
  rating: number;
  totalReviews: number;
  // category: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  serviceProviderName: string;
  phoneNumber: string;
  image?: string;  // Add this line
  ownerId: number | null; // can be null or an actual number

}


export interface Booking {
  id: string;
  user_id: string;
  hall_id: string;
  event_date: string;
  booking_date: string;
  total_price: number;
  status: 'confirmed' | 'pending' | 'cancelled';
  payment_status: 'paid' | 'pending' | 'failed';
  services: string[];
}

export interface Review {
  id: string;
  user_id: string;
  hall_id: string;
  username: string;
  rating: number;
  comment: string;
  review_date: string;
}

// ---------------- Halls ----------------
export const mockHalls: Hall[] = [
  {
  id: '1',
  name: 'Mahiladitivu Culture Hall',
  location: 'Mahiladitivu, Batticaloa, Sri Lanka',
  capacity: 450,
  description: 'Traditional cultural hall suitable for weddings, community events, and local celebrations. Spacious layout with authentic charm.',
  price_per_day: 15000,
  // category: 'Cultural',
  images: [
    'images/wedding3.jpg', // ✅ Make sure this is placed in your `/public` folder
    // Optionally add more:
    // 'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg',
    // 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'
  ],
  amenities: [
    'Stage Area',
    'Basic Sound System',
    'Ceiling Fans',
    'Outdoor Parking',
    'Traditional Décor'
  ],
  rating: 4.2,
  totalReviews: 76
}
,
  {
    id: '2',
    name: 'Grand Star Hall',
    location: 'Kattankudy, Batticaloa, Sri Lanka',
    capacity: 500,
    description: 'Elegant banquet hall perfect for weddings and large celebrations with modern amenities and beautiful décor.',
    price_per_day: 25000,
    // category: 'Decoration',
    images: [
      'https://images.pexels.com/photos/1024993/pexels-photo-1024993.jpeg',
      // 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'
    ],
    amenities: ['Air Conditioning', 'Sound System', 'Lighting', 'Parking', 'Catering Kitchen'],
    rating: 4.5,
    totalReviews: 128
  },
  {
    id: '8',
    name: 'Royal Crown Hall',
    location: 'Eravur, Batticaloa, Sri Lanka',
    capacity: 300,
    description: 'Sophisticated venue ideal for corporate events and intimate celebrations with premium facilities.',
    price_per_day: 18000,
    // category: 'Entertainment',
    images: [
      
      'https://images.pexels.com/photos/169193/pexels-photo-169193.jpeg',
      'https://images.pexels.com/photos/1444442/pexels-photo-1444442.jpeg'
    ],
    amenities: ['Air Conditioning', 'Projector', 'WiFi', 'Parking', 'Green Room'],
    rating: 4.3,
    totalReviews: 96
  },
  {
    id: '4',
    name: 'Crystal Ballroom',
    location: 'Batticaloa Town, Sri Lanka',
    capacity: 800,
    description: 'Luxurious ballroom with crystal chandeliers and premium finishes for grand celebrations.',
    price_per_day: 35000,
    // category: 'Photography',
    images: [
      'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg',
      // 'https://images.pexels.com/photos/2306281/pexels-photo-2306281.jpeg'
    ],
    amenities: ['Crystal Chandeliers', 'VIP Lounge', 'Sound System', 'LED Lighting', 'Valet Parking'],
    rating: 4.8,
    totalReviews: 204
  }
];

// ---------------- Services ----------------
export const mockServices: Service[] = [
  {
    id: '1',
    name: 'Catering Service',
    description: 'Full catering service with multi-cuisine options',
    price: 150,
    category: 'Food & Beverages',
    serviceProviderName: 'Raj Catering',
    phoneNumber: '0771234567',
    ownerId: null, // can be null or an actual number
  },
  {
    id: '6',
    name: 'Catering Service2',
    description: 'Full catering service with multi-cuisine options',
    price: 200,
    category: 'Food & Beverages',
    serviceProviderName: 'Dinesh Catering',
    phoneNumber: '0772345678',
    ownerId: null,
  },
  {
    id: '7',
    name: 'Photography-Vinu',
    description: 'Full photography and videography service',
    price: 5050,
    category: 'Photography',
    serviceProviderName: 'Vinusanth Y.',
    phoneNumber: '0773456789',
    ownerId: null,
  },
  {
    id: '2',
    name: 'Photography-Piri',
    description: 'Professional photography and videography',
    price: 5000,
    category: 'Photography',
    serviceProviderName: 'Piriyan Studio',
    phoneNumber: '0774567890',
    ownerId: null,
  },
  {
    id: '3',
    name: 'Decoration',
    description: 'Theme-based decoration and floral arrangements',
    price: 8000,
    category: 'Decoration',
    serviceProviderName: 'Anushka Decor',
    phoneNumber: '0775678901',
    ownerId: null,
  },
  {
    id: '4',
    name: 'DJ Service',
    description: 'Professional DJ with sound and lighting',
    price: 3000,
    category: 'Entertainment',
    serviceProviderName: 'DJ Ravi',
    phoneNumber: '0776789012',
    ownerId: null,
  },
  {
    id: '5',
    name: 'Transportation',
    description: 'Guest transportation service',
    price: 2000,
    category: 'Transportation',
    serviceProviderName: 'Siva Travels',
    phoneNumber: '0777890123',
    ownerId: null,
  }
];
// ---------------- Bookings ----------------
export const mockBookings: Booking[] = [
  {
    id: '1',
    user_id: '2',
    hall_id: '1',
    event_date: '2025-02-15',
    booking_date: '2025-01-10',
    total_price: 33000,
    status: 'confirmed',
    payment_status: 'paid',
    services: ['1', '3']
  }
];

// ---------------- Reviews ----------------
export const mockReviews: Review[] = [
  {
    id: '1',
    user_id: '2',
    hall_id: '1',
    username: 'John Doe',
    rating: 5,
    comment: 'Absolutely wonderful venue! The staff was incredibly helpful and the hall exceeded our expectations.',
    review_date: '2024-12-15'
  },
  {
    id: '2',
    user_id: '3',
    hall_id: '1',
    username: 'Sarah Wilson',
    rating: 4,
    comment: 'Great location and beautiful décor. Would definitely recommend for weddings.',
    review_date: '2024-12-10'
  }
];
