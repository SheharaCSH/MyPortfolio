import mongoose from 'mongoose'

const ContactSchema = new mongoose.Schema({
  firstname: String,
  lastname: String,
  phone: String,
  email: String,
  message: String
})

export default mongoose.model('Contact', ContactSchema)