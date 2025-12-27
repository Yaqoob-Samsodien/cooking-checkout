import { reactive, readonly } from 'vue';

const state = reactive({
    items: []
});


const loadCart = () => {
    try {
        const savedCart = localStorage.getItem('cookingCart');
        if (savedCart) {
            const parsed = JSON.parse(savedCart);
            state.items = parsed;
        }
    } catch (error) {
        console.error('Error loading cart:', error);
    }
};

const saveCart = () => {
    try {
        localStorage.setItem('cookingCart', JSON.stringify(state.items));
    } catch (error) {
        console.error('Error saving cart:', error);
    }
};

loadCart();

export default {
    state: readonly(state),
    
    addItem(course) {
        const existingItem = state.items.find(item => item.id === course.id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            state.items.push({
                ...course,
                quantity: 1
            });
        }
        saveCart();
    },
    
    removeItem(id) {
        state.items = state.items.filter(item => item.id !== id);
        saveCart();
    },
    
    updateQuantity(id, quantity) {
        const item = state.items.find(item => item.id === id);
        if (item && quantity > 0) {
            item.quantity = quantity;
            saveCart();
        } else if (item && quantity === 0) {
            this.removeItem(id);
        }
    },
    
    clearCart() {
        state.items = [];
        saveCart();
    },
    
    inCart(id) {
        return state.items.some(item => item.id === id);
    },
    
    getItemQuantity(id) {
        const item = state.items.find(item => item.id === id);
        return item ? item.quantity : 0;
    }
};
