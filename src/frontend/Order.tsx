import React from 'react'

const Order = () => {
  return (
        <section className="order">
      <div className="container">
        <div className="order__wrapper">
          <div className="order__step__card">
            <img src="./img/choose1.png" alt="" className="choose__img" />
            <div className="info">
              <div className="title__tab">
                <img src="./img/fav4.svg" alt="" />
                <h2>CHOOSE</h2>
              </div>
              <p>
                Select food, which you want now the most and don’t forget about
                drinks
              </p>
            </div>
          </div>

          <div className="order__step__card">
            <img src="./img/choose2.png" alt="" className="choose__img" />
            <div className="info">
              <div className="title__tab">
                <img src="./img/fav5.svg" alt="" />
                <h2>MAKE AN ORDER</h2>
              </div>
              <p>
                Contact us and provide our agent with correct information about
                your order
              </p>
            </div>
          </div>

          <div className="order__step__card">
            <img src="./img/choose3.webp" alt="" className="choose__img" />
            <div className="info">
              <div className="title__tab">
                <img src="./img/fav6.svg" alt="" />
                <h2>RECEIVE</h2>
              </div>
              <p>Get your order as quickly as possible and enjoy your meal</p>
            </div>
          </div>

          <img src="./img/choose-vector2.png" alt="" className="curly-line" />
          <img src="./img/choose-vector.png" alt="" className="curly-line" />
        </div>
      </div>
    </section>
  )
}

export default Order
