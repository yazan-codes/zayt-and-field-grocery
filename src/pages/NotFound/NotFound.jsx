import { Link } from "react-router";
import Breadcrumb from "../../Components/Breadcrumb/Breadcrumb";
import "../../styles/content-pages.css";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="zayt-field-content-page not-found-page">
      <Breadcrumb items={[{ label: "404 Error Page" }]} />
      <section className="not-found-page__section container text-center">
        <div className="not-found-page__content mx-auto">
          <img
            className="not-found-page__image img-fluid mx-auto"
            src="/images/404-illustration.png"
            width="583"
            height="355"
            alt=""
          />
          <h1 className="not-found-page__title">Oops! page not found</h1>
          <p className="not-found-page__description">
            The page you’re looking for may have moved or been removed. Return
            to the home page to keep shopping.
          </p>
          <Link className="zayt-field-button not-found-page__button" to="/">
            Back to Home
          </Link>
        </div>
      </section>
    </main>
  );
}
