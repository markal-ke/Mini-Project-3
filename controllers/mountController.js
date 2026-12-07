"use strict";
let Models = require("../models"); // matches index.js
const getMounts = (res) => {
Models.mount.find({})
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

const createMount = (data, res) => {
console.log(data)
new Models.mount(data).save()
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

const updateMount = (req, res) => {
console.log(req.body)
Models.mount.findByIdAndUpdate(req.params.id, req.body, { new:
true })
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}
const deleteMount = (req, res) => {
// deletes the mount matching the ID from the param
Models.mount.findByIdAndDelete(req.params.id)
.then(data => res.send({result: 200, data: data}))
.catch(err => {
console.log(err);
res.send({result: 500, error: err.message})
})
}

module.exports = {
getMounts, createMount, updateMount, deleteMount
}