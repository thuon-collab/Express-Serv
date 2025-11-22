const express = require('express');
const router = express.Router();

const {
    getUsers,
    createUsers,
    updateUser,
    deleteUser,
} = require('../controlers/userControler');

// routes
router.post('/', createUsers);
router.get('/', getUsers);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);


module.exports = router;