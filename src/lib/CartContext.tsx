'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface CartItem {
    id: string;
    name: string;
    price: number;
    imageUrl: string | null;
    quantity: number;
    selectedSize?: string;
    selectedTopping?: string;
    sizePrice?: number;
    toppingPrice?: number;
}

interface CartContextType {
    items: CartItem[];
    addToCart: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void;
    removeFromCart: (cartKey: string) => void;
    updateQuantity: (cartKey: string, quantity: number) => void;
    clearCart: () => void;
    getCartTotal: () => number;
    getItemCount: () => number;
    isInCart: (id: string) => boolean;
}

// Generate a unique cart key based on product id + size + topping
function getCartKey(item: { id: string; selectedSize?: string; selectedTopping?: string }) {
    return `${item.id}|${item.selectedSize || ''}|${item.selectedTopping || ''}`;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'sarina-cart';

export function CartProvider({ children }: { children: ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isHydrated, setIsHydrated] = useState(false);

    useEffect(() => {
        try {
            const stored = localStorage.getItem(CART_STORAGE_KEY);
            if (stored) {
                setItems(JSON.parse(stored));
            }
        } catch (error) {
            console.error('Failed to load cart from localStorage:', error);
        }
        setIsHydrated(true);
    }, []);

    useEffect(() => {
        if (isHydrated) {
            try {
                localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
            } catch (error) {
                console.error('Failed to save cart to localStorage:', error);
            }
        }
    }, [items, isHydrated]);

    const addToCart = (item: Omit<CartItem, 'quantity'>, quantity = 1) => {
        setItems(prevItems => {
            const key = getCartKey(item);
            const existingItem = prevItems.find(i => getCartKey(i) === key);
            if (existingItem) {
                return prevItems.map(i =>
                    getCartKey(i) === key
                        ? { ...i, quantity: i.quantity + quantity }
                        : i
                );
            }
            return [...prevItems, { ...item, quantity }];
        });
    };

    const removeFromCart = (cartKey: string) => {
        setItems(prevItems => prevItems.filter(item => getCartKey(item) !== cartKey));
    };

    const updateQuantity = (cartKey: string, quantity: number) => {
        if (quantity <= 0) {
            removeFromCart(cartKey);
            return;
        }
        setItems(prevItems =>
            prevItems.map(item =>
                getCartKey(item) === cartKey ? { ...item, quantity } : item
            )
        );
    };

    const clearCart = () => {
        setItems([]);
    };

    const getCartTotal = () => {
        return items.reduce((total, item) => {
            const unitPrice = item.price + (item.sizePrice || 0) + (item.toppingPrice || 0);
            return total + unitPrice * item.quantity;
        }, 0);
    };

    const getItemCount = () => {
        return items.reduce((count, item) => count + item.quantity, 0);
    };

    const isInCart = (id: string) => {
        return items.some(item => item.id === id);
    };

    return (
        <CartContext.Provider
            value={{
                items,
                addToCart,
                removeFromCart,
                updateQuantity,
                clearCart,
                getCartTotal,
                getItemCount,
                isInCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error('useCart must be used within a CartProvider');
    }
    return context;
}
