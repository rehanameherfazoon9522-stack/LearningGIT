import React, { useState } from 'react'

function Field() {
    const [name, setName] = useState(''); 
    const [submittedName, setSubmittedName] = useState('');

    const handleSubmit = () => {
        setSubmittedName(name); 
    };

    const handlePrint = () => {
        window.print(); 
    };

  return (
    <div className="field-container">
        <h2>Welcome!</h2>
        <div className="input-group">
            <input 
                type="text" 
                className="name-input"
                placeholder='Enter your Name' 
                value={name} 
                onChange={(e) => setName(e.target.value)} 
            />
        </div>
        <button className="btn-submit" onClick={handleSubmit}>Submit</button>
        <div className="result-area">
            <p>
                Hello <strong>{submittedName || "User"}</strong>, welcome! This paragraph is generated using your input.
                You are now part of a simple React app that demonstrates how useState
                works to dynamically update content on the screen.
            </p>
            <button className="btn-print" onClick={handlePrint}>Print</button>
        </div>
    </div>
  )
}

export default Field