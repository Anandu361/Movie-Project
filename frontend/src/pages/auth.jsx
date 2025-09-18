import React, {useState} from "react";

function Auth() {
  const[isLogin, setIsLogin] = useState(true);
  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
  }
  return (
    <div className="flex flex-col items-center  min-h-screen bg-radial-[at_50%_75%] from-white to-sky-900 to-90% ">
      <header className="text-center mb-10 mt-1 text-shadow-lg">
        <h1 className="text-3xl font-bold m-4">Film Central</h1>
        <p className="font-bold">A place to review movies, get suggestions, and get news about upcoming movies.</p>
      </header>

    {isLogin ? (
          <div className="text-center p-10 rounded-lg w-1/2 mx-auto backdrop-blur-lg text-shadow-lg border-none shadow-xl">
            <form onSubmit={handleLogin}>
              <h1 className="text-3xl font-bold m-4">Login</h1>
              <label htmlFor="username" className="font-bold mr-2">Username</label>
              <input type="text" placeholder="Username" id="username" className="rounded-sm p-3 mt-2 border"/><br></br>
              <label htmlFor="pass" className="font-bold mt-2 mr-3">Password</label>
              <input type="password" placeholder="Password" className="rounded-sm p-3 mt-2 border" id="pass"/>
              <p className="mt-2">Forget password? <a href="login.jsx">Click Here to reset</a></p>
              <button className="text-white bg-sky-500 p-3 rounded-xl hover:bg-sky-700 focus:outline-2 focus:outline-offset-2 focus:outline-sky-500 m-2">Login</button>
              <p>New User? <button type="button" className="cursor-pointer" onClick={()=> setIsLogin(false)}>Click Here</button></p>
            </form>
          </div>

          ) : (

          <div className="text-center p-10 rounded-lg w-1/2 mx-auto backdrop-blur-lg border-none shadow-xl text-shadow-lg">
            <form onSubmit={handleLogin}>
              <h1 className="text-3xl font-bold m-4">Registration</h1>
              <label htmlFor="name" className="font-bold mr-2">Username</label>
              <input type="text" placeholder="Name" className="rounded-sm p-3 mt-2 border" id="name"/><br></br>
              <label className="font-bold mt-2 mr-10" htmlFor="mail">Email</label>
              <input type="email" placeholder="Email" className="rounded-sm p-3 mt-2 border" id="mail"/><br></br>
              <label className="font-bold mt-2 mr-3" htmlFor="password">Set Password</label>
              <input type="password" placeholder="Password" className="rounded-sm p-3 mt-2 border" id="password"/>
              <p className="mt-2">Forget password? <a href="login.jsx">Click Here to reset</a></p>
              <button className="text-white bg-sky-500 p-3 rounded-xl hover:bg-sky-700 focus:outline-2 focus:outline-offset-2 focus:outline-sky-500 m-2">Register</button>
              <p>Already a user? <button type="button" className="cursor-pointer" onClick={() => setIsLogin(true)}>Login</button></p>
            </form>
          </div>
        
      )}
  </div>
      
  )
}

export default Auth;