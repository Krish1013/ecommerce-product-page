import { Component } from "react";
import Navbar from "./components/Navbar";
import Product from "./components/Product";

import product1 from "./images/image-product-1.jpg";

class App extends Component {
  state = {
    mainImage: product1,
    quantity: 0,
    cartCount: 0,
    showCart: false,
  };

  changeImage = (image) => {
    this.setState({ mainImage: image });
  };

  onClickPlus = () => {
    this.setState((prev) => ({
      quantity: prev.quantity + 1,
    }));
  };

  onClickMinus = () => {
    this.setState((prev) => ({
      quantity: prev.quantity > 0 ? prev.quantity - 1 : 0,
    }));
  };

  onClickAddToCart = () => {
    this.setState((prev) => ({
      cartCount: prev.cartCount + prev.quantity,
      quantity: 0,
    }));
  };

  // Toggle cart dropdown
  toggleCart = () => {
    this.setState((prev) => ({
      showCart: !prev.showCart,
    }));
  };

  // Delete cart items
  deleteCart = () => {
    this.setState({
      cartCount: 0,
    });
  };

  render() {
    const { mainImage, quantity, cartCount, showCart } = this.state;

    return (
      <>
        <Navbar
          cartCount={cartCount}
          showCart={showCart}
          toggleCart={this.toggleCart}
          deleteCart={this.deleteCart}
        />
        <Product
          mainImage={mainImage}
          changeImage={this.changeImage}
          quantity={quantity}
          onClickPlus={this.onClickPlus}
          onClickMinus={this.onClickMinus}
          onClickAddToCart={this.onClickAddToCart}
        />
      </>
    );
  }
}

export default App;
