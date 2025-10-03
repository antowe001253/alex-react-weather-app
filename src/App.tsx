import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Forcast from './components/Forcast'

//const queryClient = new QueryClient();

function App() {
  return (
      <Forcast/>
  )
}

export default App
