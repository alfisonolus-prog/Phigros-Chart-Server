import express from "express";

const app = express();
const port = Number(process.env.PORT) || 8080;

app.get("/", (_req, res) => {
  res.send("Phigros Chart Server jalan");
});

app.get("/sonolus/info", (_req, res) => {
  res.json({
    title: "Phigros Chart Server",
    description: "Server chart Phigros buatan penggemar",
    buttons: [
      { type: "level" },
      { type: "skin" },
      { type: "background" },
      { type: "effect" },
      { type: "particle" },
      { type: "engine" }
    ],
    configuration: { options: [] }
  });
});

for (const type of ["levels", "skins", "backgrounds", "effects", "particles", "engines"]) {
  app.get(`/sonolus/${type}/list`, (_req, res) => {
    res.json({ pageCount: 1, items: [] });
  });
}

app.listen(port, () => {
  console.log(`Phigros Chart Server jalan di port ${port}`);
});
