import { useState } from 'react'
import './App.css'
import Header from '../components/header/header.jsx'
import Footer from '../components/Footer/footer.jsx'
import Grandfather from '../components/grandfather/grandfather.jsx'
import Form from '../components/form/form.jsx'
import { ContextUseProfile } from '../contexts/contextprofile.jsx'

function App() {
 

  return (
    <ContextUseProfile>
    <Header/>
    <Form/>
    <Grandfather/>
    <Footer/>
    </ContextUseProfile>
  )
  
}

export default App
