import React from "react";

const Menu = () => {
  return (
    <section className="menu">
      <div className="container">
        <div className="menu__wrapper">
          <div className="menu__tabs">
            <ul>
              <li id="tab-1" className="tab__nav__link active">
                <img src="./img/sub-burger.png" alt="" />
                <span>BURGERS</span>
              </li>
              <li id="tab-2" className="tab__nav__link">
                <img src="./img/sub-pasta.png" alt="" />
                <span>PASTA</span>
              </li>
              <li id="tab-3" className="tab__nav__link">
                <img src="./img/sub-drinks.png" alt="" />
                <span>DRINKS</span>
              </li>
            </ul>
          </div>

          <div className="menu__content">
            <div id="tab-1-content" className="menu__content__item active">
              <div className="menu__item burger" id="burger-1">
                <a href="javascript:void(0)" className="img-food">
                  <img src="./img/Bbq-burger_01-300x300.png" alt="" />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>BBQ Burger</h4>
                  </a>

                  <h3>$4.00 - $5.00</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-wrench"></i>SELECT OPTIONS
                  </a>
                </div>
              </div>

              <div className="menu__item burger" id="burger-2">
                <a href="javascript:void(0)" className="img-food">
                  <img src="./img/Turkey-Burgers_01-300x300.webp" alt="" />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>Turkey Burgers</h4>
                  </a>

                  <h3>$3.00 - $3.99</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-wrench"></i>SELECT OPTIONS
                  </a>
                </div>
              </div>

              <div className="menu__item burger" id="burger-3">
                <a href="javascript:void(0)" className="img-food">
                  <img
                    src="./img/The-Texas-Squealer-Burger_01-300x300.png"
                    alt=""
                  />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>The Texas Squealer Burger</h4>
                  </a>

                  <h3>$3.88</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-cart-shopping"></i>ADD TO CART
                  </a>
                </div>
              </div>
            </div>

            <div id="tab-2-content" className="menu__content__item">
              <div className="menu__item pasta" id="pasta-1">
                <a href="javascript:void(0)" className="img-food">
                  <img src="./img/pasta2_01-300x300.webp" alt="" />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>Pasta Neo</h4>
                  </a>

                  <h3>$15.00</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-cart-shopping"></i>ADD TO CART
                  </a>
                </div>
              </div>

              <div className="menu__item pasta" id="pasta-2">
                <a href="javascript:void(0)" className="img-food">
                  <img src="./img/pasta4_01-300x300.png" alt="" />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>Pasta Italy</h4>
                  </a>

                  <h3>$12.00</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-cart-shopping"></i>ADD TO CART
                  </a>
                </div>
              </div>
            </div>

            <div id="tab-3-content" className="menu__content__item">
              <div className="menu__item drink" id="drink-1">
                <a href="javascript:void(0)" className="img-food">
                  <img src="./img/Orange-juice-300x300.webp" alt="" />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>Orange Juice</h4>
                  </a>

                  <h3>$1.88</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-cart-shopping"></i>ADD TO CART
                  </a>
                </div>
              </div>

              <div className="menu__item drink" id="drink-2">
                <a href="javascript:void(0)" className="img-food">
                  <img src="./img/cola_01-300x300.webp" alt="" />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>Cola</h4>
                  </a>

                  <h3>$1.33</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-cart-shopping"></i>ADD TO CART
                  </a>
                </div>
              </div>

              <div className="menu__item drink" id="drink-3">
                <a href="javascript:void(0)" className="img-food">
                  <img src="./img/banana-juice_01-300x300.webp" alt="" />
                </a>
                <div className="menu__item__text">
                  <a href="javascript:void(0)" className="name-food">
                    <h4>Banana Juice</h4>
                  </a>

                  <h3>$1.50</h3>
                  <p>
                    Pork, jowl salami andouille porchetta shankle chuck brisket
                    ham hock...
                  </p>
                  <a href="" className="btn bg--primary add-to-cart menu">
                    <i className="fa-solid fa-cart-shopping"></i>ADD TO CART
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Menu;
