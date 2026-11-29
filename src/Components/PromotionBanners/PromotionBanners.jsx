import { Fragment } from "react";
import { Link } from "react-router";
import { zaytFieldIcons } from "../../data/zaytFieldIcons";
import { promotionBanners } from "../../data/mockPromotionBanners";
import "./PromotionBanners.css";

// function PromotionBannerDetail({ detail }) {
//   if (detail.type === "countdown") {
//     return (
//       <div
//         className="promotion-banner__countdown d-flex justify-content-center"
//       >
//         {detail.items.map((item, index) => (
//           <Fragment key={item.label}>
//             <span className="promotion-banner__countdown-item d-flex flex-column align-items-center">
//               <span className="promotion-banner__countdown-value">
//                 {item.value}
//               </span>
//               <span className="promotion-banner__countdown-label">
//                 {item.label}
//               </span>
//             </span>
//             {index < detail.items.length - 1 && (
//               <span
//                 className="promotion-banner__countdown-separator"
//               >
//                 :
//               </span>
//             )}
//           </Fragment>
//         ))}
//       </div>
//     );
//   }

//   if (detail.type === "price") {
//     return (
//       <p className="promotion-banner__price d-flex justify-content-center align-items-center">
//         <span>{detail.prefix}</span>
//         <strong>{detail.value}</strong>
//       </p>
//     );
//   }

//   return (
//     <p className="promotion-banner__discount d-flex justify-content-center align-items-center">
//       <span>{detail.prefix}</span>
//       <strong>{detail.value}</strong>
//     </p>
//   );
// }

function PromotionBanner({ banner ,children}) {
  const ArrowIcon = zaytFieldIcons.next;

  return (
    <article
      className={`promotion-banner promotion-banner--${banner.variant}`}
    >
      <img
        className="promotion-banner__image"
        src={banner.image}
        alt={banner.imageAlt}
        loading="lazy"
      />

      <div className="promotion-banner__content d-flex flex-column align-items-center text-center">
        <p className="promotion-banner__eyebrow">{banner.eyebrow}</p>
        <h2 className="promotion-banner__title">{banner.title}</h2>

        {/* <PromotionBannerDetail detail={banner.detail} /> */}
        {children}

        <Link
          className="promotion-banner__button"
          to={banner.href}
        >
          <span>{banner.buttonLabel}</span>
          <ArrowIcon className="promotion-banner__button-icon" />
        </Link>
      </div>
    </article>
  );
}

function PromotionBanners({ banners = promotionBanners }) {
  return (
    <section className="promotion-banners">
      <div className="container">
        <div className="row g-4 justify-content-center">
          {/* {banners.map((banner) => (
            <div
              className="promotion-banners__item col-12 col-md-6 col-xl-4"
              key={banner.id}
            >
              <PromotionBanner banner={banner} />
            </div>
          ))} */}
          <div className="promotion-banners__item col-12 col-md-6 col-xl-4">
            <PromotionBanner banner={banners[0]}>
              <div className="promotion-banner__countdown d-flex justify-content-center">
                {banners[0].detail.items.map((item, index) => {
                  return (
                    <Fragment key={item.label}>
                      <span className="promotion-banner__countdown-item d-flex flex-column align-items-center">
                        <span className="promotion-banner__countdown-value">
                          {item.value}
                        </span>
                        <span className="promotion-banner__countdown-label">
                          {item.label}
                        </span>
                      </span>
                      {index < banners[0].detail.items.length - 1 && (
                        <span className="promotion-banner__countdown-separator">
                          :
                        </span>
                      )}
                    </Fragment>
                  );
                })}
              </div>
            </PromotionBanner>
          </div>
          
          <div className="promotion-banners__item col-12 col-md-6 col-xl-4">
            <PromotionBanner banner={banners[1]}>
              <p className="promotion-banner__price d-flex justify-content-center align-items-center">
                <span>{banners[1].detail.prefix}</span>
                <strong>{banners[1].detail.value}</strong>
              </p>
            </PromotionBanner>
          </div>

          <div className="promotion-banners__item col-12 col-md-6 col-xl-4">
            <PromotionBanner banner={banners[2]}>
              <p className="promotion-banner__discount d-flex justify-content-center align-items-center">
                <span>{banners[2].detail.prefix}</span>
                <strong>{banners[2].detail.value}</strong>
              </p>
            </PromotionBanner>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PromotionBanners;
