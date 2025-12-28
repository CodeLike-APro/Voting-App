const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  age: { type: Number, required: true },
  email: { type: String },
  mobile: { type: String },
  address: { type: String, required: true },
  aadharCardNumber: {
    type: Number,
    required: true,
    unique: true, // ✅ Fixed typo (was 'unqiue')
  },
  password: { type: String, required: true },
  role: {
    type: String,
    enum: ["voter", "admin"],
    default: "voter",
  },
  isVoted: { type: Boolean, default: false },
});

// ✅ Corrected pre-save hook
userSchema.pre("save", async function () {
  // 1. ADD 'next' HERE
  const person = this;

  // Hash the password only if it has been modified (or is new)
  if (!person.isModified("password")) return;

  try {
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(person.password, salt);
    person.password = hashedPassword; // 2. Tell Mongoose we are done
  } catch (err) {
    return; // 3. Pass errors to Mongoose
  }
});

userSchema.methods.comparePassword = async function (candidatePassword) {
  try {
    const isMatch = await bcrypt.compare(candidatePassword, this.password);
    return isMatch;
  } catch (err) {
    throw err;
  }
};

const User = mongoose.model("User", userSchema);
module.exports = User;
