import React from 'react'

const MenuSummary = () => {
  return (
        <section className="menu__summary">
      <div className="container">
        <div className="menu__summary__wrapper">

          <div className="menu__summary__card">
            <img src="./img/burger.png" alt="" />
            <div className="card__text">
              <div className="price">
                <h3>From</h3>
                <h1>17</h1>
                <h3 className="yellow">$</h3>
              </div>
              <div className="food-name">
                <h2>BEEF CLASSIC</h2>
                <h1>BURGERS</h1>
              </div>
              <p>
                Try this delicious burger containing of two fried parts of a
                whole-grain bun, a juicy piece of beef, cheese and lettuce.
              </p>
              <a href="javascript:void(0)" className="btn bg--primary menu">+</a>
            </div>
          </div>

          <div className="menu__summary__card">
            <img src="./img/pasta.png" alt="" />
            <div className="card__text">
              <div className="price">
                <h3>From</h3>
                <h1>12</h1>
                <h3 className="yellow">$</h3>
              </div>
              <div className="food-name">
                <h2>THE BEST PASTA</h2>
              </div>
              <p>
                Our pasta with seafood is mixed perfectly with a glass of white
                wine.
              </p>
              <a href="javascript:void(0)" className="btn bg--primary menu">+</a>
            </div>
          </div>

          <div className="menu__summary__card">
            <img src="./img/soup1_01-300x300.webp" alt="" />
            <div className="card__text">
              <div className="price">
                <h3>From</h3>
                <h1>13.50</h1>
                <h3 className="yellow">$</h3>
              </div>
              <div className="food-name">
                <h2>SEASON SOUP</h2>
              </div>
              <p>
                We offer you a special dish – our season soup containing season
                vegetables.
              </p>
              <a href="javascript:void(0)" className="btn bg--primary menu">+</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default MenuSummary
