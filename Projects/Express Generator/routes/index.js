const express = require('express')
const router = express.Router()

/* GET home page. */
router.get('/', (req, res, next) => {
  res.render('index', { title: 'Express View Engine', subtitle:  'Ajide Olabisi James' })
})

module.exports = router
