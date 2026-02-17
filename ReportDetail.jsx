import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./report.css";

function ReportDetail(){

  const { id } = useParams();
  const [report,setReport]=useState(null);

  useEffect(()=>{
    fetchReport();
  },[]);

  const fetchReport = async ()=>{
    const res = await fetch("http://localhost:5000/api/reports/"+id,{
      headers:{
        Authorization:"Bearer "+localStorage.getItem("token")
      }
    });

    const data = await res.json();
    setReport(data);
  }

  if(!report) return <div className="loader">Loading report...</div>;

  return(
    <div className="report-page">

      <div className="report-card">

        <div className="report-header">
          <h2>{report.company} — {report.quarter}</h2>

          <span className={`badge ${report.result.sentiment}`}>
            {report.result.sentiment}
          </span>
        </div>

        <Section title="Positives" data={report.result.positives}/>
        <Section title="Concerns" data={report.result.concerns}/>
        <Section title="Guidance" data={report.result.guidance}/>
        <Section title="Risks" data={report.result.risks}/>

      </div>

    </div>
  )
}

function Section({title,data}){
  return(
    <div className="section">
      <h4>{title}</h4>
      <ul>
        {data.map((item,i)=>(
          <li key={i}>{item}</li>
        ))}
      </ul>
    </div>
  )
}

export default ReportDetail;