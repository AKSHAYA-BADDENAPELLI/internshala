export default function AboutUs() {
  return (
    <div className="about">
      {/* Hero Section */}
      <section className="hero">
        <h1>About Us</h1>
        <p>
          We’re on a mission to make homeownership simpler, faster, and more
          accessible for everyone. At Better Replica, we believe the future of
          financing should be transparent and stress-free.
        </p>
      </section>

      {/* Mission Section */}
      <section className="mission">
        <h2>Our Mission</h2>
        <p>
          We’re dedicated to transforming the mortgage industry by combining
          technology, transparency, and customer-first service. Our goal is to
          empower people with the knowledge and tools they need to achieve their
          homeownership dreams.
        </p>
      </section>

      {/* Values Section */}
      <section className="values">
        <h2>Our Values</h2>
        <div className="grid">
          <div className="card">
            <h3>Transparency</h3>
            <p>
              Clear communication and no hidden fees. We want you to always know
              where you stand.
            </p>
          </div>
          <div className="card">
            <h3>Innovation</h3>
            <p>
              Using technology to streamline processes and make home financing
              faster and easier.
            </p>
          </div>
          <div className="card">
            <h3>Customer First</h3>
            <p>
              Your goals drive our mission. Every decision we make is to help
              you succeed.
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="team">
        <h2>Meet Our Team</h2>
        <p>
          Our team is made up of passionate professionals dedicated to reshaping
          the future of real estate and home financing.
        </p>
      </section>

      <style jsx>{`
        .about {
          font-family: Arial, sans-serif;
          color: #1a1a1a;
          line-height: 1.6;
        }
        .hero {
          background: linear-gradient(to right, #e6f7f1, #ffffff);
          text-align: center;
          padding: 4rem 2rem;
        }
        .hero h1 {
          font-size: 3rem;
          color: #00b386;
          margin-bottom: 1rem;
        }
        .hero p {
          max-width: 700px;
          margin: 0 auto;
          font-size: 1.2rem;
        }
        .mission,
        .values,
        .team {
          padding: 3rem 2rem;
          max-width: 1000px;
          margin: auto;
        }
        h2 {
          font-size: 2rem;
          margin-bottom: 1rem;
          color: #00b386;
        }
        .grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 1.5rem;
          margin-top: 2rem;
        }
        .card {
          background: #fff;
          border-radius: 10px;
          padding: 1.5rem;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.05);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }
        .card:hover {
          transform: translateY(-5px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
        }
        .card h3 {
          margin-bottom: 0.5rem;
          color: #333;
        }
        .team {
          text-align: center;
        }
      `}</style>
    </div>
  );
}
