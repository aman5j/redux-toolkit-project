import { ShoppingCart, Star } from "lucide-react";
import "./ProductCard.css";
import { useSelector, useDispatch } from 'react-redux'
import { AddInCart, RemoveInCart } from "../redux/cartSlice";
import Swal from 'sweetalert2'
import { store } from "../redux/store";

export default function ProductCard({ product }) {
    let { id, title, price, image, category, rating, } = product
    const dispatch = useDispatch();
    const cartStore = useSelector((store) =>{
      return store.cartStore.cart;
    })
    const alreadyExistedProduct = cartStore.find((item) => item.id === id)
    // console.log(alreadyExistedProduct)

    const addincartfunction = () => {
        let object = {
            id,
            title,
            price,
            image,
            category,
            rating,
            qty: 1,
        }
        dispatch(AddInCart(object))
        // alert("ok")
        // Swal.fire("Items Added in Cart Successfully!");
        Swal.fire({
            title: "Saved In Cart Successfully!",
            icon: "success",
            draggable: true,
            width: "20rem",
            });
        
    }

    const removeincartfunction = () => {
      // alert("hi")
      Swal.fire({
        title: "Do you want to remove item from cart?",
        showDenyButton: true,
        showCancelButton: true,
        confirmButtonText: "Remove",
        denyButtonText: `Don't Remove`
      }).then((result) => {
        /* Read more about isConfirmed, isDenied below */
        if (result.isConfirmed) {
          dispatch(RemoveInCart(id))
        Swal.fire("Removed!", "", "success");
      } 
      else if (result.isDenied) Swal.fire("Changes are not done", "", "info");
      });
    }


  return (<>
    <div className="product-card">

      {/* Product Image */}
      <div className="product-image-box">
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />
      </div>


      {/* Product Details */}
      <div className="product-details">


        <p className="product-category">
          {product.category}
        </p>


        <h2 className="product-title">
          {product.title}
        </h2>



        {/* Rating */}
        <div className="rating-box">

          <div className="rating">
            <Star size={15} fill="white"/>
            <span>
              {product.rating.rate}
            </span>
          </div>


          <span className="reviews">
            ({product.rating.count} reviews)
          </span>

        </div>



        {/* Price Button */}
        <div className="product-footer">


          <p className="price">
            ${product.price}
          </p>


          {alreadyExistedProduct ? 
            <button className="cart-btn" style={{background: "red"}} onClick={removeincartfunction}>
            <ShoppingCart size={18}/>
              Remove
            </button>
          :
            <button className="cart-btn"  onClick={addincartfunction}>
            <ShoppingCart size={18}/>
              Add
            </button>
          }
          


        </div>


      </div>

    </div>
    </>
  );
}