import React from 'react';


export default function Footer() {
return (
<footer id="contact" className="site-footer">
<div className="container footer-grid">
<div>
<div className="logo">IELTS<span>Up</span></div>
<p>Address: Pune, India • Email: hello@ieltsup.example</p>
<p>Phone: +91 90000 00000</p>
</div>


<div>
<h4>Quick links</h4>
<ul>
<li><a href="#features">Features</a></li>
<li><a href="#testimonials">Testimonials</a></li>
<li><a href="#contact">Contact</a></li>
</ul>
</div>


<div>
<h4>Keep in touch</h4>
<p>Follow us on social media for daily tips and free resources.</p>
</div>
</div>


<div className="footer-bottom">
<div className="container">© {new Date().getFullYear()} IELTSUp — Built with care. All rights reserved.</div>
</div>
</footer>
);
}