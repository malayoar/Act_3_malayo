import React, { useState } from 'react'
import { BrowserRouter, Route, Routes, Link) from 'react-router-dom'

function Home() {

return <h1>Home</h1>

function About() {

return <h1>About</h1>

}

function App() {

const [count, setCount] useState(0)

return (

<>

<BrowserRouter>

<nav>

<Link to="/">Home</Link>

<Link to-"/about">About</Link>

</nav>

<Routes>

Route path="/" element={<Home />}

<Route path="/about" element={<about />} />

</Routes>

</BrowserRouter>

</>

)

}

export default App