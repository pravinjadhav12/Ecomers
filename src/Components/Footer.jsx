import React from 'react'
import '../Components/footer.css'

function Footer() {
  return (
    <>
    <footer className="footer">
    <div className="footer-container">
  
      {/* Brand Section */}
      <div className="footer-section">
        <h4 className="footer-logo">ShopZone</h4>
        <p>
          Your trusted online store for quality products at the best prices.
          Fast shipping and secure payments guaranteed.
        </p>
  
        <div className="social-icons">
          <a href="#"><i className="fab fa-facebook-f"></i></a>
          <a href="#"><i className="fab fa-twitter"></i></a>
          <a href="#"><i className="fab fa-instagram"></i></a>
          <a href="#"><i className="fab fa-linkedin-in"></i></a>
        </div>
      </div>
  
      {/* Quick Links */}
      <div className="footer-section">
        <h5>Shop</h5>
        <ul>
          <li><a href="#">All Products</a></li>
          <li><a href="#">New Arrivals</a></li>
          <li><a href="#">Best Sellers</a></li>
          <li><a href="#">Discount Offers</a></li>
        </ul>
      </div>
  
      {/* Customer Support */}
      <div className="footer-section">
        <h5>Customer Service</h5>
        <ul>
          <li><a href="#">My Account</a></li>
          <li><a href="#">Track Order</a></li>
          <li><a href="#">Returns & Refunds</a></li>
          <li><a href="#">Help Center</a></li>
        </ul>
      </div>
  
      {/* Newsletter */}
      <div className="footer-section">
        <h5>Newsletter</h5>
        <p>Subscribe to get special offers and updates.</p>
        <div className="newsletter-box">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </div>
  
    </div>
  
    <div className="footer-bottom">
      <p>© 2026 ShopZone. All Rights Reserved.</p>
    </div>
  </footer>
  

    
    </>
  )
}

export default Footer