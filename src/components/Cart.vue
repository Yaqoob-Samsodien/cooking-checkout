<script>
import cart from './cart';

export default {
    name: 'Cart',
    data() {
        return {
            taxRate: 0.15 
        };
    },
    computed: {
        cartItems() {
            return cart.state.items;
        },
        subtotal() {
            return this.cartItems.reduce((sum, item) => {
                const price = this.extractPrice(item.price);
                return sum + (price * item.quantity);
            }, 0);
        },
        tax() {
            return this.subtotal * this.taxRate;
        },
        total() {
            return this.subtotal + this.tax;
        }
    },
    methods: {
        extractPrice(priceString) {
            const match = priceString.match(/[\d.]+/);
            return match ? parseFloat(match[0]) : 0;
        },
        updateQuantity(id, event) {
            const quantity = parseInt(event.target.value);
            cart.updateQuantity(id, quantity);
        },
        removeItem(id) {
            cart.removeItem(id);
        },
        clearCart() {
            if (confirm('Are you sure you want to clear the cart?')) {
                cart.clearCart();
            }
        }
    }
};
</script>

<template>
    <div class="cart-panel">
        <div class="cart-header">
            <h2>Your Cart</h2>
            <button v-if="cartItems.length > 0" @click="clearCart" class="clear-btn">Clear All</button>
        </div>
        
        <div v-if="cartItems.length === 0" class="empty-cart">
            <p>Your cart is empty</p>
            <p class="empty-hint">Add some courses to get started!</p>
        </div>
        
        <div v-else class="cart-content">
            <div class="cart-items">
                <div v-for="item in cartItems" :key="item.id" class="cart-item">
                    <div class="item-image">
                        <img :src="item.img" :alt="item.title">
                    </div>
                    <div class="item-details">
                        <h3 class="item-title">{{ item.title }}</h3>
                        <p class="item-chef">by {{ item.chef }}</p>
                        <p class="item-price">{{ item.price }}</p>
                        
                        <div class="item-actions">
                            <div class="quantity-control">
                                <label>Qty:</label>
                                <input 
                                    type="number" 
                                    :value="item.quantity" 
                                    @input="updateQuantity(item.id, $event)"
                                    min="1"
                                    max="10"
                                    class="quantity-input"
                                >
                            </div>
                            <button @click="removeItem(item.id)" class="remove-btn">Remove</button>
                        </div>
                        
                        <div class="item-total">
                            Subtotal: R {{ (extractPrice(item.price) * item.quantity).toFixed(2) }}
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="cart-summary">
                <div class="summary-row">
                    <span>Subtotal:</span>
                    <span>R {{ subtotal.toFixed(2) }}</span>
                </div>
                <div class="summary-row">
                    <span>Tax (15%):</span>
                    <span>R {{ tax.toFixed(2) }}</span>
                </div>
                <div class="summary-row total-row">
                    <span>Total:</span>
                    <span>R {{ total.toFixed(2) }}</span>
                </div>
                <button class="checkout-btn">Proceed to Checkout</button>
            </div>
        </div>
    </div>
</template>

<style scoped>
.cart-panel {
    background: rgb(20, 20, 20);
    border-radius: 10px;
    padding: 20px;
    height: fit-content;
    position: sticky;
    top: 140px;
}

.cart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 20px;
    border-bottom: 2px solid rgba(168, 0, 0, 0.5);
    padding-bottom: 10px;
}

.cart-header h2 {
    color: #cfc3c3;
    margin: 0;
    font-size: 1.5rem;
}

.clear-btn {
    background: rgba(168, 0, 0, 0.3);
    color: #cfc3c3;
    border: 1px solid rgba(168, 0, 0, 0.5);
    padding: 6px 12px;
    border-radius: 5px;
    cursor: pointer;
    font-size: 0.9rem;
    transition: all 0.3s;
}

.clear-btn:hover {
    background: rgba(168, 0, 0, 0.5);
}

