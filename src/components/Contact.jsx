import React, { useState } from 'react'

const Contact = () => {
    const [name, setName] = useState(""); 
    const [email, setEmail] = useState(""); 
    const [message, setMessage] = useState(""); 
    return (
        <div className="bg-slate-50 flex flex-col justify-center items-center my-24 px-6">
        <h4 className="text-2xl font-bold mb-6">Get in Touch</h4>
      
        <form className="w-full max-w-3xl flex flex-col gap-5">
          {/* Name + Email */}
          <div className="flex flex-col md:flex-row gap-5">
            <input
              type="text"
              placeholder="Full Name"
              className="w-full md:w-1/2 border-2 px-4 py-3 rounded-lg"
            />
            <input
              type="email"
              placeholder="Email"
              className="w-full md:w-1/2 border-2 px-4 py-3 rounded-lg"
            />
          </div>
        
          {/* Message */}
          <textarea
            placeholder="Write Message"
            className="w-full border-2 px-4 py-3 rounded-lg"
            rows="5"
          ></textarea>
      
          {/* Button */}
          <button
            type="submit"
            className="bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
          >
            SEND MESSAGE
          </button>
        </form>
      </div>
      
    )
}

export default Contact