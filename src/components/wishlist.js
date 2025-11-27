import {reactive,readonly} from 'vue';
const state= reactive({
    items: []
});

const add= {
    addItem(course){
        const exists=state.items.some(item =>
            item.id === courses.id
        );
        if(!exists){
            state.items.push(course);
        }
    },

    removeItem(id){
        state.items=state.items.filter(item => item.id !== id);
    },

    clearWishlist(){
        state.items = [];
    },

    inWishlist(id){
        return state.items.some(item => item.id ===id);
    }
};

export default{
    state:readonly(state),
    addItem(course){
              const exists=state.items.some(item =>
            item.id === courses.id
        );
        if(!exists){
            state.items.push(course);
        }
    },
    
    removeItem(id){
        state.items=state.items.filter(item => item.id !== id);
    },

    clearWishlist(){
        state.items = [];
    },

    inWishlist(id){
        return state.items.some(item => item.id ===id);
    }

};