function Hero({title,description,buttonText,image}){

  return(

    <section className='hero'>
    <div className='content'>

      <h2>{title}</h2>

      <p>{description}</p>

      <button>{buttonText}</button>

      <div className='image'>
        <img src={image} alt="" />
      </div>
      
    </div>
    </section>
  )
}

export default Hero