.empty-cart {
    text-align: center;
    padding: 40px 20px;
    color: #cfc3c3;
}

.empty-cart p {
    margin: 10px 0;
}

.empty-hint {
    font-size: 0.9rem;
    opacity: 0.7;
}

.cart-content {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.cart-items {
    display: flex;
    flex-direction: column;
    gap: 15px;
    max-height: 400px;
    overflow-y: auto;
    padding-right: 5px;
}

.cart-items::-webkit-scrollbar {
    width: 6px;
}

.cart-items::-webkit-scrollbar-track {
    background: rgba(0, 0, 0, 0.3);
    border-radius: 3px;
}

.cart-items::-webkit-scrollbar-thumb {
    background: rgba(168, 0, 0, 0.5);
    border-radius: 3px;
}

.cart-item {
    display: flex;
    gap: 12px;
    background: rgba(71, 0, 0, 0.3);
    padding: 12px;
    border-radius: 8px;
    border: 1px solid rgba(168, 0, 0, 0.3);
}

.item-image {
    width: 80px;
    height: 80px;
    flex-shrink: 0;
}

.item-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    border-radius: 5px;
}

.item-details {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.item-title {
    color: #cfc3c3;
    font-size: 1rem;
    margin: 0;
    font-weight: 600;
}

.item-chef {
    color: #cfc3c3;
    font-size: 0.85rem;
    margin: 0;
    opacity: 0.8;
}

.item-price {
    color: #cfc3c3;
    font-size: 0.9rem;
    margin: 0;
    font-weight: 500;
}

.item-actions {
    display: flex;
    align-items: center;
    gap: 15px;
    margin-top: 5px;
}

.quantity-control {
    display: flex;
    align-items: center;
    gap: 8px;
}

.quantity-control label {
    color: #cfc3c3;
    font-size: 0.85rem;
}

.quantity-input {
    width: 60px;
    padding: 4px 8px;
    background: rgba(0, 0, 0, 0.4);
    border: 1px solid rgba(168, 0, 0, 0.5);
    border-radius: 4px;
    color: #cfc3c3;
    font-size: 0.9rem;
}

.quantity-input:focus {
    outline: none;
    border-color: rgba(168, 0, 0, 0.8);
}

.remove-btn {
    background: rgba(168, 0, 0, 0.4);
    color: #cfc3c3;
    border: 1px solid rgba(168, 0, 0, 0.6);
    padding: 4px 12px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.85rem;
    transition: all 0.3s;
}

.remove-btn:hover {
    background: rgba(168, 0, 0, 0.6);
}

.item-total {
    color: #cfc3c3;
    font-size: 0.9rem;
    font-weight: 600;
    margin-top: 5px;
}

.cart-summary {
    background: rgba(71, 0, 0, 0.4);
    padding: 15px;
    border-radius: 8px;
    border: 1px solid rgba(168, 0, 0, 0.4);
}

.summary-row {
    display: flex;
    justify-content: space-between;
    color: #cfc3c3;
    padding: 8px 0;
    font-size: 0.95rem;
}

.total-row {
    border-top: 2px solid rgba(168, 0, 0, 0.5);
    margin-top: 5px;
    padding-top: 12px;
    font-size: 1.1rem;
    font-weight: bold;
}

.checkout-btn {
    width: 100%;
    background: rgba(168, 0, 0, 0.6);
    color: #cfc3c3;
    border: 1px solid rgba(168, 0, 0, 0.8);
    padding: 12px;
    border-radius: 6px;
    cursor: pointer;
    font-size: 1rem;
    font-weight: 600;
    margin-top: 15px;
    transition: all 0.3s;
}

.checkout-btn:hover {
    background: rgba(168, 0, 0, 0.8);
}

@media (max-width: 768px) {
    .cart-panel {
        position: static;
        margin-top: 20px;
    }
    
    .cart-item {
        flex-direction: column;
    }
    
    .item-image {
        width: 100%;
        height: 150px;
    }
}
</style>
