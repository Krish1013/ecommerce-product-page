import "./index.css";
import cartIcon from "../../images/icon-cart.svg";
import avatar from "../../images/image-avatar.png";
import deleteIcon from "../../images/icon-delete.svg";
import productThumb from "../../images/image-product-1-thumbnail.jpg";

const Navbar = ({ cartCount, showCart, toggleCart, deleteCart }) => {
  const price = 125;
  const total = price * cartCount;

  return (
    <nav className="navbar">
      <div className="nav-left">
        <h1 className="logo">sneakers</h1>
        <div className="nav-flex">
          <p>Collections</p>
          <p>Men</p>
          <p>Women</p>
          <p>About</p>
          <p>Contact</p>
        </div>
      </div>

      <div className="nav-right">
        <div className="cart-container">
          <img
            src={cartIcon}
            alt="cart"
            className="cart-icon"
            onClick={toggleCart}
          />

          {cartCount > 0 && (
            <span className="cart-count">{cartCount}</span>
          )}

          {showCart && (
            <div className="cart-dropdown">
              <h3>Cart</h3>
              <hr />

              {cartCount === 0 ? (
                <p className="empty">Your cart is empty</p>
              ) : (
                <>
                  <div className="cart-item">
                    <img
                      src={productThumb}
                      alt="product"
                      className="cart-thumb"
                    />

                    <div>
                      <p>Fall Limited Edition Sneakers</p>
                      <p>
                        $125.00 x {cartCount}{" "}
                        <strong>${total}.00</strong>
                      </p>
                    </div>

                    <img
                      src={deleteIcon}
                      alt="delete"
                      className="delete-icon"
                      onClick={deleteCart}
                    />
                  </div>

                  <button className="checkout-btn">
                    Checkout
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        <img src={avatar} alt="avatar" className="avatar" />
      </div>
    </nav>
  );
};

export default Navbar;
