import { useEffect, useState } from "react";
import "./dashboard.css";

function Dashboard(){

  const [reports,setReports]=useState([]);

  useEffect(()=>{
    fetchReports();
  },[]);

  const fetchReports = async ()=>{
    try{
      const res = await fetch("http://localhost:5000/api/reports",{
        headers:{
          Authorization:"Bearer " + localStorage.getItem("token")
        }
      });

      const data = await res.json();
      setReports(data);

    }catch{
      alert("Error loading reports");
    }
  };

  return(
    <div className="dashboard-page">

      {/* Header */}
      <div className="dashboard-header">
        <h2>Dashboard</h2>

        <button
          className="logout-btn"
          onClick={()=>{
            localStorage.removeItem("token");
            window.location="/";
          }}
        >
          Logout
        </button>
      </div>

      {/* New Analysis Button */}
      <button
        className="primary-btn"
        onClick={()=>window.location="/analyze"}
      >
        + New Analysis
      </button>

      {/* Reports */}
      <h3 className="section-title">Previous Reports</h3>

      {reports.length === 0 && <p className="empty">No reports found</p>}

      <div className="reports-grid">
        {reports.map((report)=>(
          <div
            key={report._id}
            className="report-card"
            onClick={()=>window.location="/report/" + report._id}
          >
            <h4>{report.company}</h4>
            <p>{report.quarter}</p>
          </div>
        ))}
      </div>

    </div>
  )
}

export default Dashboard;