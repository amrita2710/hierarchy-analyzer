const express = require("express");
const cors = require("cors");

const bfhlRoute = require("./routes/bfhl");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/bfhl", bfhlRoute);

const PORT = 3000;

// Add this route handler
app.get('/', (req, res) => {
    res.send('Server is up and running successfully!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});