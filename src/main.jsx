import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Modal from './Modal'
import Effectclass from './Effectclass'
import Tr from './tr'
s

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Modal/>
    <Effectclass/>
    <Tr/>
  </StrictMode>,
)
