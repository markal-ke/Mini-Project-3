let express = require("express");
let router = express.Router();
let Controllers = require("../controllers"); // index.js
// Adds a GET route to return all mounts
router.get('/', (req, res) => {
Controllers.mountController.getMounts(res);
})
// Adds a POST route to create a new mount
router.post('/create', (req, res) => {
Controllers.mountController.createMount(req.body, res);
})

router.put('/:id', (req, res) => {
Controllers.mountController.updateMount(req, res)
})
router.delete('/:id', (req, res) => {
Controllers.mountController.deleteMount(req, res)
})

module.exports = router;