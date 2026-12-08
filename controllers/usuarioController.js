
const usuarioModel = require('../models/usuarioModel');

const cadastrar = async (req, res) => {
    try {
      const usuario = await usuarioModel.login(
    req.body.email,
    req.body.senha
);
        return res.status(201).json(usuario);

    } catch (err) {
        return res.status(500).json({
            info: err.message
        });
    }
};

const login = async (req, res) => {
    try {
        const usuario = await usuarioModel.login(req.body);

        if (usuario.length === 0) {
            return res.status(404).json({
                info: "E-mail ou Senha Incorreto"
            });
        }

        return res.status(200).json(usuario[0]);

    } catch (err) {
        return res.status(500).json({
            info: err.message
        });
    }
};

module.exports = {
    cadastrar,
    login
};
