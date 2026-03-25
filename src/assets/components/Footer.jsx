import React from "react";
import { FaFacebookF, FaInstagram, FaPinterestP } from "react-icons/fa";

import bagLogo from "../images/a1.png";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Logo Section */}
                <div className="footer-col">
                    <h2 className="footer-logo">
                        <img src={bagLogo} alt="Bag Logo" className="footer-logo-img" />
                        Bag<span>Haven</span>
                    </h2>
                    <p>
                        Shopheed is your one stop destination for the latest handbags
                        and accessories. Elevate your style with us.
                    </p>
                </div>

                {/* Customer Service */}
                <div className="footer-col">
                    <h3>Customer Service</h3>
                    <ul>
                        <li>Help Center</li>
                        <li>Returns</li>
                        <li>Contact Us</li>
                    </ul>
                </div>

                {/* Information */}
                <div className="footer-col">
                    <h3>Information</h3>
                    <ul>
                        <li>About Us</li>
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                    </ul>
                </div>

                {/* Social Media */}
                <div className="footer-col">
                    <h3>Social Media</h3>

                    <div className="social-icons">
                        <i className="fab fa-facebook-f"></i>
                        <i className="fab fa-instagram"></i>
                        <i className="fab fa-pinterest-p"></i>
                    </div>

                    {/* <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaPinterestP />
          </div> */}
                </div>

            </div>

            <div className="footer-bottom">
                © 2026 BagHaven. All Rights Reserved.
            </div>
        </footer>
    );
}

export default Footer;
