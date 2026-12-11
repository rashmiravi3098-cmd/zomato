import React,{useState} from 'react'

const Shoppingcart = () => {
    const [products] = useState([
        { id:1,name:"Laptop",price:50000 },
        { id:2,name:"Mobile",price:20000 },
        { id:3,name:"Headphones",price:2000 },
        { id:4,name:"Keyboard",price:1500 },
        { id:5,name:"Mouse",price:800 }
    ])

    const [cart,setCart] = useState([]);

    const addToCart = (product) => {

        const existingProduct = cart.find(
            (item) => item.id === product.id
        )

        if (existingProduct) {

            setCart(cart.map((item) =>
                    item.id === product.id
                        ? { ...item,quantity:item.quantity + 1 }:item
                )
            )

        } else {

            setCart([...cart,{...product,quantity:1 }
            ])
        }
    }
    const increaseQuantity = (id) => {

        setCart(
            cart.map((item) =>
                item.id === id
                    ? { ...item,quantity:item.quantity + 1 }:item
            )
        )
    }
    const decreaseQuantity = (id) => {

        setCart(
            cart.map((item) =>
                item.id === id
                    ? { ...item,quantity:item.quantity - 1 }:item
            ).filter((item) => item.quantity > 0)
        )
    }
    const removeProduct = (id) => {

        setCart(cart.filter((item) => item.id !== id)
        )
    }
    const totalAmount = cart.reduce(
        (total,item) => total + item.price * item.quantity,0
    )
    const totalQuantity = cart.reduce(
        (total,item) => total + item.quantity,0
    )

  return (
    <div style={{padding:"20px" }}>

            <h2>Shopping Cart</h2>

            <h3>Available Products</h3>

            {products.map((item) => (

                <div key={item.id}>

                    <h4>{item.name}</h4>

                    <p>Price:₹{item.price}</p>

                    <button onClick={() => addToCart(item)}>Add to Cart</button>

                    <hr/>

                </div>

            ))}

            <h3>My Cart</h3>

            <p>Total Products:{totalQuantity}</p>

            {cart.length > 0 ? (

                <table border="1" cellPadding="10">

                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Quantity</th>
                            <th>Subtotal</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>

                        {cart.map((item) => (

                            <tr key={item.id}>

                                <td>{item.name}</td>

                                <td>₹{item.price}</td>

                                <td>{item.quantity}</td>

                                <td>₹{item.price * item.quantity}</td>

                                <td>
                                    <button
                                        onClick={() => increaseQuantity(item.id)}>+</button>

                                    {" "}

                                    <button
                                        onClick={() => decreaseQuantity(item.id)}>-</button>

                                    {" "}

                                    <button
                                        onClick={() => removeProduct(item.id)}>Remove</button>
                                </td>
                            </tr>
                        ))}

                    </tbody>

                </table>

            ) : (

                <p>Your cart is empty!</p>

            )}

            <h3>Total Amount:₹{totalAmount}</h3>
    </div>
  )
}

export default Shoppingcart