import React from 'react'
import Card from './Card'

const App = () => {
  return (
    <div className='parent'>
      <Card user='Aman' age ={18} img= ' https://images.unsplash.com/photo-1778591244263-e042ad85148c?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0NHx8fGVufDB8fHx8fA%3D%3D'/>
      <Card user='Kartik' age ={28} img='https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2F0fGVufDB8fDB8fHww'/>
      <Card user='Raghav' age ={22} img='https://i.pinimg.com/736x/06/d5/26/06d526fe51756cc147ec2442f2fdae62.jpg'/>
    </div>
  )
}


export default App


