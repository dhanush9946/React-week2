import React, {  useReducer, useState } from 'react'

const productReducer = (state,action)=>{
  switch(action.type){
    case 'ADD_PRODUCT':
      return [...state,{id:Date.now(),name:action.payload}];
    case 'Update_product':
      return state.map((p)=>(
        p.id === action.payload.id ? {...p,name:action.payload.name} : p
      ));
    case 'DELETE_PRODUCT':
      return state.filter((p)=> p.id !== action.payload);
    default:
      return state;
  }
};

function Reduce1() {

const [products,dispatch]=useReducer(productReducer,[])

const [newProduct,setNewProduct]=useState('');
const [editId,setEditId]=useState(null);
const [editName,setEditName]=useState('');

const handleAdd = ()=>{
  if(newProduct.trim()!== ''){
    dispatch({type:'ADD_PRODUCT',payload:newProduct});
    setNewProduct('');
  }
};

const handleUpdate =(id)=>{
  if(editName.trim() !== ''){
    dispatch({type:'UPDATE_PRODUCT',payload:{id,name:editName}});
    setEditId(null);
    setEditName('');

  }
};

const handleDelete = (id)=>{
  dispatch({type:'DELETE_PRODUCT',payload:id});

};
console.log(products)


  return (
    <div>
      <input 
      type="text"
      value={newProduct}
      onChange={(e)=>setNewProduct(e.target.value)}
       />

       <button onClick={handleAdd}>Add</button>

       <ul>
        {products.map((product)=>(
          <li key={product.id}>{
            editId===product.id ? (
              <>
              <input 
              type="text"
              value={editName}
              onChange={(e)=>setEditName(e.target.value)} 
              />
              <button onClick={handleUpdate(product.id)}>Save</button>
              <button onClick={setEditId(null)}>Cancel</button>
              </>
            ):(
              <>
               {product.name}
               <button onClick={()=>{
                setEditId(product.id);
                setEditName(product.name);
               }}>Edit</button>

               <button onClick={()=> handleDelete(product.id)}>Delete</button>
              </>
            )
          }</li>
        ))}
       </ul>
       
       
       
    </div>
  )
}

export default Reduce1