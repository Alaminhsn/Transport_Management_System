import { FaCarAlt, FaUserAlt, FaTripadvisor } from "react-icons/fa";
import { MdLiveTv } from "react-icons/md";
import { IoMdArrowForward } from "react-icons/io";
const Home = () => {
  return (
    <>
      <section className="banner">
        <div className="container">
          <div className="row">
            <div className="col home mt-5 ">
              <p>SAFE • RELIABLE • ON TIME</p>
              <h1 className="mt-5">
                NIYD Transportation <br />
                Management System
              </h1>
              <p className="mt-3">
                {" "}
                Efficiently manage vehicles, drivers, trips and transportation{" "}
                <br /> activities for a safer
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="service py-5">
        <div className="container">
          <div className="row">
            <p className="text-center m-3">OUR SERVICE</p>
            <h2 className="text-center">
              Coprehensive Transportation Solution
            </h2>
            <div className="row g-4">
              <div className="col-6 col-md-3">
                <div className="p-3 border rounded h-100 text-center">
                  <FaCarAlt className="fs-2 mb-2 text-primary " />
                  <h4>Car Management</h4>
                  <p className="mb-0">
                    Manage vehicle registration, insurance, maintenance and
                    availability.
                  </p>
                </div>
              </div>

              <div className="col-6 col-md-3">
                <div className="p-3 border rounded h-100 text-center">
                  <FaUserAlt className="fs-2 mb-2 text-primary" />
                  <h4>Driver Management</h4>
                  <p className="mb-0">
                    Manage driver profiles, licenses, schedules and performance.
                  </p>
                </div>
              </div>

              <div className="col-6 col-md-3">
                <div className="p-3 border rounded h-100 text-center">
                  <FaTripadvisor className="fs-2 mb-2 text-primary" />
                  <h4>Trip Management</h4>
                  <p className="mb-0">
                    Plan routes, assign vehicles, and monitor daily trip logs.
                  </p>
                </div>
              </div>

              <div className="col-6 col-md-3">
                <div className="p-3 border rounded h-100 text-center">
                  <MdLiveTv className="fs-2 mb-2 text-primary" />
                  <h4>Live Tracking</h4>
                  <p className="mb-0">
                    Track real-time vehicle locations and route progress on map.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about py-5">
        <div className="container">
          <div className="row">
            <div className="col-sm-6">
              <img src="./src/assets/car.png" alt="" className=" text-center" />
            </div>
            <div className="col-sm-6  rounded-1 bg-white py-4">
              <p className="text-center mt-5 ">ABOUT NIYD TMS</p>
              <h4 className="text-center fw-bold fs-2 ">Smarter Transport <br/>for a Better Tomorrow</h4>
              <p className="text-center text-black">A reliable transportation system for managing vehicles,<br/>drivers and training trips efficiently.</p>
              <button className="abtn text-light" type="submit">Learn More<IoMdArrowForward  className="m-1"/></button>

            </div>
          </div>
        </div>
      </section>

    </>
  );
};

export default Home;
