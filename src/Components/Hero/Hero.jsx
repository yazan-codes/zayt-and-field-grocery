import { Link } from "react-router";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import "./Hero.css";

const featureItems = [
  {
    icon: zaytFieldIcons.freeShipping,
    title: "Free Shipping",
    description: "Free shipping on all your order",
  },
  {
    icon: zaytFieldIcons.support,
    title: "Customer Support 24/7",
    description: "Instant access to support",
  },
  {
    icon: zaytFieldIcons.securePayment,
    title: "100% Secure Payment",
    description: "We ensure your money is safe",
  },
  {
    icon: zaytFieldIcons.moneyBack,
    title: "Money-Back Guarantee",
    description: "30 Days Money-Back Guarantee",
  },
];

function Hero() {
  const ArrowRight = zaytFieldIcons.next;

  return (
    <section className="hero">
      <div className="container">
        <div className="hero__banner overflow-hidden">
          <img
            className="hero__image"
            src="/images/zayt-field/hero.webp"
            alt=""
            fetchPriority="high"
          />

          <div className="row hero__content align-items-center">
            <div className="col-12 col-md-7">
              <div className="hero__copy">
                <h1 id="hero-title" className="hero__title">
                  Fresh for every day
                </h1>
                <Link className="hero__cta" to="/shop">
                  Shop Groceries
                  <ArrowRight />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="hero__features row g-0">
          {featureItems.map(({ icon: Icon, title, description }) => (
            <div className="col-12 col-sm-6 col-lg-3" key={title}>
              <div className="hero__feature">
                <Icon className="hero__feature-icon" />
                <div>
                  <h2>{title}</h2>
                  <p>{description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Hero;
