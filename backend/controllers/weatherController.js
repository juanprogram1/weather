import Weather from "../models/Weather.js";

export const getWeather = async (req, res) => {
  try {
    const weather = await Weather.find();
    res.status(200).json(weather);
  } catch (err) {
    res.status(500).json({ message: "Error retrieving weather" });
  }
};
