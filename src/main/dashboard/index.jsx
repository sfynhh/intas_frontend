import $ from "jquery";
import { useMemo } from "react";
import { useEffect } from "react";
import { useState } from "react";

function Dashboard(props) {
  return (
    <>
      <div className="page-content ">
        <div className="container-fluid">
          <div className="page-wrapper-img-inner">
            <div className="row">
              <div className="col-sm-12">
                <div className="page-title-box" style={{ height: "90px" }}>
                  <h4 className="page-title mb-2">
                    <i className="mdi mdi-monitor-dashboard"></i> Dashboard
                  </h4>
                  <div className="">
                    <ol className="breadcrumb">
                      <li className="breadcrumb-item">
                        <a href="">Darsy</a>
                      </li>
                      <li className="breadcrumb-item">
                        <a href="">Dashboard</a>
                      </li>
                    </ol>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <div className="row">
                    <div className="col-md-12">
                      <h4 className="mt-0">Hello ! sofyan</h4>
                      <p className="text-muted">Have a nice day.</p>
                      <div className="row justify-content-center">
                        <div className="col-md-3 mt-2">
                          <div className="card mb-0">
                            <div className="card-body">
                              <div
                                style={{
                                  display: "grid",
                                  placeItems: "center",
                                }}
                              >
                                <span className="badge badge-info">
                                  Total dokumen
                                </span>

                                <h3 className="font-weight-bold" id="totalDoc">
                                  25
                                </h3>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                {/* // <!--end card-body--> */}
              </div>
              {/* // <!--end card--> */}
            </div>
            {/* // <!--end col--> */}
          </div>
          {/* // <!--end row--> */}
          <div className="row">
            <div className="col-12">
              <div className="card">
                <div className="card-body">
                  <h4 className="header-title mt-0">
                    Frequently Seen Documents
                  </h4>
                  <div className="table-responsive dash-social">
                    <table
                      id="frequentlySeenTable"
                      className="table table-bordered "
                      style={{
                        borderCollapse: "collapse",
                        borderSpacing: "0",
                        width: "100%",
                        borderRadius: "10px",
                        textAlign: "center",
                      }}
                    >
                      <thead>
                        <tr className="align-self-center">
                          <th>No Dokumen</th>
                          <th>Nama Dokumen</th>
                          <th>Jenis Dokumen</th>
                          <th>Link Drive</th>
                          <th>File</th>
                        </tr>
                      </thead>

                      <tbody></tbody>
                    </table>
                  </div>
                </div>
                {/* <!--end card-body--> */}
              </div>
              {/* <!--end card--> */}
            </div>
            {/* <!--end col--> */}
          </div>
          {/* // <!--end row--> */}
        </div>
        {/* <div className="">
        <p>Ini dasbiard</p>
      </div> */}
      </div>
    </>
  );
}

export default Dashboard;
