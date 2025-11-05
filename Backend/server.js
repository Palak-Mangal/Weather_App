const express=require("express");
const app=express();
const ejs=require("ejs-mate");
const path=require('path');
//body-parser is a middleware for express that helps us to extract data from user input(form)
const bodyParser = require("body-parser");
//axios is a popular HTTP client library for Node.js.
//It allows you to fetch data from external APIs (like OpenWeatherMap).
//✅ In short: Used to call external APIs and get data into your backend.
const axios = require("axios");
const mongoose=require("mongoose");
require("dotenv").config();

// Middleware
app.use(express.json());  // for JSON requests
app.use(express.urlencoded({ extended: true })); // for form-data


// set EJS as template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));


app.use(express.static("public"));



// Home Route
app.get("/", (req, res) => {
  res.render("main", { weather: null, error: null });
});

// Weather Route
app.post("/weather", async (req, res) => {
  const city = req.body.city;
  const apiKey = process.env.WEATHER_API_KEY;
  console.log("City:", city);
console.log("API Key:", apiKey);


  try {
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`
    );

    const data = response.data;
    const weather = {
      city: data.name,
      country: data.sys.country,
      temp: data.main.temp,
      description: data.weather[0].main,
      humidity: data.main.humidity,
      wind: data.wind.speed,
    };

    res.render("main", { weather, error: null });
  } catch (err) {
    console.log(err.response?.data); // shows API error
    res.render("main", { weather: null, error: "City not found. Try again!" });
  }
});




//server set up
app.listen(3000,()=>{
    console.log("server is running on port 3000");
});

