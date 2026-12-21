import crypto from 'crypto'
import multer from 'multer'
import path from 'path'



const storage = multer.diskStorage({
  destination: function (req, file, cb) {
      cb(null,( 'src/uploads'))
      // cb(null,path.join(import.meta.dirname,'../uploads'))
  },
  filename: function (req, file, cb) {
    crypto.randomBytes(16, function (err, raw) {
      if (err) return cb(err)
      cb(null, file.fieldname + '-' + raw.toString('hex'))
    })
  }
})

const upload = multer({ storage: storage })
export default upload
