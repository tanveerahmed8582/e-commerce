import { Link } from "react-router-dom";

const AdminSidebar = () => {
  return (
    <>
      <div className="list-group mb-5">
        <Link
          to="/admin"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-house"></i>
          <span className="float-end mt-2">Home</span>
        </Link>
        <Link
          to="/admin/maincategory"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-card-checklist fs-2"></i>
          <span className="float-end mt-2">Maincategory</span>
        </Link>
        <Link
          to="/admin/subcategory"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-card-list fs-2"></i>
          <span className="float-end mt-2">Subcategory</span>
        </Link>
        <Link
          to="/admin/brand"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-list-stars fs-2"></i>
          <span className="float-end mt-2">Brand</span>
        </Link>
        <Link
          to="/admin/product"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-list-ol fs-2"></i>
          <span className="float-end mt-2">Product</span>
        </Link>
        <Link
          to="/admin/features"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-list-check fs-2"></i>
          <span className="float-end mt-2">Features</span>
        </Link>
        <Link
          to="/admin/faqs"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-question-circle fs-2"></i>
          <span className="float-end mt-2">Faq</span>
        </Link>
        <Link
          to="/admin/privacy-policy"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-bookmark-check fs-2"></i>
          <span className="float-end mt-2">Privacy-Policy</span>
        </Link>
        <Link
          to="/admin/terms-and-conditions"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-person-raised-hand fs-2"></i>
          <span className="float-end mt-2">Terms & Conditions</span>
        </Link>
        <Link
          to="/admin/settings"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-house-gear fs-2"></i>
          <span className="float-end mt-2">Settings</span>
        </Link>
        <Link
          to="/admin/newsletter"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-envelope fs-2"></i>
          <span className="float-end mt-2">Newsletters</span>
        </Link>
        <Link
          to="/admin/contactus"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-headphones fs-2"></i>
          <span className="float-end mt-2">Contact Us</span>
        </Link>
        <Link
          to="/admin/checkout"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-cart-check fs-2"></i>
          <span className="float-end mt-2">Checkout</span>
        </Link>
        <Link
          to="/admin/user"
          className="list-group-item mybackground text-light"
          aria-current="true"
        >
          <i className="bi bi-person-plus fs-2"></i>
          <span className="float-end mt-2">User</span>
        </Link>
      </div>
    </>
  );
};
export default AdminSidebar;
