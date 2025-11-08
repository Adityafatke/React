import React from "react";
import Cars from "./assets/Cars";
import Navbar from "./assets/Navbar";
import Hotel from "./assets/Hotel";

export default function App() {
  let cars = [
    {
      src: "https://static.india.com/wp-content/uploads/2016/12/2017-Suzuki-Swift-white-front-three-quarters-1.jpg",
      carName: "Maruti Swift",
      status:"Sold Out",
      price: 600000,
    },
    {
      src: "https://imgd.aeplcdn.com/664x374/cw/ec/25465/Hyundai-Verna-Exterior-118764.jpg?wm=0&q=80",
      carName: "Hyundai Verna",
      status:"Sold Out",
      price: 750000,
    },
    {
      src: "https://imgd.aeplcdn.com/642x336/n/p7uambb_1688457.jpg?q=80",
      carName: "Tata Nexon",
      price: 900000,
    },
    {
      src: "https://spn-sta.spinny.com/blog/20220414231737/Featured-Image-Mahindra-XUV300.jpg",
      carName: "Mahindra XUV300",
      status:"Sold Out",

      price: 1100000,
    },
    {
      src: "https://img.autocarindia.com/Galleries/20190708023901_Kia-Seltos-black.jpg?w=640&q=75",
      carName: "Kia Seltos",
      status:"Sold Out",
      price: 1200000,
    },
    {
      src: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/41564/hyundai-creta-right-front-three-quarter9.jpeg?q=80",
      carName: "Hyundai Creta",
      price: 1150000,
    },
    {
      src: "https://imgd-ct.aeplcdn.com/1056x660/n/cw/ec/140809/innova-crysta-exterior-left-front-three-quarter.jpeg?isig=0&q=80",
      carName: "Toyota Innova",
      price: 2000000,
    },
    {
      src: "https://imgd-ct.aeplcdn.com/664x415/n/ejn7bab_1649267.jpg?q=80",
      carName: "Honda City",
      status:"Sold Out",
      price: 1300000,
    },
  ];

  const hotels = [
    {
      name: "The Grand Palace",
      address: "MG Road, Bengaluru",
      price: 4500,
      url: "https://cf.bstatic.com/static/img/theme-index/bg_luxury/869918c9da63b2c5685fce05965700da5b0e6617.jpg",
    },
    {
      name: "Sea Breeze Resort",
      address: "Juhu Beach, Mumbai",
      price: 6000,
      url: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2c/b0/c1/4c/boutique-hotels.jpg?w=1200&h=-1&s=1",
    },
    {
      name: "Mountain View Inn",
      address: "Mall Road, Manali",
      price: 3200,
      url: "https://cf.bstatic.com/xdata/images/hotel/max1024x768/265012114.jpg?k=4b4b67d94801fbbc11e5d59a65ea84988320378f56b746eb138a8a4087dfa6fc&o=&hp=1",
    },
    {
      name: "City Lights Hotel",
      address: "Connaught Place, Delhi",
      price: 5000,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTGcgTdx50C3zZx3Oxl637HVi7i0UJ6Vpl1nQ&s",
    },
    {
      name: "Royal Heritage Stay",
      address: "Pink City, Jaipur",
      price: 3800,
      url: "https://assets.minorhotels.com/image/upload/q_auto,f_auto/media/minor/anantara/images/anantara-jewel-bagh-jaipur-hotel/mhg/01_hotel-teaser/anantara_jewel-bagh_jaipur_hotel_teaser_01_880x620.jpg",
    },
    {
      name: "Green Valley Resort",
      address: "Ooty Hills, Tamil Nadu",
      price: 4200,
      url: "https://www.aventinohotels.com/data/1366/IMG--1355--Hotel-Aventino-Roma.jpg",
    },
    {
      name: "Sunset Paradise",
      address: "Calangute Beach, Goa",
      price: 7000,
      url: "https://gos3.ibcdn.com/609bc0288b7911e788f10a4cef95d023.jpg",
    },
    {
      name: "Skyline Residency",
      address: "Salt Lake, Kolkata",
      price: 4100,
      url: "https://www.theparkhotels.com/images/site-specific/kolkata/rooms/rooms_banner.jpg",
    },
    {
      name: "Lake View Hotel",
      address: "Nainital Lake, Uttarakhand",
      price: 3900,
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwD5UY3knz_KH9IyKjspiyZr2g5bbgBO1Mmg&s",
    },
  ];

  return (
    <>
      <Navbar url="https://imgd.aeplcdn.com/0x0/ct/static/icons/cloudfront/cartrade_logo_238-48.png" />
      <div className="flex flex-wrap gap-3 justify-center">
        {cars.map((stud, index) => (
          <Cars
            key={index}
            url={stud.src}
            name={stud.carName}
            status={stud.status}
            price={stud.price}
          />
        ))}
      </div>

      <Navbar url="https://w7.pngwing.com/pngs/415/792/png-transparent-logo-taj-hotels-resorts-and-palaces-brand-font-taj-logo-text-logo-brand.png" />
      <div className="flex flex-wrap justify-center bg-gray-100">
        {hotels.map((data, index) => (
          <Hotel
            key={index}
            url={data.url}
            name={data.name}
            price={data.price}
            Address={data.address}
          />
        ))}
      </div>
    </>
  );
}
