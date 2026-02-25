import React from 'react'

const Banner = () => {
  return (
        <section className="banner" id="banner">
      <div className="container">
        <div className="banner__wrapper">
          <img src="./img/banner-food.svg" alt="" />
          <div className="banner__text">
            <h2>DELIVERY</h2>
            <p>
              We’re proud to have our burger’s history being as long as 25
              years!
            </p>
            <a href="javascript:void(0);" className="btn bg--primary">ORDER NOW</a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Banner
