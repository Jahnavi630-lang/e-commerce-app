const mongoose = require("mongoose");
const validator = require("validator");
const userSchema = new mongoose.Schema(
{
  name:{
    type:String,
    required:true
  },

  email:{
    type:String,
    required:true,
    unique:true,
    validate:[validator.isEmail,"Please enter valid email"]
  },

  password:{
    type:String,
    required:true,
    minlength:6
  },

  role:{
    type:String,
    enum:["user","admin"],
    default:"user"
  }
},
{
  timestamps:true
}
);

module.exports = mongoose.model("User", userSchema);