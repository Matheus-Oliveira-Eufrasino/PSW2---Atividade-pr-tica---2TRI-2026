var express = require("express");
var router = express.Router();
const { body, validationResult } = require("express-validator");
var {validarCPF} = require("../helpers/validacoes");

router.get("/", function (req, res) {
  res.render("pages/index", { resultado: null, "listaErros": null, "campos": { "nome": "", cpf: "", valor: "" } });
});

router.post(
  "/index",
  body("nome")
    .isLength({ min: 3, max: 50 }).withMessage('O nome deve ter de 3 a 50 caracteres!'),
  body("cpf")
    .isLength({ min: 9, max: 9}).withMessage('O CPF tem 9 caracteres!'),
  body("valor")
    .isLength({ min: 3, max: 18}).withMessage('O valor é muito baixo/alto')
    .custom((value) => {
      if (validarCPF(value)) {
        return true;
      } else {
        throw new Error('valor inválido!');
      }
    }),

  function (req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      console.log(errors);
      return res.render("pages/index", { resultado: null, "listaErros": errors, "campos": req.body });
    }
    return res.render("pages/index", { resultado: req.body, "listaErros": errors, "campos": req.body });
  }
);

module.exports = router;