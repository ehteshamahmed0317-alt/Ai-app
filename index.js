const express = require("express");
const app = express();

app.use(express.json());

let coins = 50;

app.get("/", (req, res) => {
  res.send(`
  <html>
  <body style="background:#111;color:white;text-align:center;font-family:Arial">

    <h1>AI Image Generator</h1>
    <h2>Coins: ${coins}</h2>

    <input id="text" placeholder="Enter prompt" style="padding:10px;width:80%">
    <br><br>

    <button onclick="go()" style="padding:10px 20px;background:green;color:white;">
      Generate
    </button>

    <p id="out"></p>

    <script>
      async function go(){
        let prompt = document.getElementById("text").value;

        let res = await fetch("/generate", {
          method:"POST",
          headers:{"Content-Type":"application/json"},
          body:JSON.stringify({prompt})
        });

        let data = await res.json();

        if(data.error){
          document.getElementById("out").innerHTML = data.error;
        } else {
          document.getElementById("out").innerHTML =
          "<img src='"+data.image+"' width='300'/>";
        }
      }
    </script>

  </body>
  </html>
  `);
});

app.post("/generate", (req,res)=>{
  try {

    if(coins < 10){
      return res.json({error:"No coins left"});
    }

    coins -= 10;

    let prompt = req.body.prompt;

    let image = "https://image.pollinations.ai/prompt/" + encodeURIComponent(prompt);

    res.json({image});

  } catch(e){
    console.log(e);
    res.json({error:"Server error"});
  }
});

app.listen(3000, ()=>{
  console.log("Server running http://localhost:3000");
});
