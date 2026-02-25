import React from "react";

const Header = () => {
  return (
    <header className="header" id="header">
      <div className="container">
        <div className="header__wrapper">
          <div className="branding">
            <h3>123456789</h3>
            <img src="./img/logo-df.svg" alt="" />
            <h3>kamote</h3>
          </div>
          <div className="burgir">
            <span></span>
            <span></span>
            <span></span>
          </div>

          <div className="header__nav">
            <ul>
              <li>
                <a href="./menu.html">MENU</a>
              </li>
              <li>
                <a href="javascript:show__menu();" className="home__menu__btn">
                  HOME
                  <div className="arrows">
                    <i className="fa-solid fa-angle-up arrow-up"></i>
                    <i className="fa-solid fa-angle-down arrow-down"></i>
                  </div>
                </a>

                <section className="home__menu">
                  <div className="container home__menu__wrapper">
                    <div className="items">
                      <img src="./img/Frame-1.png" alt="" />
                      <img src="./img/Frame-2.png" alt="" />
                      <img src="./img/Frame-3.png" alt="" />
                      <img src="./img/Frame-4.png" alt="" />
                      <img src="./img/Frame-5.png" alt="" />
                      <img src="./img/Frame-6.png" alt="" />
                    </div>

                    <div className="pop__promos">
                      <div className="pop__promos__item">
                        <div className="promo__text">
                          <h3>SPECIAL OFFER</h3>
                          <h1>BUY 2 GET 3</h1>
                        </div>
                        <img src="./img/coffee.png" alt="" />
                        <div className="btn__container">
                          <a href="javascript:void(0)" className="btn bg--primary">
                            ORDER NOW
                          </a>
                        </div>
                      </div>

                      <div className="pop__promos__item">
                        <div className="promo__text">
                          <h1>GET 25% OFF</h1>
                          <h3>ON YOUR ORDER</h3>
                        </div>
                        <div className="btn__container">
                          <a href="javascript:void(0)" className="btn bg--primary">
                            ORDER NOW
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </li>
              <li>
                <a href="javascript:void(0);">ABOUT</a>
              </li>
              <li>
                <a href="javascript:void(0);">SERVICES</a>
              </li>
              <li>
                <a href="javascript:void(0);">UPDATES</a>
              </li>
              <li>
                <a href="javascript:void(0);">CONTACTS</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
