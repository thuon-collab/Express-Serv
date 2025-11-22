let users = [
    {id: 1, name: 'Bati'},
    {id: 2, name: 'Sondo'},
    {id: 3, name: 'Olyad'},
]

// 1st controler
exports.createUsers = (req, res) => {
    const newUser = req.body;
    users.push(newUser);
    res.status(201,).json(users);
}

// 2nd controler
exports.getUsers = (req, res) => {
    res.json(users);
}


// 3rd controler
exports.updateUser = (req, res) => {
    const  {id}  =  req.params;
    users = users.map(user => user.id == id ? {
        ...user, ...req.body} : user); //replacing old user with new user without changing id
    res.json(users);
}

// 4th controler
exports.deleteUser = (req, res) => {
    const  {id}  =  req.params;
    users = users.filter(user => user.id != id);
    res.status(204).send();
}