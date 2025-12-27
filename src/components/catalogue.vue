<script>
import courses from './courses';
import wishlist from './wishlist';
import cart from './cart';
import Cart from './Cart.vue';

export default {
    name: 'catalogue',
    components: {
      Cart
    },
    data(){
      return{ courses}
    }, 
  methods: {
    toggleWishlist(course) {
      if (wishlist.inWishlist(course.id)) {
        wishlist.removeItem(course.id);
      } else {
        wishlist.addItem(course);
      }
    },
    isSaved(id) {
      return wishlist.inWishlist(id);
    },
    addToCart(course) {
      cart.addItem(course);
    },
    inCart(id) {
      return cart.inCart(id);
    },
    getCartQuantity(id) {
      return cart.getItemQuantity(id);
    }
  },
  computed: {
    wishlistCount() {
      return wishlist.state.items.length;
    },
    cartCount() {
      return cart.state.items.reduce((sum, item) => sum + item.quantity, 0);
    }
  }
};

</script>

<template>
  <div class="catalogue-container">
    <div class="courses-section">
      <div class="section-header">
        <h2>Available Courses</h2>
        <div class="header-stats">
          <span class="stat">{{ courses.length }} courses</span>
          <span class="stat" v-if="cartCount > 0">{{ cartCount }} in cart</span>
        </div>
      </div>

      <div class="course" v-for="course in courses" :key="course.id">
        <div class="book">
          <p class="title">{{ course.title }}</p>
          <p class="price">{{ course.price }}</p>
          <p class="skill-level">{{ course.skill_level }}</p>
          <p class="available">available: {{ course.available }}</p>
          <p v-if="course.time">Time: {{ course.time }}</p>
          <p class="chef">by {{ course.chef }}</p>
          
          <div class="actions-row">
            <button
              @click="toggleWishlist(course)"
              class="wishlist-btn"
            >
              {{ isSaved(course.id) ? "Saved ✓" : "Add to save" }}
            </button>
            
            <button
              @click="addToCart(course)"
              class="cart-btn"
              :class="{ 'in-cart': inCart(course.id) }"
            >
              {{ inCart(course.id) ? `In Cart (${getCartQuantity(course.id)})` : "Add to Cart" }}
            </button>
          </div>
            
          <div class="cover">
            <img :src="course.img" :alt="course.title">
          </div>
        </div>
      </div>
    </div>

    <div class="cart-section">
      <Cart />
    </div>
  </div>
</template>


<style>

.catalogue-container {
  display: grid;
  grid-template-columns: 1fr 450px;
  gap: 40px;
  max-width: 1700px;
  margin: 0 auto;
  padding: 0 20px;
}

.courses-section {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.section-header {
  background: rgba(71, 0, 0, 0.3);
  padding: 20px;
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  border: 1px solid rgba(168, 0, 0, 0.3);
}

.section-header h2 {
  color: #cfc3c3;
  margin: 0;
  font-size: 1.8rem;
}

.header-stats {
  display: flex;
  gap: 15px;
}

.stat {
  color: #cfc3c3;
  background: rgba(168, 0, 0, 0.3);
  padding: 6px 12px;
  border-radius: 20px;
  font-size: 0.9rem;
}

.cart-section {
  position: relative;
}

.catalogue {
  padding-top: 120px; 
}

.page-header {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  background: rgb(0, 0, 0);
  padding: 20px 40px;
  z-index: 1000;
  box-shadow: 0 3px 10px rgba(0,0,0,0.1);
}

.page-title {
  margin: 0 0 10px;
  font-size: 32px;
  font-weight: bold;
}

.nav a {
  margin-right: 20px;
  font-size: 18px;
}

.course {
  margin-bottom: 30px;
}

.book {
  display: grid;
  border-radius: 10px;
  width: 100%;
  max-width: 1000px;
  height: 460px;
  background-color: rgb(71, 0, 0);
  box-shadow: 1px 1px 12px #cfc3c3;
  perspective: 2000px;
  padding: 20px;
  position: relative;
  z-index: 0;
}

.book-content {
  display: flex;
  flex-direction: row;
  gap: 10px;   
  text-align: right;
  color: #cfc3c3;
}

.book img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  margin: 0;
  pointer-events: auto;
}
 
.cover {
  top: 0;
  left: 0;
  position: absolute;
  background-color: rgb(77, 66, 66);
  width: 100%;
  height: 100%;
  border-radius: 10px;
  cursor: pointer;
  -webkit-transition: all 0.5s;
  transition: all 0.5s;
  -webkit-transform-origin: 0;
  -ms-transform-origin: 0;
  transform-origin: 0;
  -webkit-box-shadow: 1px 1px 12px #000;
  box-shadow: 1px 1px 12px #000;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  -webkit-box-pack: center;
  -ms-flex-pack: center;
  justify-content: center;
  overflow: hidden;
  z-index: 0;
  pointer-events: none;
}

.book:hover .cover {
  -webkit-transition: all 0.5s;
  transition: all 0.5s;
  -webkit-transform: rotatey(-80deg);
  -ms-transform: rotatey(-80deg);
  transform: rotatey(-80deg);
}

p {
  font-size: 18px;
  margin: 0 0 8px 0;
  color: #cfc3c3;
}

.title {
  font-size: 24px;
  font-weight: bold;
  margin-bottom: 10px;
}

.price {
  font-size: 20px;
  font-weight: 600;
  color: #ffcaca;
}

.skill-level {
  font-style: italic;
  opacity: 0.9;
}

.chef {
  font-weight: 500;
}

.actions-row {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.wishlist-btn,
.cart-btn {
  color: white;
  font-size: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px 16px;
  border: 2px solid white;
  border-radius: 24px;
  background-color: rgba(255, 255, 255, 0.1);
  cursor: pointer;
  transition: all 0.3s;
  font-weight: 500;
}

.wishlist-btn:hover {
  background-color: rgba(255, 255, 255, 0.2);
  transform: scale(1.05);
}

.cart-btn {
  background-color: rgba(168, 0, 0, 0.3);
  border-color: rgba(168, 0, 0, 0.6);
  flex: 1;
}

.cart-btn:hover {
  background-color: rgba(168, 0, 0, 0.5);
  transform: scale(1.05);
}

.cart-btn.in-cart {
  background-color: rgba(0, 168, 0, 0.3);
  border-color: rgba(0, 168, 0, 0.6);
}

.cart-btn.in-cart:hover {
  background-color: rgba(0, 168, 0, 0.5);
}

/* Responsive design - stacked on mobile */
@media (max-width: 1024px) {
  .catalogue-container {
    grid-template-columns: 1fr;
  }
  
  .cart-section {
    order: -1;
  }
  
  .book {
    max-width: 100%;
  }
}

@media (max-width: 768px) {
  .section-header {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
  
  .header-stats {
    flex-direction: column;
    gap: 8px;
  }
  
  .book {
    height: 380px;
    padding: 15px;
  }
  
  .title {
    font-size: 20px;
  }
  
  .actions-row {
    flex-direction: column;
  }
  
  .cart-btn,
  .wishlist-btn {
    width: 100%;
  }
}
</style>