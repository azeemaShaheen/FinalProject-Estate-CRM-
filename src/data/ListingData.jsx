import house1 from "../assets/House1.jpg";
import house2 from "../assets/house2.jpg";
import house3 from "../assets/House3.jpg";
import house4 from "../assets/House4.jpg";
import house5 from "../assets/House5.jpg";

export const listings = [
  {
    id: 1,
    title: "10 Downing Street",
    location: "London",
    city: "London",

    status: "live",
    type: "sale",

    price: {
      value: 60000,
      currency: "GBP",
    },

    details: {
      area: null,
      bedrooms: 4,
      bathrooms: 1,
    },

    image: house1,
  },

  {
    id: 2,
    title: "One Bedroom Flat",
    location: "Bournemouth",
    city: "Bournemouth",

    status: "draft",
    type: "sale",

    price: {
      value: 80,
      currency: "GBP",
    },

    details: {
      area: null,
      bedrooms: 1,
      bathrooms: 1,
    },

    image: house2,
  },

  {
    id: 3,
    title: "Family House",
    location: "Poole",
    city: "Poole",

    status: "live",
    type: "sale",

    price: {
      value: 500,
      currency: "GBP",
    },

    details: {
      area: null,
      bedrooms: 4,
      bathrooms: 3,
    },

    image: house3,
  },

  {
    id: 4,
    title: "City Apartment",
    location: "Tokyo",
    city: "Tokyo",

    status: "sold",
    type: "sale",

    price: {
      value: 15000,
      currency: "GBP",
    },

    details: {
      area: "1500 sqft",
      bedrooms: 1,
      bathrooms: 1,
    },

    image: house4,
  },

  {
    id: 5,
    title: "Modern House",
    location: "Tokyo",
    city: "Tokyo",

    status: "under-offer",
    type: "sale",

    price: {
      value: 3000,
      currency: "GBP",
    },

    details: {
      area: "1300 sqft",
      bedrooms: 3,
      bathrooms: 3,
    },

    image: house5, // reuse if needed
  },
];