import { useState } from "react";
import "./analyze.css";

function Analyze(){

  const [company,setCompany]=useState("");
  const [quarter,setQuarter]=useState("");
  const [transcript,setTranscript]=useState("");
  const [loading,setLoading]=useState(false);

  const handleSubmit = async () => {

    if(!company || !quarter || !transcript){
      return alert("Please fill all fields");
    }

    try{
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/analyze",{
        method:"POST",
        headers:{
          "Content-Type":"application/json",
          Authorization:"Bearer "+localStorage.getItem("token")
        },
        body:JSON.stringify({company,quarter,transcript})
      });

      const data = await res.json();

      setLoading(false);

      console.log(data);
      window.location="/report";

    }catch(err){
      setLoading(false);
      alert("Error analyzing");
    }
  };

  return(
    <div className="page">

      <div className="card">

        <h2>New Analysis</h2>
        <p className="subtitle">Upload transcript to generate AI report</p>

        <label>Company Name</label>
        <input
          className="input"
          placeholder="Apple, Tesla..."
          onChange={e=>setCompany(e.target.value)}
        />

        <label>Quarter</label>
        <input
          className="input"
          placeholder="Q1 2025"
          onChange={e=>setQuarter(e.target.value)}
        />

        <label>Transcript</label>
        <textarea
          className="textarea"
          placeholder="Paste transcript..."
          onChange={e=>setTranscript(e.target.value)}
        />

        <button
          className="btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Analyzing..." : "Analyze Transcript"}
        </button>

      </div>

    </div>
  )
}

export default Analyze;


