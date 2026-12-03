function FeatureCard({i,h,p}){

  return(

    <div className='card'>


      <img src={i} alt="" />
      <h3>{h}</h3>
      <p>{p}</p>
    </div>
  );
}



export default FeatureCard