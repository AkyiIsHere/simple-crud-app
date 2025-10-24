const app = require("./app");
const connectToDB = require("./src/config/db.config");

const PORT = process.env.PORT || 3000;

connectToDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log("Server is listening on PORT:3000");
    });
  })
  .catch((err) => console.log(err));
