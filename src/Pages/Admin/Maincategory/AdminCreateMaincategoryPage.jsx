import { useState, useEffect } from "react";
import AdminSidebar from "../../../Components/Admin/AdminSidebar";
import { Link, useNavigate } from "react-router-dom";
import FormValidators from "../../../Validators/FormValidators";
import ImageValidators from "../../../Validators/ImageValidators";

const AdminCreateMaincategoryPage = () => {
  let [maincategoryStateData, setMainCategoryStateData] = useState([]);

  let [data, setData] = useState({
    name: "",
    pic: "",
    status: true,
  });

  let [errorMessage, setErrorMessage] = useState({
    name: "Name Feild is Mendatory",
    pic: "Pic Feild is Mendatory",
  });

  let [show, setShow] = useState(false);
  let navigate = useNavigate();

  function getInputData(e) {
    let name = e.target.name;
    let value =
      name === "pic"
        ? "maincategory/" + e.target.files[0].name
        : e.target.value;

    setData({
      ...data,
      [name]: name === "status" ? (value === "1" ? true : false) : value,
    });
    setErrorMessage({
      ...errorMessage,
      [name]: name === "pic" ? ImageValidators(e) : FormValidators(e),
    });
  }

  async function postData(e) {
    e.preventDefault();
    let error = Object.values(errorMessage).find((x) => x !== "");
    if (error) setShow(true);
    else {
      let item = maincategoryStateData.find(
        (x) => x.name.toLocaleLowerCase() === data.name.toLocaleLowerCase(),
      );
      if (item) {
        setErrorMessage({
          ...errorMessage,
          name: "Maincategory With This Name Already Exist",
        });
        setShow(true);
        return;
      }
      let response = await fetch(
        `${import.meta.env.VITE_APP_BACKEND_SERVER}/maincategory`,
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            //"authorization":"Your Auth Key"
          },
          body: JSON.stringify({ ...data }),
        },
      );
      response = await response.json();
      navigate("/admin/maincategory");
    }
  }

  useEffect(() => {
    (async () => {
      let response = await fetch(
        `${import.meta.env.VITE_APP_BACKEND_SERVER}/maincategory`,
        {
          method: "GET",
          headers: {
            "content-type": "application/json",
            //"authorization":"Your Auth Key"
          },
        },
      );
      response = await response.json();
      setMainCategoryStateData(response);
    })();
  }, []);

  return (
    <>
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-md-3">
            <AdminSidebar />
          </div>
          <div className="col-md-9">
            <h5 className="mybackground text-light text-center p-2 fs-1 mb-3">
              Create Maincategory
              <Link to="/admin/maincategory/create">
                <i className="bi bi-arrow-left text-light fs-1 float-end"></i>
              </Link>
            </h5>
            <form onSubmit={postData}>
              <div className="row">
                <div className="col-12 mb-5">
                  <input
                    type="text"
                    name="name"
                    placeholder="Maincategory Name"
                    onChange={getInputData}
                    className={`form-control  ${
                      show && errorMessage.name ? "border-danger" : "myborder"
                    }`}
                  />
                  {show && errorMessage.name ? (
                    <p className="text-danger">{errorMessage.name}</p>
                  ) : null}
                </div>
                <div className="col-6 mb-5">
                  <input
                    type="file"
                    name="pic"
                    onChange={getInputData}
                    className={`form-control  ${
                      show && errorMessage.pic ? "border-danger" : "myborder"
                    }`}
                  />
                  {show && errorMessage.pic ? (
                    <p className="text-danger">{errorMessage.pic}</p>
                  ) : null}
                </div>
                <div className="col-md-6 mb-5">
                  <select
                    name="status"
                    onChange={getInputData}
                    className="form-select myborder"
                  >
                    <option value="1">Yes</option>
                    <option value="0">No</option>
                  </select>
                </div>
                <div className="col-12 mb-3">
                  <button className="btn btn-primary w-100 mybackground p-3">
                    Create
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      <div className="" style={{ height: 100 }}></div>
    </>
  );
};

export default AdminCreateMaincategoryPage;
