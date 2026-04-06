import React from 'react'
import logo from '../assets/ice.jpg'
import { menu_list } from '../assets/assets'
import { TbPhoneSpark } from "react-icons/tb";
import { RiMailAiFill } from "react-icons/ri";
import { FaMapLocationDot } from "react-icons/fa6";
import { IoTime } from "react-icons/io5";
const About = () => {
  return (
    <div className='about'> 
        <div className="contact">
          <h1>Contact <span>Us</span></h1>
        </div>
        <div className='contact-section'>
          <img src={logo} alt="Ice Cream" />
          <div className='details'>
            <h1>Details</h1>
            <h2>Welcome to our Ice Cream Parlour!</h2>
            <p>We are passionate about creating delicious and unique ice cream flavors that will delight your taste buds. Our parlour offers a wide variety of classic and innovative flavors, made with the finest ingredients. Whether you're a fan of traditional vanilla or adventurous combinations like salted caramel pretzel, we have something for everyone. Come visit us and indulge in a sweet treat that will brighten your day!</p> </div>
        </div>

        <div className="contact">
          <h1>Our Top Famous & More <span> Popular Celebrity Dishes </span></h1>
        </div>

{/* menu list items */}

    <div>
      <div className='menu-list'>
        {
          menu_list.map((item, index) => (
            <div key={index} className='menu-item'>
              <img src={item.menu_image} alt={item.menu_name} />
              <h2>{item.menu_name}</h2>
              <p>Choose from a diverse menu featuring a delectable array of dishes crafted with the finest ingrediients and culianry expertise. Our mission is to satisfy your dining experience at a time.</p>
            </div>
          ))
        }
        </div>
    </div>
    <div className='Contact_Information'>
      <h1>Contact <span>Information</span></h1>
      <h1 ><TbPhoneSpark />Phone</h1>
      <p>9550613670</p>
      <h1><RiMailAiFill />Email</h1>
      <p>seelankisaikumar5@gmail.com</p>
      <h1><FaMapLocationDot />Address</h1>
      <p>123, Main Street,Parvathipuram City</p>
      <h1><IoTime />Working Hours</h1>
      <p>Monday - Sunday: 10:00 AM - 10:00 PM</p> 
    </div>
    </div>
  )
}

export default About