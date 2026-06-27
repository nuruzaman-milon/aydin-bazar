export interface Product {
  id: string;
  title: string;
  price: number;
  discountPrice?: number;
  image: string;
  rating: number;
  reviews: number;
  category: string;
  isNew?: boolean;
  isTrending?: boolean;
  isFlashSale?: boolean;
}

export interface Category {
  id: string;
  name: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  title: string;
  image: string;
  quote: string;
  rating: number;
}

export interface BrandLogo {
  id: string;
  name: string;
  logo: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "1",
    name: "Face Care",
    image:
      "https://images.unsplash.com/photo-1728727242233-0924178c1fb1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "2",
    name: "Makeup",
    image:
      "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "3",
    name: "Chocolates",
    image:
      "https://plus.unsplash.com/premium_photo-1683120880375-074c4ba3f775?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "4",
    name: "Snacks & Treats",
    image:
      "https://images.unsplash.com/photo-1493925410384-84f842e616fb?q=80&w=765&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "5",
    name: "Healthy",
    image:
      "https://plus.unsplash.com/premium_vector-1714142562333-6f0b45c67248?q=80&w=1027&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "6",
    name: "Baby Food",
    image:
      "https://images.unsplash.com/photo-1491013516836-7db643ee125a?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "7",
    name: "Men Food",
    image:
      "https://images.unsplash.com/photo-1491013516836-7db643ee125a?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "8",
    name: "Women Food",
    image:
      "https://images.unsplash.com/photo-1491013516836-7db643ee125a?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "9",
    name: "Body Builder",
    image:
      "https://images.unsplash.com/photo-1491013516836-7db643ee125a?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "1",
    title: "Luxury Face Moisturizer SPF 30",
    price: 49,
    discountPrice: 34,
    image: "/products/moisturizer.png",
    rating: 4.8,
    reviews: 324,
    category: "Face Care",
    isFlashSale: true,
  },
  {
    id: "2",
    title: "KitKat Deluxe Box 24 Pack",
    price: 22,
    discountPrice: 15,
    image: "/products/kitkat.png",
    rating: 4.6,
    reviews: 156,
    category: "Snacks & Treats",
    isFlashSale: true,
  },
  {
    id: "3",
    title: "Premium Lip Gloss Collection",
    price: 32,
    discountPrice: 22,
    image: "/products/makeup.png",
    rating: 4.7,
    reviews: 289,
    category: "Makeup",
    isNew: true,
  },
  {
    id: "4",
    title: "Lindt Lindor Truffle Assortment",
    price: 28,
    image: "/products/chocolate.png",
    rating: 4.9,
    reviews: 512,
    category: "Chocolates",
    isTrending: true,
  },
  {
    id: "5",
    title: "Organic Face Cleansing Oil",
    price: 39,
    discountPrice: 29,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 203,
    category: "Face Care",
    isFlashSale: true,
  },
  {
    id: "6",
    title: "Professional Makeup Brush Set",
    price: 45,
    discountPrice: 32,
    image:
      "https://images.unsplash.com/photo-1596462502278-af242a68bb26?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 178,
    category: "Makeup",
    isNew: true,
  },
  {
    id: "7",
    title: "Ferrero Rocher Premium Box",
    price: 35,
    image:
      "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=500&fit=crop",
    rating: 4.4,
    reviews: 92,
    category: "Chocolates",
  },
  {
    id: "8",
    title: "Anti-Aging Eye Serum 30ml",
    price: 59,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
    rating: 4.9,
    reviews: 437,
    category: "Face Care",
    isTrending: true,
  },
  {
    id: "9",
    title: "Choco Mint Crunch Snack Pack",
    price: 18,
    discountPrice: 12,
    image:
      "https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=500&h=500&fit=crop",
    rating: 4.6,
    reviews: 145,
    category: "Snacks & Treats",
    isFlashSale: true,
  },
  {
    id: "10",
    title: "Dove Nourishing Body Lotion",
    price: 16,
    image:
      "https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=500&h=500&fit=crop",
    rating: 4.5,
    reviews: 267,
    category: "Face Care",
  },
  {
    id: "11",
    title: "Snickers & Mars Variety Pack",
    price: 25,
    image:
      "https://images.unsplash.com/photo-1599599810694-b5ac4dd64b73?w=500&h=500&fit=crop",
    rating: 4.8,
    reviews: 198,
    category: "Snacks & Treats",
    isNew: true,
  },
  {
    id: "12",
    title: "HD Liquid Foundation & Powder",
    price: 35,
    discountPrice: 25,
    image:
      "https://images.unsplash.com/photo-1596462502278-af242a68bb26?w=500&h=500&fit=crop",
    rating: 4.7,
    reviews: 356,
    category: "Electronics",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    title: "Beauty Enthusiast",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
    quote:
      "The moisturizer changed my skin completely! Best skincare investment ever.",
    rating: 5,
  },
  {
    id: "2",
    name: "Mike Chen",
    title: "Food Blogger",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    quote:
      "The chocolate selection is incredible. Quality and variety are outstanding!",
    rating: 5,
  },
  {
    id: "3",
    name: "Ria",
    title: "Teacher",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
    quote:
      "Their makeup products are professional-grade. Loving every product so far!",
    rating: 4.5,
  },
  {
    id: "4",
    name: "Md. Zakir Hossain",
    title: "Agriculture Specialist",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
    quote:
      "Their food products are professional-grade. Loving every product so far!",
    rating: 5,
  },
];

export const BRAND_LOGOS: BrandLogo[] = [
  {
    id: "1",
    name: "Apple",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1200px-Apple_logo_black.svg.png",
  },
  {
    id: "2",
    name: "Samsung",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/1200px-Samsung_Logo.svg.png",
  },
  {
    id: "3",
    name: "Sony",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Sony_logo.svg/1200px-Sony_logo.svg.png",
  },
  {
    id: "4",
    name: "Nike",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Nike_logo.svg/1200px-Nike_logo.svg.png",
  },
  {
    id: "5",
    name: "Adidas",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Adidas_Logo.svg/1200px-Adidas_Logo.svg.png",
  },
  {
    id: "6",
    name: "LVMH",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d5/LVMH_logo.svg/1200px-LVMH_logo.svg.png",
  },
];
