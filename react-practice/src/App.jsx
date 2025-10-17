import React from 'react'

const App = () => {
  function btnClick(){
     console.log('button is clicked')
  }
  return (
    <div>
      <h1>hello world</h1>
      <button onClick={btnClick()}>click me</button>
    </div>
  )
}

export default App;

