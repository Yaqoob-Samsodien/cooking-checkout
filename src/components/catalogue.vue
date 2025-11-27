<script>
import courses from './courses';
import wishlist from './wishlist'
export default {
    name: 'catalogue',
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
    }
  },
  computed: {
    wishlistCount() {
      return wishlist.state.items.length;
    }
  }
};

</script>

<template>

        <div class="course" v-for="course in courses" :key="course.id">
          <p>{{ console.log(course.price) }}</p>
          <div class="book">
           <p class="title">{{ course.title }}</p>
           <p class="price">{{ course.price }}</p>
           <p class="skill level">{{ course.skill_level }}</p>
           <p class="available">available: {{ course.available }}</p>
           <p>Time :{{ course.time }}</p>
           <p class="chef">{{ course.chef}}</p>
          <div class="wishlist">
         <button
          @click="toggleWishlist(course)"
          class="wishlist-btn"
        >
          {{ isSaved(course.id) ? "Saved ✓" : "Add to save" }}
        </button>

        </div>
            
          <div class="cover">
          <img :src="course.img"></img>

           </div>
             </div>
        </div>

</template>


<style>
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


.book {
  display: grid;
  border-radius: 10px;
  width: 1000px;
  height: 460px;
  background-color: rgb(71, 0, 0);
  box-shadow: 1px 1px 12px #cfc3c3;
  perspective: 2000px;
  padding: 20px;
  margin: 100px;
}


.book-content {
  display: flex;
  flex-direction: row;
  gap: 10px;   
  text-align: right;
  color: #cfc3c3;
}

.book img {
  width: 1000px;
  height:460px;
  margin: 0 auto;
}
 

.cover {
  top: 0;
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
  margin: 0;
  align-content:right;
  color: #cfc3c3;
}

.wishlist{
    color:white;
    font-size: 16px;
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    border: 2px solid white;
    border-radius: 24px;
    background-color: rgba(255, 255, 255, 0.1);
  }
  .wishlist-text{
    font-weight: bold;
    color: white;
    
  }
  .wishlist-icon{
    color: white;
    
  }
  .isSaved:button{
    padding:15px;
    border-radius:50%;

  }

</style>