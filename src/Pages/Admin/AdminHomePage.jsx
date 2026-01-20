import AdminSidebar from "../../Components/Admin/AdminSidebar";

const AdminHomePage = () => {
  return (
    <>
      <div className="container-fluid my-3">
        <div className="row">
          <div className="col-md-3">
            <AdminSidebar />
          </div>
          <div className="col-md-9">
            <h5 className="mybackground text-light text-center p-2">
              Admin Profile
            </h5>
            <table className="table table-bordered table-striped">
              <tbody>
                <tr>
                  <th>Name</th>
                  <td>Tanveer Ahmed</td>
                </tr>
                <tr>
                  <th>User Name</th>
                  <td>tanveer</td>
                </tr>
                <tr>
                  <th>Email</th>
                  <td>tanveerahmed85820@gmail.com</td>
                </tr>
                <tr>
                  <th>Phone</th>
                  <td>8797513135</td>
                </tr>
                <tr>
                  <th>Role</th>
                  <td>Super Admin</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
      <div className="" style={{ height: 100 }}></div>
    </>
  );
};

export default AdminHomePage;
