import mongoose from "mongoose";

const dataSchema = mongoose.Schema({
    name: {
        type: String,
        require: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },

    password: {
        type: String,
        required: true,
    }, 
} , {timestamps : true});

const User = mongoose.model("User" , dataSchema);

export default User;
