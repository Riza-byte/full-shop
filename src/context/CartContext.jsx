import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('myCart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [openAlert, setOpenAlert] = useState(false);

    useEffect(() => {
        localStorage.setItem('myCart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product) => {
        setCart((prevCart) => {
            const isExist = prevCart.find(item => item.id === product.id);
            if (isExist) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        setOpenAlert(true);
    };

    // --- YANGI FUNKSIYALAR: Mobil qurilmalar uchun juda muhim ---

    // 1. Sonini bittaga kamaytirish
    const decreaseQuantity = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id 
                    ? { ...item, quantity: item.quantity > 1 ? item.quantity - 1 : 1 } 
                    : item
            )
        );
    };

    // 2. Sonini bittaga oshirish (Savat ichida)
    const increaseQuantity = (id) => {
        setCart((prevCart) =>
            prevCart.map((item) =>
                item.id === id ? { ...item, quantity: item.quantity + 1 } : item
            )
        );
    };

    const removeFromCart = (id) => {
        setCart(cart.filter(item => item.id !== id));
    };

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    const handleCloseAlert = () => setOpenAlert(false);

    return (
        <CartContext.Provider value={{ 
            cart, 
            addToCart, 
            decreaseQuantity, // Qo'shildi
            increaseQuantity, // Qo'shildi
            removeFromCart, 
            totalPrice, 
            totalItems, 
            openAlert, 
            handleCloseAlert 
        }}>
            {children}
        </CartContext.Provider>
    );
};
