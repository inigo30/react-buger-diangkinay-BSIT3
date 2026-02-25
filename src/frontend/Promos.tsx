import React from 'react'

const Promos = () => {
  return (
        <section className="promos">
      <div className="container">
        <div className="promos__wrapper">
          <div className="offer" id="offer-1">
            <div className="text">
              <h2>SPECIAL OFFER</h2>
              <h1>BUY 2 GET 3</h1>
              <p>Use Our Special Offer Quicker!</p>
            </div>
          </div>

          <div className="offer" id="offer-2">
            <div className="text">
              <img src="./img/happy.png" alt="" />
              <div className="inner__text">
                <h2>HOURS</h2>
                <h3>Mon - Fri 1 P.M. - 3 P.M.</h3>
              </div>
            </div>
          </div>

          <div className="offer" id="offer-2">
            <div className="text">
              <img src="./img/15-off.png" alt="" />
              <h2>FIRST ORDER</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Promos
