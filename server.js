// i need an create an api and use the same in the frontedn

const express = require("express")
const cors = require("cors")
const app = express()
app.use(cors())
const PORT = 8090


app.use(express.json())

// sampleData=[
//         {id:1, name:"Atul", age : "23"},
//         {id:2, name:"Anshu", age : "49"},
//         {id:3 , name:"Akshay", age : "34"}
//     ]

sampleData =[
    // {
    //     id:1,
    //     title: "Sample Snippet",
    //   content: "console.log('Hello World')",
    //   language: "javascript"
    // }
]


app.get("/snippets", (req, res)=>{
    
    // sampleData.map((data)=> data['createdAt'] = new Date() ) 
    res.json(sampleData)
})


app.post("/post-snippet", (req,res)=>{
    data= req.body
    console.log(req.body)
    const {title, content , language } = req.body
    // const title = req.body['title']
    // console.log(title)
    // const content = req.body.content
    // const language = req.bosy.content

    console.log(title, content, language)
    // title is required
    // content is required
    // language is required
    // Max title length: 100 characters
    // Max content length: 5000 characters

    if(!title || ! content || ! language){
        res.send("either of the title or contnet ot langiage itme in data is missing")
    }

    if(title){
        const updatedtitle = title.replaceAll(' ', ''); 
        if (updatedtitle.length  > 100){
            res.send("title length is greater than 100")
        } 
    }

    if(content){
        const updatedcontent = content.replaceAll(' ', ''); 
        if (updatedcontent.length  > 100){
            res.send("content length is greater than 100")
        } 
    }
    data = {
        id:sampleData.length+1,
        title: title,
      content: content,
      language: language, 
      createdAt: new Date()
    }
    sampleData.push(data)
    res.json("Data saved succesfully")

})

app.listen(PORT, ()=>{
    console.log(`Server started`)
})