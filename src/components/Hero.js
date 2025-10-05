import React from 'react';


export default function Hero() {
return (
<section className="hero">
<div className="container hero-grid">
<div className="hero-content">
<h1>Get the band you deserve — with confidence.</h1>
<p className="lead">Personalized coaching, real mock tests and AI-powered band predictions to sharpen every skill: Listening, Reading, Writing and Speaking.</p>
<div className="hero-cta">
<button className="btn">Start Free Trial</button>
<a href="#features" className="link-ghost">See Features</a>
</div>


<ul className="hero-stats">
<li><strong>1200+</strong> students trained</li>
<li><strong>4.8</strong> avg. rating</li>
<li><strong>20</strong> mock tests / month</li>
</ul>
</div>


<div className="hero-art">
<div className="art-card">
<img src="https://images.unsplash.com/photo-1559526324-593bc073d938?q=80&w=800&auto=format&fit=crop&ixlib=rb-4.0.3&s=1f0c1b4d1f2f2d5f6b3c" alt="Student studying" />
<div className="art-bubble">Free trial + assessment</div>
</div>
</div>
</div>
</section>
);
}