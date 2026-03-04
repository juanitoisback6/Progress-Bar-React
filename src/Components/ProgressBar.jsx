



export default function ProgressBar (props){


          return (

< >
<section>
  <h1>Progress Bar</h1>
  <div style={{ width: "100vh", backgroundColor: "#e0e0e0", borderRadius: "10px" }}>
    <div
      style={{
        width: `${props.progress}%`,
        backgroundColor: "#007bff",
        height: "24px",
        borderRadius: "10px",
      }}
    ></div>
  </div>
  <p>{props.progress}% Complete</p>
  </section>
</>


          )
          

}