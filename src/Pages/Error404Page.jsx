import Breadcrum from "../Components/Breadcrum";

const Error404Page = () => {
  return (
    <>
      <Breadcrum title="Page Not Found" />
      <section className="blog error-blog  footer-padding">
        <div className="container">
          <div className="blog-item">
            <div className="error-img">
              <img
                src="./assets/images/homepage-one/404-error.webp"
                alt="404-error"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default Error404Page;
