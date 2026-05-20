import React, { useState } from "react";

function FormData(){

    const [ form ,formData ]= useState(
        {
        title: formData.title,
        content: formData.content,
        language: formData.language
        }
    )

const handleSubmit =()=>{
console.data(formData)
} 

const handleChange =()=>{

}

    return (
             <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label>ID</label>
          <input
            type="number"
            name="id"
            value={formData.id}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Content</label>
          <textarea
            name="content"
            rows="6"
            value={formData.content}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Language</label>
          <select
            name="language"
            value={formData.language}
            onChange={handleChange}
            style={inputStyle}
          >
            <option value="javascript">JavaScript</option>
            <option value="python">Python</option>
            <option value="java">Java</option>
            <option value="cpp">C++</option>
          </select>
        </div>

        <div style={{ marginBottom: "15px" }}>
          <label>Created At</label>
          <input
            type="datetime-local"
            name="createdAt"
            value={formData.createdAt.slice(0, 16)}
            onChange={handleChange}
            style={inputStyle}
          />
        </div>

        <button
          type="submit"
          style={{
            padding: "10px 20px",
            background: "#000",
            color: "#fff",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Submit
        </button>
      </form>
        
    )
}
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginTop: "5px",
  borderRadius: "5px",
  border: "1px solid #ccc",
};

export default FormData