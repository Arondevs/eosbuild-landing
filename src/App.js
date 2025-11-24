import React from 'react';
import './App.css';


function App() {
 
  return (

  <div className="App">
     <nav className="navbar">
        <div className="nav-container">
          <div className="logo">EosBuild</div>
          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#about">About</a>
          </div>
          <button className="nav-cta">Get Started</button>
        </div>
      </nav>

      <section className="hero">
        <h1>Build Your SaaS Product Faster</h1>
        <p>The complete platform for modern businesses. Launch in days, not months.</p>
        <button className="hero-cta">Start Free Trial</button>
      </section>
      <section className="features" id="features">
        <h2> Everything You Need </h2>
        <p className="features-subtitle">Powerful features to help you build faster </p>
         <div className="features-grid">

            <div className="features-card">
               <h3> Lightning Fast</h3>
               <p>Optimized performance that scales with your business </p>
            </div>
            <div className="features-card">
              <h3>Secure by Default </h3>
                <p>Enterprice=grade security built into every layer </p>
                </div>
                <div className="features-card">
                  <h3>Real time Analytics </h3>
                  <p>Trak your metrics and make data-driven descisions</p>
                </div>
         </div>
      </section>
      <section className="pricing" id="pricing">
         <h2>Simple, transparent Pricing </h2>
         <p className="pricing-subtitile">Choose the plan that fits your needs </p>
           <div className="pricing-grid">
               <div className="pricing-card">
                   <h3> Starter </h3>
                       <div className="price">$29<span>/month</span></div>
                       <p> Perfect for small teams getting started </p>
                       <ul className="features-list">
                          <li>Up to 5 team members</li>
                          <li>10 GB storage</li>
                          <li>Basic analytics</li>
                          <li>Email support</li>
                       </ul>
                          
                       <button className="pricing-btn">Get Started</button>
          </div>

          <div className="pricing-card featured">
            <div className="popular-badge">Most Popular</div>
            <h3>Professional</h3>
            <div className="price">$79<span>/month</span></div>
            <p>For growing teams that need more power</p>
            <ul className="features-list">
              <li>Up to 20 team members</li>
              <li>100 GB storage</li>
              <li>Advanced analytics</li>
              <li>Priority support</li>
              <li>Custom integrations</li>
            </ul>
            <button className="pricing-btn">Get Started</button>
          </div>

          <div className="pricing-card">
            <h3>Enterprise</h3>
            <div className="price">$199<span>/month</span></div>
            <p>For large organizations with custom needs</p>
            <ul className="features-list">
              <li>Unlimited team members</li>
              <li>Unlimited storage</li>
              <li>Real-time analytics</li>
              <li>24/7 dedicated support</li>
              <li>Custom integrations</li>
              <li>SLA guarantee</li>
            </ul>
            <button className="pricing-btn">Get Started</button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <h3> EosBuild  </h3>
            <p> Build beautiful websites with AI in minutes </p>
          </div>
          <div className="footer-links">
          <div className="footer-column">
            <h4> Product </h4>
            <a href="#features"> Features </a>
            <a href="#pricing"> Pricing </a>
           <a href="#about"> About </a>
           </div>  
         </div>
         <div className="footer-column">
          <h4> Company </h4>
          <a href="#about">About Us </a>
          <a href="#careers">Careers</a>
          <a href="#blog">Blog</a>
         </div>
         <div className="footer-column">
          <h4>Support</h4>
          <a href="#help">Help Center</a>
          <a href="#contact">Contact</a>
          <a href="#docs">Documentation</a>
         </div>
        </div>
        <div className="footer-bottom">
        <p>&copy; 2024 EosBuild. All rights reserved.</p>
        <div className="social-links">
          <a href="https://twitter.com" target="_blank" rel="noopener" noreferrer>Twitter </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
        </div>
        </div>
      </footer>

  </div>
  );
}


export default App;
