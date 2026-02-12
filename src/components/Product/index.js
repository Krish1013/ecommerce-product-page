import "./index.css";

import product1 from "../../images/image-product-1.jpg";
import product2 from "../../images/image-product-2.jpg";
import product3 from "../../images/image-product-3.jpg";
import product4 from "../../images/image-product-4.jpg";

import thumb1 from "../../images/image-product-1-thumbnail.jpg";
import thumb2 from "../../images/image-product-2-thumbnail.jpg";
import thumb3 from "../../images/image-product-3-thumbnail.jpg";
import thumb4 from "../../images/image-product-4-thumbnail.jpg";

import cartIcon from "../../images/icon-cart.svg";

const Product = ({
  mainImage,
  changeImage,
  quantity,
  onClickPlus,
  onClickMinus,
  onClickAddToCart,
}) => {
  return (
    <div className="product-container">
      <div className="product-left">
        <img src={mainImage} alt="product" className="main-image" />

        <div className="thumbnails">
          <img src={thumb1} alt="thumb1" onClick={() => changeImage(product1)} />
          <img src={thumb2} alt="thumb2" onClick={() => changeImage(product2)} />
          <img src={thumb3} alt="thumb3" onClick={() => changeImage(product3)} />
          <img src={thumb4} alt="thumb4" onClick={() => changeImage(product4)} />
        </div>
      </div>

      <div className="product-right">
        <p className="company">SNEAKER COMPANY</p>
        <h1 className="title">Fall Limited Edition Sneakers</h1>
        <p className="description">
          These low-profile sneakers are your perfect casual wear companion.
          Featuring a durable rubber outer sole.
        </p>

        <div className="price-container">
          <div className="price-row">
            <h2>$125.00</h2>
            <span className="discount">50%</span>
          </div>
          <p className="old-price">$250.00</p>
        </div>

        <div className="cart-section">
          <div className="quantity">
            <button onClick={onClickMinus}>-</button>
            <span>{quantity}</span>
            <button onClick={onClickPlus}>+</button>
          </div>

          <button className="add-to-cart" onClick={onClickAddToCart}>
            <img src={cartIcon} alt="cart" />
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;
