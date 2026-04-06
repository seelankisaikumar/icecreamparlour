import React from 'react'
import { ImTextColor } from 'react-icons/im';
import { TbBackground } from 'react-icons/tb';

const Footer = () => {
  return (
    <div className="footer">
      <div className="footer-links">

        <div className="column footer-about">
            <h1 style={{color: '#009b77'}}>Ice Cream</h1>
            <p>Delicious and refreshing ice cream for all seasons!Ice cream is a popular frozen, sweetened dairy dessert made from milk, cream, sugar, and flavors, requiring at least 10% milk fat to meet standards. Produced by churning while freezing to create a smooth texture, it is often stabilized with ingredients like guar gum. It can be served in many forms and flavors, including dairy-free alternatives. </p>
          
        </div>

        <div className="column">
          <h3 style={{color: '#ebfb0f'}}>Need Help?</h3>
          <p>Delivery Information</p>
          <p>Return & Refund Policy</p>
          <p>Payment Methods</p>
          <p>Track your Order</p>
        </div>

        <div className="column">
          <h3 style={{color: '#ebfb0f'}}>Follow Us</h3>
          <p>Instagram</p>
          <p>Twitter</p>
          <p>Facebook</p>
          <p>YouTube</p>
        </div>
        <div className="column">
            <h3 style={{color: '#ebfb0f'}}>Quick Share</h3>
          <p>Home</p>
          <p>Best Sellers</p>
          <p>Offers & Deals</p>
          <p>Contact Us</p>
        </div>

      </div>

      <p className="copyright">
        © 2026 Ice Cream. All Rights Reserved.
      </p>
    </div>
  );
}

export default Footer;
  