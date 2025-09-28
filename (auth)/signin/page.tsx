"use client"

const Login = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100 p-6">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
            Login
          </h1>

          <form className="space-y-6">
             <div>
                <label htmlFor="email"
                        className="block tex-sm font-medium text-gray-700">
                   Email
                </label>

                <input type="text" 
                      id="email"
                      className="w-full p-3 mt-2 border border-gray-300 rounded-md focus:ring-blue-500"
                      placeholder="ivy@mastermail.com"/>
             </div>
             

             <div>
                <label htmlFor="password"
                        className="block tex-sm font-medium text-gray-700">
                   Password
                </label>

                <input type="texpasswordt" 
                      id="password"
                      className="w-full p-3 mt-2 border border-gray-300 rounded-md focus:ring-blue-500"
                      placeholder="ivy@mastermail.com"/>
             </div>
              
              <button type="submit"
                      className="w-full py-3 bg-blue-500 text-white rounded-lg shadow-md hover:bg-blue-600 transition duration-200">
                       Login
              </button>

      
          </form>

          <div className="mt-6 text-center">
             <p className="text-sm text-gray-600">
                 Don&apos;t have an account?{" "}
                 <a href="/register"
                     className="text-blue-500 hover:underline">
                     Register
                 </a>
             </p>

          </div>

       </div>
    </div>
  )
}

export default Login
