<script >

import catalogue from './components/catalogue.vue';
import course from './components/courses'

export default {
  components: {
catalogue
  }
}


</script>

<template>
  <header>
    

    <div class="wrapper">
      <h1>Comfort Cuisine  Colosseum </h1>
    <nav>
        <ul>
            <li><a href='index.html'>Home</a></li>
            <li><a href='about.html'>About</a> </li>
            <li><a href='contacts.html'>Contacts</a></li>
        </ul>
    </nav>

    </div>
  </header>
   <main class="page-content">
    <catalogue />
  </main>

</template>

<style scoped>


header {
  width: 100%;
  display: flex;
  flex-direction: column;      
  align-items: center;         
  justify-content: flex-start; 
  position: fixed;             
  top: 0;
  left: 0;
  background: rgb(0, 0, 0);
  z-index: 100;          
}

.wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;        
}

h1 {
  margin: 0;
  font-size: 2.5rem;
  color: #ffffff;
  font-weight: 700;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.8);
  letter-spacing: 1px;
}

nav {
  margin-top: 12px;            
}

nav ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  gap: 20px;                  
  font-size: 1rem;
  font-weight: 500;
  color: rgba(168, 0, 0, 0.308);
}

nav a:hover {
  color: #666;
}


@media (min-width: 1024px) {
  header {
    padding: 20px 0;
  }
}

.page-content {
  padding-top: 120px; 
  z-index: -1;
}

</style>


