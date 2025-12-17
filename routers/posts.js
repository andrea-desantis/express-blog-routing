import express from "express";
import dino from "../dino.js";

const router = express.Router()
// ----------INDEX----------
// lettura di tutti i dinosuari
router.get("/", (req, res) => {
    res.send("Lista dei post");
});


// ----------SHOW----------
// dettagli di un singolo dinosauro
router.get("/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const dinosauro = dino.find((dino) => dino.id === id);

    res.json(`Dettagli del post ${id}: ${dinosauro}`);
});


// ----------STORE----------
// creare un nuovo dinosauro
router.post("/", (req, res) => {
    res.send("Creazione nuovo post")
});


// ----------UPDATE----------
// modificiare un dinosauro esistente 
router.put("/:id", (req, res) => {
    const id = parseInt(req.params.id);
        res.send(`Modifica il post ${id}`)
});


// ----------MODIFY----------
// modificare solo alcuni dati di un dinosauro esistente 
router.patch("/:id", (req, res) => {
    const id = parseInt(req.params.id);
        res.send(`Modifica parzialmente alcuni dati del post ${id}`)
});


// ----------DESTROY----------
// cancellare un dinosauro esistente
router.delete("/:id", (req, res) => {
    const id = parseInt(req.params.id);
        res.send(`Elimina il post ${id}`)
});




export default router;
