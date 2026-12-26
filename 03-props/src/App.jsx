import React from 'react'
import Card from './components/card'
const App = () => {
  return (
    <div className='parent'>
   <Card user='Payal' age={21} img='https://images.unsplash.com/photo-1797953421389-204f0b8813ae?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
   <Card user='Riya' age={20} img='https://images.unsplash.com/photo-1798114437852-8a9bcf287568?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D'/>
      
    </div>
  )
}

export default App
