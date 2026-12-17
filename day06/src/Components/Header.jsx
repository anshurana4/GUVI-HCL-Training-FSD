
const Header = (props) => {
  return (
    <div>
      <h1>Product List</h1>
      <hr />
      {props.productdata.map((product, index) => (
        <div key={index}>

          <h2>{product.pname}</h2>

          <p>Price: ₹{product.price}</p>

          <p>Sold By: {product.soldby}</p>


          <p>{product.instock ? (<button>Add to Cart</button>) : (<p>Out of Stock</p>)}</p>
          <hr />
        </div>
      ))}

    </div>
  );
};

export default Header;
